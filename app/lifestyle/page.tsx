import type { Metadata } from "next";
import { media } from "@/content/media";
import { amenityGroups } from "@/content/places";
import { PageHero } from "@/components/ui/PageHero";
import { ArchImage, EmblemLines, italicLast, Reveal, SectionLabel } from "@/components/ui/primitives";
import { SiteVisitButton } from "@/components/forms/SiteVisit";

export const metadata: Metadata = {
  title: "Villa Community Amenities | Bhuvana Boulevard",
  description: "A multi-level clubhouse, swimming pool, courts, skating rink, amphitheatre, gardens and a business centre at Bhuvana Boulevard, off Varthur Road, Bengaluru.",
  alternates: { canonical: "/lifestyle" },
  openGraph: { url: "/lifestyle", images: [media.waterBody.src] },
};

export default function LifestylePage() {
  return (
    <>
      <PageHero
        label="The Lifestyle"
        title={<>Life beyond the <em>walls.</em></>}
        subtitle="Spaces to unwind, reconnect, stay active and enjoy the everyday moments that make life meaningful."
        media={media.waterBody}
        crumb="Lifestyle"
        path="/lifestyle"
      />

      <nav aria-label="Amenity categories" className="sticky top-[4.5rem] z-30 border-b border-line bg-ivory">
        <ul className="shell no-scrollbar flex gap-8 overflow-x-auto py-4 text-[0.8125rem] font-medium whitespace-nowrap">
          {amenityGroups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="text-ink-soft transition-colors hover:text-ink">
                {g.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {amenityGroups.map((g, i) => (
        <AmenitySection key={g.id} g={g} i={i} />
      ))}

      <section aria-labelledby="life-close" className="on-dark relative overflow-hidden bg-forest-deep py-[clamp(7rem,15vw,12rem)] text-center text-ivory">
        <EmblemLines className="pointer-events-none absolute top-1/2 left-1/2 h-[130%] w-auto -translate-x-1/2 -translate-y-1/2 text-ivory/[0.06]" strokeWidth={0.8} />
        <div className="shell relative">
          <Reveal as="h2" id="life-close" className="display mx-auto max-w-4xl text-[clamp(2.4rem,1.4rem+4vw,5rem)]">
            A community to belong to. <em className="text-sand">A home to call your own.</em>
          </Reveal>
          <Reveal delay={180} className="mt-12">
            <SiteVisitButton className="btn btn-light" />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function AmenitySection({ g, i }: { g: (typeof amenityGroups)[number]; i: number }) {
  const list = (
    <ul className="mt-[clamp(1.25rem,3svh,2rem)] border-t border-line">
      {g.amenities.map((a) => (
        <li key={a} className="border-b border-line py-[clamp(0.5rem,1.4svh,0.875rem)] font-serif text-[1.375rem]">
          {a}
        </li>
      ))}
    </ul>
  );
  const head = (
    <>
      <Reveal className="mb-6 flex items-baseline gap-5">
        <span className="font-serif text-[2.5rem] leading-none text-brass italic">0{i + 1}</span>
        <span className="label text-olive">{g.label}</span>
      </Reveal>
      <Reveal as="h2" className="h-section !text-[clamp(2.25rem,min(1.5rem+2.8vw,7svh),3.75rem)]" delay={80}>
        {italicLast(g.heading)}
      </Reveal>
      <Reveal as="p" className="lede mt-6" delay={140}>
        {g.body}
      </Reveal>
    </>
  );

  // Typographic composition when no approved image exists (e.g. business centre).
  if (g.images.length === 0) {
    return (
      <section id={g.id} aria-label={g.label} className="scroll-mt-32 border-b border-line bg-paper py-[var(--section-y)]">
        <div className="shell grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-6 md:col-start-2">{head}</div>
          <div className="col-span-4 md:col-span-4 md:col-start-9 md:self-end">
            {list}
            <p className="mt-4 text-[0.75rem] text-ink-soft">Imagery of this space will be added once approved.</p>
          </div>
        </div>
      </section>
    );
  }

  const layouts = [
    // 0: image left + text right, then the second image as a full-width band (no overlap)
    <div key="a" className="grid-12 gap-y-10 md:gap-y-[clamp(2.5rem,6svh,4rem)]">
      <div className="col-span-4 md:col-span-7 md:self-center">
        <ArchImage media={g.images[0]} aspect="aspect-[16/11]" sizes="(min-width: 768px) 58vw, 100vw" />
      </div>
      <div className="col-span-4 md:col-span-4 md:col-start-9 md:self-center">
        {head}
        {list}
      </div>
      {g.images[1] && (
        <div className="col-span-4 md:col-span-12">
          <ArchImage media={g.images[1]} aspect="aspect-[4/3] md:aspect-[21/8]" sizes="100vw" />
        </div>
      )}
    </div>,
    // 1: text left, arch right, then the second image as a full-width band
    <div key="b" className="grid-12 gap-y-10 md:gap-y-[clamp(2.5rem,6svh,4rem)]">
      <div className="col-span-4 md:col-span-5 md:self-center">
        {head}
        {list}
      </div>
      <div className="col-span-4 md:col-span-6 md:col-start-7 md:self-center">
        <ArchImage media={g.images[0]} aspect="aspect-[4/5]" rounded="arch" sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
      {g.images[1] && (
        <div className="col-span-4 md:col-span-12">
          <ArchImage media={g.images[1]} aspect="aspect-[4/3] md:aspect-[21/8]" sizes="100vw" />
        </div>
      )}
    </div>,
    // 2: full-width band, then text beside the second image (or beside the list when there is none)
    <div key="c">
      <ArchImage media={g.images[0]} aspect="aspect-[4/3] md:aspect-[21/8]" sizes="100vw" />
      <div className="grid-12 mt-[clamp(2.5rem,6svh,4rem)] gap-y-10">
        {g.images[1] ? (
          <>
            <div className="col-span-4 md:col-span-5 md:self-center">
              {head}
              {list}
            </div>
            <div className="col-span-4 md:col-span-6 md:col-start-7 md:self-center">
              <ArchImage media={g.images[1]} aspect="aspect-[4/3]" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          </>
        ) : (
          <>
            <div className="col-span-4 md:col-span-6">{head}</div>
            <div className="col-span-4 md:col-span-5 md:col-start-8 md:self-end">{list}</div>
          </>
        )}
      </div>
    </div>,
  ];

  return (
    <section id={g.id} aria-label={g.label} className={`scroll-mt-32 py-[var(--section-y)] ${i % 2 ? "bg-paper" : ""}`}>
      <div className="shell">{layouts[i % 3]}</div>
    </section>
  );
}
