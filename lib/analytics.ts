"use client";

import { analytics } from "@/content/site";

/**
 * Conversion tracking. Never pass names, phone numbers or emails in `params`.
 * Events are dropped unless the visitor has accepted analytics cookies.
 */
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const CONSENT_KEY = "bb-consent";
export type Consent = "granted" | "denied";

export function getConsent(): Consent | null {
  try {
    return (localStorage.getItem(CONSENT_KEY) as Consent | null) ?? null;
  } catch {
    return null;
  }
}

export type TrackEvent =
  | "generate_lead"
  | "site_visit_request"
  | "pricing_enquiry"
  | "availability_enquiry"
  | "phone_click"
  | "whatsapp_click"
  | "directions_click"
  | "floor_plan_download"
  | "brochure_download"
  | "villa_select";

export function track(event: TrackEvent, params: Params = {}) {
  if (typeof window === "undefined" || getConsent() !== "granted") return;
  window.gtag?.("event", event, params);
  if (event === "generate_lead" || event === "site_visit_request") {
    window.fbq?.("track", "Lead", { content_name: params.enquiry_type });
    if (analytics.googleAdsId && analytics.googleAdsLeadLabel) {
      window.gtag?.("event", "conversion", { send_to: `${analytics.googleAdsId}/${analytics.googleAdsLeadLabel}` });
    }
  } else if (event === "phone_click" || event === "whatsapp_click") {
    window.fbq?.("track", "Contact");
  }
}

/* ---- Marketing attribution (first touch per browser session) ---- */
const ATTR_KEY = "bb-attribution";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export type Attribution = Partial<Record<(typeof UTM)[number] | "referrer" | "landingPage", string>>;

export function captureAttribution() {
  try {
    if (sessionStorage.getItem(ATTR_KEY)) return;
    const url = new URL(window.location.href);
    const data: Attribution = { landingPage: url.pathname + url.search };
    for (const k of UTM) {
      const v = url.searchParams.get(k);
      if (v) data[k] = v.slice(0, 200);
    }
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) data.referrer = document.referrer.slice(0, 500);
    sessionStorage.setItem(ATTR_KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable: attribution simply omitted */
  }
}

export function readAttribution(): Attribution {
  try {
    return JSON.parse(sessionStorage.getItem(ATTR_KEY) ?? "{}") as Attribution;
  } catch {
    return {};
  }
}
