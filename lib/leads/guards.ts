/**
 * Request guards for /api/leads.
 * shortcut: in-memory state is per server instance (resets on cold start and is not shared
 * between Vercel instances). Upgrade to Upstash Redis / Vercel KV if spam or duplicates
 * become a problem at scale.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

export function rateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t > WINDOW_MS)) hits.delete(k);
  return recent.length > MAX_PER_WINDOW;
}

/** Remembers submission IDs the CRM accepted, so a retried request is answered idempotently. */
const accepted = new Map<string, number>();
export const wasAccepted = (id: string) => accepted.has(id);
export function markAccepted(id: string, now = Date.now()) {
  accepted.set(id, now);
  if (accepted.size > 5000) for (const [k, t] of accepted) if (now - t > 24 * 3600 * 1000) accepted.delete(k);
}

/** IDs currently being forwarded, to stop double-clicks creating two CRM leads. */
const inFlight = new Set<string>();
export const claim = (id: string) => (inFlight.has(id) ? false : (inFlight.add(id), true));
export const release = (id: string) => void inFlight.delete(id);

export async function verifyTurnstile(token: string | undefined, ip: string): Promise<"ok" | "failed" | "not-configured"> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return "not-configured";
  if (!token) return "failed";
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip !== "unknown") body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success ? "ok" : "failed";
  } catch {
    return "failed";
  }
}
