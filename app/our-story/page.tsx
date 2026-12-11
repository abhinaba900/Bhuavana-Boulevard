import type { Metadata } from "next";
import { media } from "@/content/media";
import { PageHero } from "@/components/ui/PageHero";
import { ArchImage, EmblemLines, Reveal, SectionLabel, TextLink } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "About VSPR Developers | Bhuvana Boulevard",
  description: "VSPR Developers, the team behind Bhuvana Boulevard: a villa community off Varthur Road, Bengaluru, where personal space and shared experiences coexist.",
  alternates: { canonical: "/our-story" },
  openGraph: { url: "/our-story", images: [media.entrance.src] },
};

const values = [
  { t: "Thoughtful planning", d: "A site laid out around a central avenue, with shared spaces gathered where they are easiest to reach." },
  { t: "Attention to detail", d: "From the arrival gateway to the terrace pergola, each element is considered for how it will be lived with." },
  { t: "Functional design", d: "Plans that keep everyday routines simple: a lift beside the stair, parking at the door, dressing rooms beside the bedrooms." },
  { t: "Meaningful residential experiences", d: "Homes that make room for family life, and a community that makes room for neighbours." },
];

export default function StoryPage() {
  return (
    <>
      <PageHero
        label="Our Story"
        title={<>A vision for better <em>living.</em></>}
        subtitle="Thoughtful development. Meaningful spaces. Homes designed around people."
        media={media.exteriorNight2}
        crumb="Our Story"
        path="/our-story"
        short
      />

      <section aria-labelledby="vspr-title" className="py-[var(--section-y)]">
        <div className="shell grid-12 items-center gap-y-14">
          <div className="col-span-4 md:col-span-6">
            <Reveal>
              <SectionLabel className="mb-7 text-olive">About VSPR Developers</SectionLabel>
            </Reveal>
            <Reveal as="h2" id="vspr-title" className="h-section" delay={80}>
              Where personal space and shared experiences <em>coexist.</em>
            </Reveal>
            <Reveal className="lede mt-9 space-y-5" delay={140}>
              <p>VSPR Developers brings together architecture, residential development and contemporary living.</p>
              <p>Bhuvana Boulevard represents an expression of this approach — a villa community where personal space and shared experiences coexist.</p>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-5 md:col-start-8">
            <ArchImage media={media.entrance} aspect="aspect-[4/5]" rounded="arch" sizes="(min-width: 768px) 40vw, 100vw" position="35% 50%" />
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="on-dark relative overflow-hidden bg-forest-deep py-[var(--section-y)] text-ivory">
        <EmblemLines className="pointer-events-none absolute -right-20 top-10 h-[40rem] w-auto text-ivory/[0.05]" />
        <div className="shell relative">
          <div className="grid-12 mb-16 gap-y-8 md:mb-24">
            <div className="col-span-4 md:col-span-6">
              <SectionLabel className="mb-7 text-sand">Our Approach</SectionLabel>
              <Reveal as="h2" id="approach-title" className="h-section">
                Thoughtful by <em>design.</em>
              </Reveal>
            </div>
          </div>
          <ol className="grid gap-x-10 gap-y-14 border-t border-ivory/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.t} delay={i * 90}>
                <span className="font-serif text-[2.5rem] leading-none text-sand italic">0{i + 1}</span>
                <h3 className="mt-6 font-serif text-[1.625rem] leading-tight">{v.t}</h3>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ivory/70">{v.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="portfolio-title" className="py-[var(--section-y)]">
        <div className="shell grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-5">
            <SectionLabel className="mb-7 text-olive">Portfolio</SectionLabel>
            <h2 id="portfolio-title" className="h-sub">
              Completed developments
            </h2>
          </div>
          <div className="col-span-4 md:col-span-6 md:col-start-7">
            <p className="lede">
              Details and photographs of VSPR Developers’ completed projects will be published here once verified. To learn more about the team in the meantime, please speak with us directly.
            </p>
            <div className="mt-8">
              <TextLink href="/contact">Speak With Our Team</TextLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
