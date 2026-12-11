import type { Metadata } from "next";
import { media } from "@/content/media";
import { contact, rera } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/primitives";
import { LeadForm } from "@/components/forms/LeadForm";
import { TrackedLink } from "@/components/analytics/TrackedLink";

export const metadata: Metadata = {
  title: "Book a Site Visit | Bhuvana Boulevard",
  description: "Arrange a visit to Bhuvana Boulevard, opposite Campan Valley, off Varthur Road, Bengaluru. Call +91 63648 57534 or request a site visit online.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", images: [media.entrance.src] },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title={<>We’d love to <em>welcome you.</em></>}
        subtitle="Discover Bhuvana Boulevard in person. Our team is here to help you explore the residences, understand the details and find a home that feels right for you."
        media={media.entrance}
        position="35% 55%"
        crumb="Contact"
        path="/contact"
        short
      />
      <section className="py-[var(--section-y)]">
        <div className="shell grid-12 gap-y-16">
          <div className="col-span-4 md:col-span-4">
            <SectionLabel className="mb-8 text-olive">Visit &amp; Contact</SectionLabel>
            <dl className="space-y-9">
              <div>
                <dt className="label mb-3 text-ink-soft">Address</dt>
                <dd>
                  <address className="font-serif text-[1.5rem] leading-snug not-italic">
                    {contact.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                  <TrackedLink event="directions_click" params={{ location: "contact" }} href={contact.directionsUrl} target="_blank" rel="noopener" className="link mt-4">
                    Get Directions
                  </TrackedLink>
                </dd>
              </div>
              <div>
                <dt className="label mb-3 text-ink-soft">Sales</dt>
                <dd>
                  <TrackedLink event="phone_click" params={{ location: "contact" }} href={contact.phoneHref} className="font-serif text-[1.75rem] hover:italic">
                    {contact.phoneDisplay}
                  </TrackedLink>
                </dd>
              </div>
              <div>
                <dt className="label mb-3 text-ink-soft">Email</dt>
                <dd>
                  <a href={`mailto:${contact.email}`} className="text-[1.0625rem] underline-offset-4 hover:underline">
                    {contact.email}
                  </a>
                </dd>
              </div>
              {contact.hours && (
                <div>
                  <dt className="label mb-3 text-ink-soft">Visiting hours</dt>
                  <dd>{contact.hours}</dd>
                </div>
              )}
              <div>
                <dt className="label mb-3 text-ink-soft">RERA</dt>
                <dd className="space-y-1 text-[0.8125rem] text-ink-soft">
                  {rera.numbers.map((n) => (
                    <p key={n}>{n}</p>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <div className="border-t border-forest pt-10">
              <h2 className="h-sub">Arrange your visit.</h2>
              <p className="mt-4 mb-10 max-w-lg text-ink-soft">Share a few details and a preferred time. Our sales team will contact you to confirm your visit.</p>
              <LeadForm enquiryType="site_visit" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
