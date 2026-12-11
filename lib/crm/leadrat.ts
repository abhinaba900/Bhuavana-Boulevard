import type { Lead } from "@/lib/leads/schema";
import type { CrmAdapter, CrmResult } from "./index";

/**
 * Leadrat Enterprise API (connect.leadrat.com): trade the API key + secret for a JWT,
 * then POST /api/v1/lead. Env: LEADRAT_API_KEY, LEADRAT_SECRET_KEY, LEADRAT_TENANT,
 * optional LEADRAT_PROJECT (exact project name in Leadrat), LEADRAT_ASSIGN_TO (user id; without it
 * leads land under Leads → Unassigned, not All) and LEADRAT_BASE_URL.
 */
const base = () => process.env.LEADRAT_BASE_URL ?? "https://connect.leadrat.com";

const enquiryLabels: Record<Lead["enquiryType"], string> = {
  general: "General enquiry",
  site_visit: "Site visit request",
  pricing: "Pricing enquiry",
  availability: "Availability enquiry",
  brochure: "Brochure request",
};

/** Map our lead to Leadrat's create-lead body. Extra details go into notes so nothing is lost. */
export function toLeadratLead(lead: Lead, project = process.env.LEADRAT_PROJECT, assignTo = process.env.LEADRAT_ASSIGN_TO) {
  const notes = [
    enquiryLabels[lead.enquiryType],
    lead.villa && `Villa: ${lead.villa}`,
    (lead.visitDate || lead.visitTime) && `Preferred visit: ${[lead.visitDate, lead.visitTime].filter(Boolean).join(" ")}`,
    lead.message && `Message: ${lead.message}`,
    lead.submissionPage && `Page: ${lead.submissionPage}`,
    Object.values(lead.utm).some(Boolean) &&
      `UTM: ${Object.entries(lead.utm).filter(([, v]) => v).map(([k, v]) => `${k}=${v}`).join(", ")}`,
    `Consent: ${lead.consent.timestamp} (privacy policy v${lead.consent.privacyPolicyVersion})`,
  ].filter(Boolean);
  return {
    name: lead.fullName,
    contactNo: `${lead.countryCode}${lead.mobile}`,
    countryCode: lead.countryCode,
    ...(lead.email && { email: lead.email }),
    notes: notes.join("\n"),
    enquiry: { leadSource: "website", subSource: enquiryLabels[lead.enquiryType] },
    ...(project && { projectsList: [project] }),
    ...(assignTo && { assignTo }),
  };
}

// Reused across requests in a warm serverless instance; refreshed a minute before expiry.
let cached: { token: string; expires: number } | null = null;

async function getToken(signal: AbortSignal): Promise<string | CrmResult> {
  if (cached && cached.expires > Date.now()) return cached.token;
  const { LEADRAT_API_KEY: apiKey, LEADRAT_SECRET_KEY: secretKey, LEADRAT_TENANT: tenant } = process.env;
  if (!apiKey || !secretKey || !tenant) return { ok: false, retryable: false, reason: "LEADRAT_API_KEY / LEADRAT_SECRET_KEY / LEADRAT_TENANT missing" };
  const res = await fetch(`${base()}/api/v1/authentication/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json", tenant },
    body: JSON.stringify({ apiKey, secretKey }),
    signal,
    cache: "no-store",
  });
  const body = (await res.json().catch(() => ({}))) as { succeeded?: boolean; data?: { accessToken?: string; expiresIn?: number } };
  if (!res.ok || !body.data?.accessToken) return { ok: false, retryable: res.status >= 500 || res.status === 429, reason: `token HTTP ${res.status}` };
  cached = { token: body.data.accessToken, expires: Date.now() + Math.max(0, (body.data.expiresIn ?? 3600) - 60) * 1000 };
  return cached.token;
}

export const leadratAdapter: CrmAdapter = {
  name: "leadrat",
  async submit(lead, { signal }) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const token = await getToken(signal);
      if (typeof token !== "string") return token;
      const res = await fetch(`${base()}/api/v1/lead`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, tenant: process.env.LEADRAT_TENANT! },
        body: JSON.stringify(toLeadratLead(lead)),
        signal,
        cache: "no-store",
      });
      if (res.status === 401 && attempt === 0) {
        cached = null; // token revoked or expired early: fetch a fresh one once
        continue;
      }
      const body = (await res.json().catch(() => ({}))) as { succeeded?: boolean; data?: string };
      if (res.ok && body.succeeded !== false) return { ok: true, externalId: body.data };
      // Status only: Leadrat's error text can echo the visitor's phone or email into our logs.
      return { ok: false, retryable: res.status >= 500 || res.status === 429, reason: `lead HTTP ${res.status}` };
    }
    return { ok: false, retryable: false, reason: "unauthorized" };
  },
};
