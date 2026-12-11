import type { Metadata } from "next";
import { media } from "@/content/media";
import { specifications } from "@/content/residences";
import { project } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { ArchImage, Reveal, SectionLabel } from "@/components/ui/primitives";
import { VillaExplorer } from "@/components/viewers/VillaExplorer";
import { Accordion } from "@/components/ui/Accordion";
import { Invitation } from "@/components/home/Invitation";

export const metadata: Metadata = {
  title: "Villas with Private Lifts & Terrace Gardens in Varthur | Bhuvana Boulevard",
  description: "Four-bedroom villas from 2,915 to 3,685 sq. ft. (SBA) with private lifts and terrace gardens. Explore configurations, floor plans and specifications at Bhuvana Boulevard.",
  alternates: { canonical: "/residences" },
  openGraph: { url: "/residences", images: [media.exteriorDay.src] },
};

const signature = [
  { label: "Private Terrace Garden", title: <>Your own space beneath the <em>sky.</em></>, body: "An open-air room at the top of the house: a party terrace, planting and a shaded cabana for long evenings with family and friends.", m: media.terraceDusk, pos: "40% 50%" },
  { label: "Private Lift", title: <>Designed for every stage of <em>life.</em></>, body: "Each villa is planned with a lift shaft beside the stair, so every floor stays within easy reach for grandparents, young children and everyone in between.", m: media.exteriorNight2, pos: "50% 50%" },
  { label: "Living & Dining Spaces", title: <>Room to bring everyone <em>together.</em></>, body: "A generous living room and an open dining and kitchen space on the ground floor, opening to a garden on either side of the plan.", m: media.dining, pos: "50% 50%" },
  { label: "Bedrooms", title: <>A personal retreat at the end of the <em>day.</em></>, body: "Four bedrooms across the upper floors, each with an attached bath and dressing area, and balconies that look out over the avenue.", m: media.bedroom3, pos: "50% 50%" },
];

export default function ResidencesPage() {
  return (
    <>
      <PageHero
        label="The Residences"
        title={<>A home that is truly <em>yours.</em></>}
        subtitle="Four-bedroom private villa residences designed around space, comfort and the freedom of everyday living."
        media={media.exteriorDay}
        position="55% 60%"
        crumb="Residences"
        path="/residences"
      />

      {/* Introduction */}
      <section className="py-[var(--section-y)]">
        <div className="shell grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-6">
            <Reveal>
              <SectionLabel className="mb-7 text-olive">Introduction</SectionLabel>
            </Reveal>
            <Reveal as="h2" className="h-section" delay={80}>
              More space. More <em>possibilities.</em>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-5 md:col-start-8 md:self-end">
            <Reveal as="p" className="lede" delay={140}>
              From shared family moments to personal retreats, the residences at Bhuvana Boulevard bring together generous spaces, contemporary design and everyday convenience.
            </Reveal>
            <Reveal as="p" className="mt-6 text-[0.875rem] text-ink-soft" delay={180}>
              {project.villaCount} villas in two phases · five configurations · {project.sizeRangeShort} (SBA)
            </Reveal>
          </div>
        </div>
      </section>

      {/* Villa selector + floor plans */}
      <section id="floor-plans" aria-labelledby="fp-title" className="border-t border-line bg-ivory pt-16 pb-[var(--section-y)]">
        <div className="shell">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel className="mb-5 text-olive">Configurations &amp; Floor Plans</SectionLabel>
              <h2 id="fp-title" className="h-sub">
                Choose a residence to explore its plans.
              </h2>
            </div>
          </div>
          <VillaExplorer />
        </div>
      </section>

      {/* Signature features */}
      <section aria-label="Signature residence features" className="bg-paper py-[var(--section-y)]">
        <div className="shell space-y-28 md:space-y-40">
          {signature.map((s, i) => (
            <article key={s.label} className="grid-12 items-center gap-y-10">
              <div className={`col-span-4 ${i % 2 ? "md:order-2 md:col-span-6 md:col-start-7" : "md:col-span-7"}`}>
                <ArchImage media={s.m} aspect={i === 1 ? "aspect-[4/5]" : "aspect-[16/11]"} rounded={i === 1 ? "arch" : ""} sizes="(min-width: 768px) 55vw, 100vw" position={s.pos} />
              </div>
              <div className={`col-span-4 ${i % 2 ? "md:order-1 md:col-span-4 md:col-start-2" : "md:col-span-4 md:col-start-9"}`}>
                <Reveal className="mb-6 flex items-baseline gap-5">
                  <span className="font-serif text-[2.5rem] leading-none text-brass italic">0{i + 1}</span>
                  <span className="label text-olive">{s.label}</span>
                </Reveal>
                <Reveal as="h3" className="h-sub" delay={80}>
                  {s.title}
                </Reveal>
                <Reveal as="p" className="lede mt-5" delay={140}>
                  {s.body}
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Specifications */}
      <section id="specifications" aria-labelledby="spec-title" className="py-[var(--section-y)]">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-4">
            <Reveal>
              <SectionLabel className="mb-7 text-olive">Specifications</SectionLabel>
            </Reveal>
            <Reveal as="h2" id="spec-title" className="h-section" delay={80}>
              The details behind your <em>home.</em>
            </Reveal>
            <Reveal as="p" className="mt-8 text-[0.8125rem] leading-relaxed text-ink-soft" delay={140}>
              As listed in the project brochure. Brands are indicative and “or equivalent” applies. Final specifications will be as per the agreement for sale.
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <Accordion
              defaultOpen={0}
              items={specifications.map((s) => ({
                title: s.title,
                body: (
                  <ul className="space-y-2.5 text-ink-soft">
                    {s.items.map((it) => (
                      <li key={it} className="flex gap-4">
                        <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-brass" />
                        {it}
                      </li>
                    ))}
                  </ul>
                ),
              }))}
            />
          </div>
        </div>
      </section>

      <Invitation
        id="enquire"
        label="Availability"
        title={<>Find the right residence for <em>you.</em></>}
        body="Tell us which configuration interests you and our team will share current availability, pricing and inclusions."
        formTitle="Enquire About Villa Availability"
        enquiryType="availability"
        submitLabel="Enquire About Villa Availability"
      />
    </>
  );
}
