"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { analytics, contact } from "@/content/site";
import { captureAttribution, CONSENT_KEY, getConsent, track, type Consent } from "@/lib/analytics";
import { SiteVisitButton } from "@/components/forms/SiteVisit";

/**
 * Reveal-on-scroll observer + attribution capture. Watches the DOM for [data-reveal] nodes, because
 * after a client-side navigation the new page renders after any pathname-based effect would run.
 */
export function RevealObserver() {
  useEffect(() => {
    captureAttribution();
  }, []);
  useEffect(() => {
    const pending = () => Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      document.documentElement.classList.remove("js");
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          // also reveal anything already scrolled past (anchor jumps, End key) so scrolling back up never shows gaps
          if (en.isIntersecting || en.boundingClientRect.top < 0) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    const observeAll = () => pending().forEach((e) => io.observe(e)); // observe() on an already-observed node is a no-op
    observeAll();
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        observeAll();
      });
    });
    // class changes too: a React re-render with a new className drops our added "is-in"
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    // a fast fling can carry a short block past the viewport between frames without an IO callback
    let timer = 0;
    const onScroll = () => {
      if (timer) return;
      timer = window.setTimeout(() => {
        timer = 0;
        pending().forEach((e) => e.getBoundingClientRect().bottom < 0 && e.classList.add("is-in"));
      }, 200);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      mo.disconnect();
      io.disconnect();
    };
  }, []);
  return null;
}

/** Brief first-visit emblem animation. Never blocks content: it fades out on its own timer. */
export function BrandLoader() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (sessionStorage.getItem("bb-intro") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      sessionStorage.setItem("bb-intro", "1");
    } catch {
      return;
    }
    document.documentElement.dataset.intro = "1";
    setShow(true);
    const t = setTimeout(() => {
      setShow(false);
      delete document.documentElement.dataset.intro;
    }, 1400);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] grid animate-[loaderOut_.6s_.75s_ease_forwards] place-items-center bg-forest-deep text-ivory">
      <svg viewBox="0 0 120 150" className="h-24 w-auto" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path pathLength={1} className="loader-stroke" d="M8 148V60C8 29 31 6 60 6s52 23 52 54v88" />
        <path pathLength={1} className="loader-stroke [animation-delay:.15s]" d="M20 148V78c0-14 6-24 18-27M100 148V78c0-14-6-24-18-27" />
        <path pathLength={1} className="loader-stroke [animation-delay:.3s]" d="M60 148V100M60 128c-6-2-10-6-11-12M60 128c6-2 10-6 11-12M60 116c-5-2-8-5-9-10M60 116c5-2 8-5 9-10" />
      </svg>
    </div>
  );
}

/** Sticky mobile actions: Call, WhatsApp (only when confirmed), Book Visit. */
export function MobileActionBar() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const on = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 140;
      const inForm = document.activeElement instanceof HTMLElement && document.activeElement.matches("input,select,textarea");
      setVisible(window.scrollY > window.innerHeight * 0.6 && !nearEnd && !inForm);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", on);
    return () => {
      window.removeEventListener("scroll", on);
      document.removeEventListener("focusin", on);
      document.removeEventListener("focusout", on);
    };
  }, []);
  const wa = contact.whatsapp;
  return (
    <div
      className={`pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/97 backdrop-blur-sm transition-transform duration-500 md:hidden ${visible ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className={`grid h-16 ${wa.enabled ? "grid-cols-[1fr_1fr_1.5fr]" : "grid-cols-[1fr_1.6fr]"} text-[0.8125rem] font-semibold tracking-[0.04em]`}>
        <a href={contact.phoneHref} onClick={() => track("phone_click", { location: "action_bar" })} className="flex items-center justify-center gap-2 border-r border-line">
          <Phone className="size-4" strokeWidth={1.5} /> Call
        </a>
        {wa.enabled && (
          <a
            href={`https://wa.me/${wa.number}?text=${encodeURIComponent(wa.message)}`}
            target="_blank"
            rel="noopener"
            onClick={() => track("whatsapp_click", { location: "action_bar" })}
            className="flex items-center justify-center border-r border-line"
          >
            WhatsApp
          </a>
        )}
        <SiteVisitButton className="flex items-center justify-center bg-forest text-ivory">Book Visit</SiteVisitButton>
      </div>
    </div>
  );
}

/** Loads GA4 / Google Ads / Meta Pixel only after consent. Shows a small, non-blocking consent note. */
export function Analytics() {
  const enabled = !!(analytics.gaId || analytics.metaPixelId || analytics.googleAdsId);
  const [consent, setConsent] = useState<Consent | null | "unknown">("unknown");
  useEffect(() => setConsent(getConsent()), []);
  if (!enabled || consent === "unknown") return null;

  const decide = (c: Consent) => {
    try {
      localStorage.setItem(CONSENT_KEY, c);
    } catch {}
    setConsent(c);
  };

  const gtagId = analytics.gaId || analytics.googleAdsId;
  return (
    <>
      {consent === "granted" && gtagId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());${
              analytics.gaId ? `gtag('config','${analytics.gaId}',{anonymize_ip:true});` : ""
            }${analytics.googleAdsId ? `gtag('config','${analytics.googleAdsId}');` : ""}`}
          </Script>
        </>
      )}
      {consent === "granted" && analytics.metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${analytics.metaPixelId}');fbq('track','PageView');`}
        </Script>
      )}
      {consent === null && (
        <div role="region" aria-label="Cookie preferences" className="fixed bottom-4 left-4 z-[70] max-w-sm border border-line bg-paper p-5 text-[0.8125rem] text-ink shadow-[0_20px_40px_-28px_rgba(28,41,34,.5)]">
          <p className="leading-relaxed text-ink-soft">
            We use optional analytics cookies to understand how visitors use this site. See our{" "}
            <a href="/privacy-policy" className="underline underline-offset-4">
              Privacy Policy
            </a>
            .
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" className="btn btn-primary !min-h-10 !px-4" onClick={() => decide("granted")}>
              Accept
            </button>
            <button type="button" className="btn btn-outline !min-h-10 !px-4" onClick={() => decide("denied")}>
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
