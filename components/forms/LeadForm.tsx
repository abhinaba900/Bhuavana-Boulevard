"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { contact } from "@/content/site";
import { readAttribution, track } from "@/lib/analytics";
import { leadFormSchema, villaOptions, visitTimes, type EnquiryType, type LeadFormValues } from "@/lib/leads/schema";
import { Arrow } from "@/components/ui/primitives";

const SUCCESS: Record<EnquiryType, string> = {
  site_visit: "Thank you for your request. Our team will contact you to confirm your visit.",
  general: "Thank you for your interest in Bhuvana Boulevard. Our team will be in touch to assist you with your enquiry.",
  pricing: "Thank you for your interest in Bhuvana Boulevard. Our team will be in touch to assist you with your enquiry.",
  availability: "Thank you for your interest in Bhuvana Boulevard. Our team will be in touch to assist you with your enquiry.",
  brochure: "Thank you for your interest in Bhuvana Boulevard. Our team will be in touch to assist you with your enquiry.",
};

const COUNTRY_CODES = ["+91", "+971", "+1", "+44", "+65", "+61", "+966", "+974", "+968", "+965", "+973", "+49", "+64"];
const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void };
  }
}

type Props = {
  enquiryType?: EnquiryType;
  tone?: "light" | "dark";
  compact?: boolean;
  defaultVilla?: string;
  submitLabel?: string;
  onDone?: () => void;
};

