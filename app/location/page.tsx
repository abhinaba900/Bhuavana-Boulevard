import type { Metadata } from "next";
import { media } from "@/content/media";
import { contact } from "@/content/site";
import { landmarks } from "@/content/places";
import { PageHero } from "@/components/ui/PageHero";
import { ArchImage, Reveal, SectionLabel } from "@/components/ui/primitives";
import { LocationExplorer } from "@/components/location/LocationExplorer";
import { SiteVisitButton } from "@/components/forms/SiteVisit";
import { TrackedLink } from "@/components/analytics/TrackedLink";

export const metadata: Metadata = {
  title: "Villas off Varthur Road, East Bengaluru | Bhuvana Boulevard",
  description: "Bhuvana Boulevard is located opposite Campan Valley, off Varthur Road, Bengaluru 560087, within reach of Whitefield, schools, hospitals and shopping destinations.",
  alternates: { canonical: "/location" },
  openGraph: { url: "/location", images: [media.entrance.src] },
};

export default function LocationPage() {
  return (
    <>
      <PageHero
        label="Location"
        title={<>Close to everything that <em>matters.</em></>}
        subtitle="An address in East Bengaluru that brings work, education, healthcare and everyday conveniences within reach."
        media={media.entrance}
        position="40% 55%"
        crumb="Location"
        path="/location"
      />

      <section aria-labelledby="addr-title" className="py-[var(--section-y)]">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-5">
            <Reveal>
              <SectionLabel className="mb-7 text-olive">The Address</SectionLabel>
            </Reveal>
            <Reveal as="h2" id="addr-title" className="h-section" delay={80}>
              Off Varthur Road, <em>East Bengaluru.</em>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-5 md:col-start-8 md:self-end">
            <Reveal as="p" className="lede" delay={140}>
              Bhuvana Boulevard sits opposite Campan Valley, off Varthur Road, in a part of the city shaped by Whitefield’s technology parks and a growing network of schools, hospitals and
              lifestyle destinations.
            </Reveal>
            <Reveal as="address" className="mt-8 text-[0.9375rem] not-italic" delay={180}>
              {contact.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Neighbourhood map" className="bg-paper py-[var(--section-y)]">
        <div className="shell">
          <LocationExplorer />
        </div>
      </section>

      <section aria-labelledby="nb-title" className="py-[var(--section-y)]">
        <div className="shell">
          <Reveal as="h2" id="nb-title" className="h-sub mb-14 max-w-2xl">
            The neighbourhood, at a glance.
          </Reveal>
          <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-5">
            {landmarks.map((g, i) => (
              <Reveal key={g.category} delay={i * 80}>
                <p className="label mb-5 border-b border-line pb-4 text-olive">{g.category}</p>
                <ul className="space-y-2.5">
                  {g.items.map((it) => (
                    <li key={it.name} className="font-serif text-[1.3rem] leading-snug">
                      {it.name}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <p className="mt-14 max-w-2xl text-[0.75rem] leading-relaxed text-ink-soft">
            Landmarks are listed for orientation only. We do not publish travel times or distances, which vary with route and traffic, and make no claims about future infrastructure or property
            values.
          </p>
        </div>
      </section>

      <section aria-labelledby="loc-close" className="on-dark bg-forest text-ivory">
        <div className="shell grid-12 items-center gap-y-12 py-[var(--section-y)]">
          <div className="col-span-4 md:col-span-6">
            <Reveal as="h2" id="loc-close" className="h-section">
              Your next chapter <em>begins here.</em>
            </Reveal>
            <Reveal delay={150} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <TrackedLink event="directions_click" params={{ location: "location_close" }} href={contact.directionsUrl} target="_blank" rel="noopener" className="btn btn-light">
                Get Directions
              </TrackedLink>
              <SiteVisitButton className="btn btn-outline btn-outline-light">Arrange a Site Visit</SiteVisitButton>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-5 md:col-start-8">
            <ArchImage media={media.exteriorStreet} aspect="aspect-[4/3]" sizes="(min-width: 768px) 40vw, 100vw" />
          </div>
        </div>
      </section>
    </>
  );
}
