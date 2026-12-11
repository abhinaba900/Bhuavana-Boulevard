import { contact } from "@/content/site";
import { EmblemLines, Reveal, SectionLabel } from "@/components/ui/primitives";
import { LeadForm } from "@/components/forms/LeadForm";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import type { EnquiryType } from "@/lib/leads/schema";

/* 13 — Invitation */
export function Invitation({
  id = "contact",
  label = "Your Invitation",
  title = <>Come experience a world of your <em>own.</em></>,
  body = "Discover the spaces, details and experiences that make Bhuvana Boulevard a more personal way to live. Arrange a visit with our team.",
  formTitle = "Book a Site Visit",
  enquiryType = "site_visit",
  submitLabel,
}: {
  id?: string;
  label?: string;
  title?: React.ReactNode;
  body?: string;
  formTitle?: string;
  enquiryType?: EnquiryType;
  submitLabel?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="on-dark relative overflow-hidden bg-forest text-ivory">
      <EmblemLines className="pointer-events-none absolute -top-20 -left-32 h-[44rem] w-auto text-ivory/[0.05]" />
      <div className="shell relative grid-12 gap-y-14 py-[var(--section-y)]">
        <div className="col-span-4 md:col-span-5">
          <Reveal>
            <SectionLabel className="mb-7 text-sand">{label}</SectionLabel>
          </Reveal>
          <Reveal as="h2" id={`${id}-title`} className="h-section" delay={80}>
            {title}
          </Reveal>
          <Reveal as="p" className="lede mt-8 max-w-md" delay={140}>
            {body}
          </Reveal>
          <Reveal delay={200} className="mt-[clamp(1.5rem,5svh,3rem)] border-t border-ivory/15 pt-6">
            <p className="label mb-2 text-sand">Speak with our team</p>
            <TrackedLink event="phone_click" params={{ location: "invitation" }} href={contact.phoneHref} className="font-serif text-[2rem] leading-tight hover:italic">
              {contact.phoneDisplay}
            </TrackedLink>
          </Reveal>
        </div>
        <Reveal className="col-span-4 md:col-span-6 md:col-start-7" delay={120}>
          <h3 className="mb-[clamp(1rem,3svh,2rem)] font-serif text-[1.75rem]">{formTitle}</h3>
          <LeadForm tone="dark" enquiryType={enquiryType} {...(submitLabel ? { submitLabel } : {})} />
        </Reveal>
      </div>
    </section>
  );
}