export function LeadForm({ enquiryType = "site_visit", tone = "light", compact = false, defaultVilla = "", submitLabel = "Request a Site Visit" }: Props) {
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const submissionId = useRef<string>("");
  const turnstileToken = useRef<string>("");
  const turnstileBox = useRef<HTMLDivElement>(null);
  const turnstileId = useRef<string | undefined>(undefined);
  const statusRef = useRef<HTMLDivElement>(null);
  const isVisit = enquiryType === "site_visit";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: { countryCode: "+91", villa: (defaultVilla as LeadFormValues["villa"]) || "", visitTime: "", email: "", visitDate: "", message: "" },
    mode: "onTouched",
  });

  const renderTurnstile = () => {
    if (!TURNSTILE_KEY || !window.turnstile || !turnstileBox.current || turnstileId.current) return;
    turnstileId.current = window.turnstile.render(turnstileBox.current, {
      sitekey: TURNSTILE_KEY,
      theme: tone === "dark" ? "dark" : "light",
      appearance: "interaction-only",
      callback: (t: string) => (turnstileToken.current = t),
    });
  };
  useEffect(renderTurnstile);

  useEffect(() => {
    if (status === "success" || status === "error") statusRef.current?.focus();
  }, [status]);

  const onSubmit = async (values: LeadFormValues) => {
    if (status === "sending") return;
    submissionId.current ||= crypto.randomUUID();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          submissionId: submissionId.current,
          enquiryType,
          submissionPage: window.location.pathname,
          attribution: readAttribution(),
          consentTimestamp: new Date().toISOString(),
          turnstileToken: turnstileToken.current || undefined,
          website: (document.getElementById(`${uid}-website`) as HTMLInputElement | null)?.value ?? "",
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (!res.ok || !body.ok) throw new Error(body.message || "We could not send your enquiry right now.");
      setStatus("success");
      track(isVisit ? "site_visit_request" : "generate_lead", { enquiry_type: enquiryType, villa: values.villa || undefined });
      if (enquiryType === "pricing") track("pricing_enquiry");
      if (enquiryType === "availability") track("availability_enquiry");
    } catch (e) {
      setError(e instanceof Error ? e.message : "We could not send your enquiry right now.");
      setStatus("error");
      if (turnstileId.current) window.turnstile?.reset(turnstileId.current);
    }
  };

  const dark = tone === "dark";
  const muted = dark ? "text-ivory/70" : "text-ink-soft";
  const errCls = dark ? "text-[#f0b6a6]" : "text-[#9b3b28]";

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="py-6 outline-none">
        <p className="label mb-5 text-brass">Received</p>
        <p className="h-sub mb-5">{SUCCESS[enquiryType]}</p>
        <p className={`text-sm ${muted}`}>
          If you would like to speak with us sooner, call{" "}
          <a className="underline underline-offset-4" href={contact.phoneHref} onClick={() => track("phone_click", { location: "form_success" })}>
            {contact.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  const F = (p: Omit<FieldProps, "uid" | "muted" | "errCls">) => <Field uid={uid} muted={muted} errCls={errCls} {...p} />;
  const a = (id: string, e?: unknown) => ({ id: `${uid}-${id}`, "aria-invalid": e ? true : undefined, "aria-describedby": e ? `${uid}-${id}-err` : undefined });
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={dark ? "on-dark text-ivory" : ""} aria-busy={status === "sending"}>
      {TURNSTILE_KEY && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onLoad={renderTurnstile} />}
      <div className={`grid gap-x-8 gap-y-[clamp(1rem,2.6svh,1.5rem)] ${compact ? "" : "sm:grid-cols-2"}`}>
        {F({ id: "name", label: "Full name", error: errors.fullName?.message, className: compact ? "" : "sm:col-span-2",  children: (
          <input className="field" autoComplete="name" {...a("name", errors.fullName)} {...register("fullName")} />
        )})}
        {F({ id: "mobile", label: "Mobile number", error: errors.mobile?.message || errors.countryCode?.message, className: compact ? "" : "sm:col-span-2",  children: (
          <div className="flex gap-4">
            <select aria-label="Country code" className="field w-[5.75rem] shrink-0 pr-6" autoComplete="tel-country-code" {...register("countryCode")}>
              {COUNTRY_CODES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <input className="field" type="tel" inputMode="tel" autoComplete="tel-national" {...a("mobile", errors.mobile)} {...register("mobile")} />
          </div>
        )})}
        {F({ id: "email", label: "Email address", optional: true, error: errors.email?.message,  children: (
          <input className="field" type="email" inputMode="email" autoComplete="email" {...a("email", errors.email)} {...register("email")} />
        )})}
        {F({ id: "villa", label: "Interested villa configuration", optional: true,  children: (
          <select className="field pr-6" {...a("villa")} {...register("villa")}>
            <option value="">Select</option>
            {villaOptions.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        )})}
        {isVisit && (
          <>
            {F({ id: "date", label: "Preferred visit date", optional: true, error: errors.visitDate?.message,  children: (
              <input className="field" type="date" min={today} {...a("date", errors.visitDate)} {...register("visitDate")} />
            )})}
            {F({ id: "time", label: "Preferred time", optional: true,  children: (
              <select className="field pr-6" {...a("time")} {...register("visitTime")}>
                <option value="">Select</option>
                {visitTimes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            )})}
          </>
        )}
        {!compact &&
          F({ id: "message", label: "Message", optional: true, error: errors.message?.message, className: "sm:col-span-2",  children: (
            <textarea className="field min-h-[clamp(4rem,9svh,6rem)] resize-y" rows={2} {...a("message", errors.message)} {...register("message")} />
          )})}
      </div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-[clamp(1rem,3svh,1.75rem)]">
        <label className={`flex cursor-pointer items-start gap-3 text-[0.8125rem] leading-relaxed ${muted}`}>
          <input type="checkbox" className="mt-1 size-4 shrink-0 accent-[#a18a60]" {...a("consent", errors.consent)} {...register("consent")} />
          <span>
            I agree to be contacted regarding my enquiry and acknowledge the{" "}
            <Link href="/privacy-policy" className="underline underline-offset-4" target="_blank">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${uid}-consent-err`} className={`mt-1.5 text-[0.8125rem] ${errCls}`}>
            {errors.consent.message}
          </p>
        )}
      </div>

      <div ref={turnstileBox} className="mt-4" />

      <div className="mt-[clamp(1.25rem,3.5svh,2rem)] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"} className={`btn ${dark ? "btn-light" : "btn-primary"} w-full whitespace-nowrap sm:w-auto sm:shrink-0`}>
          {status === "sending" ? "Sending…" : submitLabel}
          {status !== "sending" && <Arrow />}
        </button>
        {isVisit && <p className={`text-[0.75rem] ${muted} sm:max-w-[16rem]`}>Our team will call you to confirm a time that suits you.</p>}
      </div>

      <div aria-live="assertive">
        {status === "error" && (
          <div ref={statusRef} tabIndex={-1} className={`mt-6 border-l-2 border-[#c2654f] pl-4 text-sm outline-none ${dark ? "text-ivory" : "text-ink"}`}>
            <p className="font-medium">{error}</p>
            <p className={muted}>
              Please try again, or reach our team directly on{" "}
              <a className="underline underline-offset-4" href={contact.phoneHref}>
                {contact.phoneDisplay}
              </a>{" "}
              or{" "}
              <a className="underline underline-offset-4" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </form>
  );
}

type FieldProps = { uid: string; id: string; label: string; optional?: boolean; children: React.ReactNode; error?: string; className?: string; muted: string; errCls: string };

function Field({ uid, id, label, optional, children, error: e, className = "", muted, errCls }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={`${uid}-${id}`} className={`block text-[0.75rem] font-medium tracking-[0.04em] ${muted}`}>
        {label} {optional ? <span className="opacity-70">(optional)</span> : <span aria-hidden>*</span>}
      </label>
      {children}
      {e && (
        <p id={`${uid}-${id}-err`} className={`mt-1.5 text-[0.8125rem] ${errCls}`}>
          {e}
        </p>
      )}
    </div>
  );
}
