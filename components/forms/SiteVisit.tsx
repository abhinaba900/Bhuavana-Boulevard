"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { media } from "@/content/media";
import { contact } from "@/content/site";
import type { EnquiryType } from "@/lib/leads/schema";
import { track } from "@/lib/analytics";
import { LeadForm } from "./LeadForm";
import { useFocusTrap } from "@/components/ui/useFocusTrap";

type Opts = { enquiryType?: EnquiryType; villa?: string };
const Ctx = createContext<(o?: Opts) => void>(() => {});
export const useSiteVisit = () => useContext(Ctx);

const COPY: Record<EnquiryType, { label: string; title: string; submit: string }> = {
  site_visit: { label: "Your invitation", title: "Arrange your visit.", submit: "Request a Site Visit" },
  availability: { label: "Villa availability", title: "Find the right residence.", submit: "Enquire About Availability" },
  pricing: { label: "Pricing", title: "Current pricing & inclusions.", submit: "Request Pricing Details" },
  general: { label: "Enquiry", title: "Speak with our team.", submit: "Send Enquiry" },
  brochure: { label: "Brochure", title: "Request the brochure.", submit: "Request Brochure" },
};

export function SiteVisitProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Opts | null>(null);
  const [key, setKey] = useState(0);
  const returnFocus = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const open = useCallback((o: Opts = {}) => {
    returnFocus.current = document.activeElement as HTMLElement;
    setKey((k) => k + 1);
    setState(o);
  }, []);
  const close = useCallback(() => {
    setState(null);
    requestAnimationFrame(() => returnFocus.current?.focus());
  }, []);

  useFocusTrap(panel, !!state, close);

  useEffect(() => {
    if (!state) return;
    const y = window.scrollY;
    const b = document.body.style;
    const prev = { position: b.position, top: b.top, width: b.width };
    Object.assign(b, { position: "fixed", top: `-${y}px`, width: "100%" });
    return () => {
      Object.assign(b, prev);
      window.scrollTo(0, y);
    };
  }, [state]);

  const type = state?.enquiryType ?? "site_visit";
  const copy = COPY[type];

  return (
    <Ctx.Provider value={open}>
      {children}
      {state && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center" role="presentation">
          <div className="absolute inset-0 animate-[fade_.4s_ease] bg-forest-deep/60" onClick={close} aria-hidden />
          <div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sv-title"
            className="relative grid max-h-[100dvh] w-full grid-rows-[minmax(0,1fr)] animate-[rise_.55s_cubic-bezier(.22,.61,.36,1)] overflow-hidden bg-ivory md:max-h-[min(92dvh,52rem)] md:w-[min(92vw,68rem)] md:grid-cols-[0.9fr_1.1fr]"
          >
            <div className="relative hidden md:block">
              <Image src={media.exteriorNight.src} alt="" fill sizes="164vh" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
              <p className="absolute bottom-8 left-8 right-8 font-serif text-[1.75rem] leading-tight text-ivory italic">A world of your own.</p>
              <span className="absolute top-4 left-4 bg-forest-deep/55 px-2 py-1 text-[0.625rem] tracking-[0.08em] text-ivory">Artist’s impression</span>
            </div>
            <div className="overflow-y-auto overscroll-contain px-6 pt-6 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-10 md:px-12 md:py-12">
              <div className="mb-8 flex items-start justify-between gap-6">
                <div>
                  <p className="label mb-4 text-olive">{copy.label}</p>
                  <h2 id="sv-title" className="h-sub">
                    {copy.title}
                  </h2>
                </div>
                <button type="button" onClick={close} aria-label="Close" className="-mr-2 -mt-1 grid size-11 shrink-0 place-items-center transition-colors hover:bg-forest/5">
                  <X strokeWidth={1.25} className="size-6" />
                </button>
              </div>
              <LeadForm key={key} enquiryType={type} defaultVilla={state.villa} submitLabel={copy.submit} compact={false} />
              <p className="mt-8 border-t border-line pt-5 text-[0.8125rem] text-ink-soft">
                Prefer to talk?{" "}
                <a href={contact.phoneHref} className="font-semibold text-ink underline-offset-4 hover:underline" onClick={() => track("phone_click", { location: "modal" })}>
                  {contact.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}

export function SiteVisitButton({
  children = "Book a Site Visit",
  className = "btn btn-primary",
  enquiryType,
  villa,
}: {
  children?: ReactNode;
  className?: string;
  enquiryType?: EnquiryType;
  villa?: string;
}) {
  const open = useSiteVisit();
  return (
    <button type="button" className={className} onClick={() => open({ enquiryType, villa })} aria-haspopup="dialog">
      {children}
    </button>
  );
}
