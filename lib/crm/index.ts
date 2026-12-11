import "server-only";
import type { Lead } from "@/lib/leads/schema";
import { leadratAdapter } from "./leadrat";

/**
 * Provider-independent CRM contract. Add a provider by implementing CrmAdapter in this
 * folder and registering it in `getCrmAdapter`. Frontend forms never change.
 */
export type CrmResult = { ok: true; externalId?: string } | { ok: false; retryable: boolean; reason: string };

export interface CrmAdapter {
  name: string;
  submit(lead: Lead, opts: { idempotencyKey: string; signal: AbortSignal }): Promise<CrmResult>;
}

const TIMEOUT_MS = Number(process.env.CRM_TIMEOUT_MS ?? 10000);

/** Generic HTTPS webhook adapter (works with most CRMs' inbound lead endpoints, Zapier, Make, etc.). */
const webhookAdapter: CrmAdapter = {
  name: "webhook",
  async submit(lead, { idempotencyKey, signal }) {
    const url = process.env.CRM_WEBHOOK_URL;
    if (!url || !url.startsWith("https://")) return { ok: false, retryable: false, reason: "CRM_WEBHOOK_URL missing or not https" };
    const headers: Record<string, string> = { "Content-Type": "application/json", "Idempotency-Key": idempotencyKey };
    if (process.env.CRM_WEBHOOK_TOKEN) headers.Authorization = `Bearer ${process.env.CRM_WEBHOOK_TOKEN}`;
    const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(lead), signal, cache: "no-store" });
    if (res.ok) {
      const body = (await res.json().catch(() => ({}))) as { id?: string };
      return { ok: true, externalId: body.id };
    }
    return { ok: false, retryable: res.status >= 500 || res.status === 429, reason: `HTTP ${res.status}` };
  },
};

/** Development-only mock. Refuses to run in production so real enquiries are never discarded. */
const mockAdapter: CrmAdapter = {
  name: "mock",
  async submit(lead) {
    if (process.env.NODE_ENV === "production") return { ok: false, retryable: false, reason: "mock adapter disabled in production" };
    if (process.env.CRM_MOCK_FAIL === "true") return { ok: false, retryable: true, reason: "simulated CRM outage" };
    await new Promise((r) => setTimeout(r, 600));
    // Log only non-personal metadata.
    console.info(`[crm:mock] accepted ${lead.enquiryType} ${lead.submissionId.slice(0, 8)}…`);
    return { ok: true, externalId: `mock-${lead.submissionId.slice(0, 8)}` };
  },
};

export function getCrmAdapter(): CrmAdapter | null {
  const provider = process.env.CRM_PROVIDER ?? (process.env.NODE_ENV === "production" ? "" : "mock");
  switch (provider) {
    case "webhook":
      return webhookAdapter;
    case "leadrat":
      return leadratAdapter;
    case "mock":
      return process.env.NODE_ENV === "production" ? null : mockAdapter;
    default:
      return null;
  }
}

export async function submitToCrm(adapter: CrmAdapter, lead: Lead): Promise<CrmResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await adapter.submit(lead, { idempotencyKey: lead.submissionId, signal: controller.signal });
  } catch (e) {
    const aborted = e instanceof Error && e.name === "AbortError";
    return { ok: false, retryable: true, reason: aborted ? "timeout" : "network error" };
  } finally {
    clearTimeout(timer);
  }
}
