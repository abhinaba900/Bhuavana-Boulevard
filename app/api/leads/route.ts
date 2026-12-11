import { NextResponse, type NextRequest } from "next/server";
import { legal } from "@/content/site";
import { getCrmAdapter, submitToCrm } from "@/lib/crm";
import { claim, markAccepted, rateLimited, release, verifyTurnstile, wasAccepted } from "@/lib/leads/guards";
import { leadRequestSchema, normaliseLead } from "@/lib/leads/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY = 16 * 1024;
const fail = (status: number, code: string, message: string) => NextResponse.json({ ok: false, code, message }, { status });

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";

  if (!req.headers.get("content-type")?.includes("application/json")) return fail(415, "unsupported", "Unsupported request.");
  const raw = await req.text();
  if (raw.length > MAX_BODY) return fail(413, "too_large", "Your enquiry is too long.");

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return fail(400, "invalid", "We could not read your enquiry.");
  }

  const parsed = leadRequestSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, code: "validation", message: "Please check the highlighted fields.", fields: parsed.error.issues.map((i) => i.path.join(".")) },
      { status: 422 },
    );
  }
  const data = parsed.data;

  // Honeypot filled: answer like a success so bots learn nothing, but never forward.
  if (data.website) return NextResponse.json({ ok: true });

  // Idempotent replay of an already-accepted submission.
  if (wasAccepted(data.submissionId)) return NextResponse.json({ ok: true, duplicate: true });

  if (rateLimited(ip)) return fail(429, "rate_limited", "You have sent several enquiries in a short time. Please try again shortly or call us.");

  const turnstile = await verifyTurnstile(data.turnstileToken, ip);
  if (turnstile === "failed") return fail(400, "verification", "We could not verify your request. Please try again.");
  if (turnstile === "not-configured" && process.env.NODE_ENV === "production") {
    console.error("[leads] TURNSTILE_SECRET_KEY is not configured");
    return fail(503, "not_configured", "Online enquiries are temporarily unavailable.");
  }

  const adapter = getCrmAdapter();
  if (!adapter) {
    console.error("[leads] No CRM adapter configured (set CRM_PROVIDER)");
    return fail(503, "not_configured", "Online enquiries are temporarily unavailable.");
  }

  if (!claim(data.submissionId)) return fail(409, "in_progress", "Your enquiry is already being sent.");
  try {
    const lead = normaliseLead(data, legal.privacyPolicyVersion);
    const result = await submitToCrm(adapter, lead);
    if (!result.ok) {
      console.error(`[leads] ${adapter.name} rejected ${data.submissionId.slice(0, 8)}: ${result.reason}`);
      return fail(502, "crm_unavailable", "We could not send your enquiry right now.");
    }
    markAccepted(data.submissionId);
    return NextResponse.json({ ok: true });
  } finally {
    release(data.submissionId);
  }
}
