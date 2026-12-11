import Image from "next/image";
import Link from "next/link";
import { media } from "@/content/media";
import { coverSizes, fullBleedSizes } from "@/lib/image-sizes";
import { contact, pricing, project, rera } from "@/content/site";
import { faqs, lifestyleReel, masterPlanLegend } from "@/content/places";
import { Arrow, ArchImage, ButtonLink, EmblemLines, Reveal, SectionLabel, TextLink } from "@/components/ui/primitives";
import { HeroMotion } from "@/components/home/HeroMotion";
import { Reel } from "@/components/home/Reel";
import { Accordion } from "@/components/ui/Accordion";
import { SiteVisitButton } from "@/components/forms/SiteVisit";
import { Invitation } from "@/components/home/Invitation";
import { LocationExplorer } from "@/components/location/LocationExplorer";
import { LightboxGroup } from "@/components/gallery/Lightbox";
import { ZoomViewer } from "@/components/viewers/ZoomViewer";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { pageMeta } from "@/lib/og";

export const metadata = {
  title: "Luxury 4 BHK Villas in Varthur, Bengaluru | Bhuvana Boulevard",
  ...pageMeta("/", media.exteriorNight),
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Hero />
      <Highlights />
      <Introduction />
      <Signatures />
      <Residences />
      <Lifestyle />
      <Philosophy />
      <MasterPlan />
      <GalleryPreview />
      <Location />
      <Developer />
      <Faq />
      <Invitation />
    </>
  );
}

/* 01 — Hero */
function Hero() {
  return (
    <section id="hero" data-hero aria-labelledby="hero-title" className="on-dark relative flex h-[100svh] min-h-[36rem] items-end overflow-hidden bg-forest-deep text-ivory">
      <HeroMotion />
      <div className="absolute inset-0">
        <div data-hero-img className="absolute inset-0 will-change-transform">
          <Image src={media.exteriorNight.src} alt={media.exteriorNight.alt} fill priority sizes={fullBleedSizes} className="object-cover object-[30%_50%] md:object-center" />
        </div>
        {/* Gradient kept to the edges so the photograph stays luminous */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,41,34,.45)_0%,rgba(28,41,34,0)_28%,rgba(28,41,34,0)_45%,rgba(28,41,34,.78)_100%)]" />
      </div>
      <div className="shell relative pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-24">
        <div className="grid-12 items-end gap-y-10">
          <div className="col-span-4 md:col-span-8">
            <p className="hero-fade label mb-7 text-ivory/85">Private Villa Residences · East Bengaluru</p>
            <h1 id="hero-title" className="h-hero">
              <span className="hero-line block overflow-hidden pb-[0.08em]">
                <span>A world</span>
              </span>
              <span className="hero-line block overflow-hidden pb-[0.08em]">
                <span>
                  of your <em>own.</em>
                </span>
              </span>
            </h1>
          </div>
          <div className="col-span-4 md:col-span-4 md:pb-3">
            <p className="hero-fade max-w-sm text-[0.9375rem] leading-relaxed text-ivory/85">
              Exclusive four-bedroom villas with private lifts and terrace gardens, off Varthur Road, Bengaluru.
            </p>
            <div className="hero-fade mt-8 flex flex-col gap-3 xs:flex-row md:flex-col lg:flex-row">
              <ButtonLink href="/residences" variant="light">
                Explore the Residences
              </ButtonLink>
              <SiteVisitButton className="btn btn-outline btn-outline-light" />
            </div>
          </div>
        </div>
      </div>
      <div className="hero-fade absolute right-[var(--gutter)] bottom-8 hidden items-center gap-4 md:flex" aria-hidden>
        <span className="label text-ivory/70 [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative block h-14 w-px overflow-hidden bg-ivory/25">
          <span className="absolute inset-0 animate-[scrollCue_2.4s_cubic-bezier(.65,0,.35,1)_infinite] bg-ivory" />
        </span>
      </div>
      <span className="hero-fade absolute bottom-3 left-[var(--gutter)] text-[0.625rem] tracking-[0.08em] text-ivory/60">Artist’s impression</span>
    </section>
  );
}

/* 02 — Highlights */
function Highlights() {
  const items = [
    { k: project.configuration, v: "Private villa residences" },
    { k: project.landArea, v: "Residential development" },
    { k: project.sizeRange, v: "Villa sizes" },
    ...(pricing.show ? [{ k: pricing.startingPrice, v: pricing.label }] : []),
  ];
  return (
    <section id="overview" aria-label="Project highlights" className="border-b border-line bg-ivory">
      <div className="shell">
        <dl className="grid grid-cols-2 md:grid-cols-4">
          {items.map((it, i) => (
            <Reveal
              key={it.k}
              delay={i * 90}
              className={`flex flex-col-reverse gap-2 py-9 md:py-12 ${i % 2 === 1 ? "border-l border-line pl-5 sm:pl-8" : "pr-5"} ${i > 1 ? "border-t border-line md:border-t-0" : ""} md:border-l md:px-8 md:first:border-l-0 md:first:pl-0`}
            >
              <dt className="text-[0.75rem] tracking-[0.04em] text-ink-soft">{it.v}</dt>
              <dd className="font-serif text-[clamp(1.45rem,1.1rem+1.4vw,2.6rem)] leading-[1.05] text-balance lg:whitespace-nowrap">{it.k}</dd>
            </Reveal>
          ))}
        </dl>
        {pricing.show && <p className="pb-6 text-[0.6875rem] text-ink-soft md:-mt-4">{pricing.disclaimer}</p>}
      </div>
    </section>
  );
}

/* 03 — Brand introduction */
function Introduction() {
  return (
    <section aria-labelledby="intro-title" className="grain relative py-[var(--section-y)]">
      <div className="shell grid-12 gap-y-14">
        <div className="relative col-span-4 md:col-span-6 lg:col-span-5">
          <ArchImage media={media.exteriorRow} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw" position="52% 50%" />
          <div className="absolute -right-4 -bottom-16 w-[46%] border-[10px] border-ivory sm:-right-10 md:-right-16 lg:-right-24">
            <ArchImage media={media.terraceDusk} aspect="aspect-square" sizes="20vw" tag={false} position="40% 50%" />
          </div>
        </div>
        <div className="col-span-4 pt-12 md:col-span-6 md:col-start-7 md:pt-24 lg:col-span-5 lg:col-start-8">
          <Reveal>
            <SectionLabel className="mb-8 text-olive">The Bhuvana Experience</SectionLabel>
          </Reveal>
          <Reveal as="h2" id="intro-title" className="h-section" delay={80}>
            Life, with more <em>room</em> to live.
          </Reveal>
          <Reveal delay={160} className="lede mt-9 space-y-5">
            <p>
              Bhuvana Boulevard is a boutique collection of four-bedroom villa residences in East Bengaluru, thoughtfully conceived for those who value space, privacy and a more personal way of
              living.
            </p>
            <p>Here, the comforts of contemporary living meet the freedom of a home of your own.</p>
          </Reveal>
          <Reveal delay={240} className="mt-10">
            <TextLink href="/residences">Discover the Residences</TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 04 — Signature experiences */
function Signatures() {
  return (
    <section aria-labelledby="sig-title" className="pb-[var(--section-y)]">
      <div className="shell">
        <div className="grid-12 mb-20 md:mb-28">
          <div className="col-span-4 md:col-span-8 md:col-start-3 md:text-center">
            <Reveal>
              <SectionLabel className="mb-7 text-olive md:justify-center">The Details That Make the Difference</SectionLabel>
            </Reveal>
            <Reveal as="h2" id="sig-title" className="h-section" delay={80}>
              Luxury in the <em>everyday.</em>
            </Reveal>
          </div>
        </div>

        {/* 01 Terrace — wide image left, text dropped right */}
        <article className="grid-12 items-end gap-y-10">
          <div className="col-span-4 md:col-span-8">
            <ArchImage media={media.terraceDay} aspect="aspect-[16/10]" sizes="(min-width: 768px) 66vw, 100vw" hover />
          </div>
          <Feature n="01" label="Private Terrace Gardens" title={<>A little closer to the <em>sky.</em></>} className="col-span-4 md:col-span-4 md:pl-6 lg:pl-10">
            Morning coffee, quiet evenings or time spent with loved ones. A personal outdoor retreat, right above your home.
          </Feature>
        </article>

        {/* 02 Lifts — tall arch, text left */}
        <article className="grid-12 mt-28 items-center gap-y-10 md:mt-40">
          <Feature n="02" label="Private Lifts" title={<>Comfort on every <em>level.</em></>} className="order-2 col-span-4 md:order-1 md:col-span-4 md:col-start-2">
            An individual lift makes moving between floors easier and more convenient, bringing comfort to different stages of life.
          </Feature>
          <div className="order-1 col-span-4 md:order-2 md:col-span-5 md:col-start-7">
            <ArchImage media={media.exteriorDay} aspect="aspect-[3/4]" rounded="arch" sizes="(min-width: 768px) 42vw, 100vw" position="62% 50%" />
          </div>
        </article>

        {/* 03 Space — full-bleed within shell, caption overlap */}
        <article className="mt-28 md:mt-40">
          <div className="relative">
            <ArchImage media={media.living} aspect="aspect-[4/5] sm:aspect-[21/10]" sizes="100vw" position="60% 50%" />
          </div>
          <div className="grid-12 -mt-16 sm:-mt-24">
            <Feature n="03" label="Spacious Residences" title={<>Room for what <em>matters.</em></>} className="relative col-span-4 bg-ivory p-7 pb-0 sm:p-10 sm:pb-0 md:col-span-6 md:col-start-6 lg:col-span-5 lg:col-start-7">
              Generous four-bedroom residences give every member of the family space to live, grow and make memories.
            </Feature>
          </div>
        </article>

        {/* 04 Community — square image right, text left */}
        <article className="grid-12 mt-28 items-start gap-y-10 md:mt-40">
          <div className="col-span-4 md:col-span-5">
            <ArchImage media={media.aerial} aspect="aspect-square" sizes="(min-width: 768px) 42vw, 100vw" position="45% 50%" />
          </div>
          <Feature n="04" label="Boutique Community" title={<>A quieter sense of <em>belonging.</em></>} className="col-span-4 md:col-span-5 md:col-start-8 md:pt-28">
            The independence of villa living, complemented by welcoming community spaces and landscaped surroundings.
          </Feature>
        </article>
      </div>
    </section>
  );
}

function Feature({ n, label, title, children, className = "" }: { n: string; label: string; title: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <Reveal className="mb-6 flex items-baseline gap-5">
        <span className="font-serif text-[2.75rem] leading-none text-brass italic">{n}</span>
        <span className="label text-olive">{label}</span>
      </Reveal>
      <Reveal as="h3" className="h-sub" delay={80}>
        {title}
      </Reveal>
      <Reveal as="p" className="lede mt-5 max-w-md" delay={160}>
        {children}
      </Reveal>
    </div>
  );
}

/* 05 — Residences */
function Residences() {
  return (
    <section id="floorplan" aria-labelledby="res-title" className="on-dark bg-forest text-ivory">
      <div className="relative h-[70svh] min-h-[26rem] overflow-hidden md:h-[72svh]">
        <div data-parallax className="absolute -inset-y-[8%] inset-x-0">
          <Image src={media.exteriorCourt.src} alt={media.exteriorCourt.alt} fill sizes={fullBleedSizes} className="object-cover object-[65%_50%]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-forest" />
        <span className="absolute top-5 right-[var(--gutter)] text-[0.625rem] tracking-[0.08em] text-ivory/70">Artist’s impression</span>
      </div>
      <div className="shell relative -mt-28 pb-[var(--section-y)] md:-mt-40">
        <div className="grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-6">
            <Reveal>
              <SectionLabel className="mb-7 text-sand">The Residences</SectionLabel>
            </Reveal>
            <Reveal as="h2" id="res-title" className="h-section" delay={80}>
              Space for every <em>chapter</em> of life.
            </Reveal>
            <Reveal as="p" className="lede mt-8 max-w-lg" delay={160}>
              A home should grow with you. From everyday routines to life’s most memorable occasions, our four-bedroom villa residences offer the space and flexibility to make every moment your
              own.
            </Reveal>
            <Reveal delay={220} className="mt-10">
              <ButtonLink href="/residences#floor-plans" variant="light">
                Explore Residences &amp; Floor Plans <Arrow />
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal className="col-span-4 md:col-span-5 md:col-start-8 md:self-end" delay={200}>
            <dl className="divide-y divide-ivory/15 border-y border-ivory/15">
              {[
                ["Configuration", "Four-bedroom villa residences"],
                ["Advertised sizes", `${project.sizeRangeShort} (SBA)`],
                ["Lifts", "Individual private lifts"],
                ["Outdoors", "Private terrace gardens"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 py-5 text-[0.9375rem]">
                  <dt className="text-ivory/60">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 06 — Lifestyle */
function Lifestyle() {
  return (
    <section id="amenities" aria-labelledby="life-title" className="overflow-hidden py-[var(--section-y)]">
      <div className="shell grid-12 mb-14 gap-y-8 md:mb-20">
        <div className="col-span-4 md:col-span-6">
          <Reveal>
            <SectionLabel className="mb-7 text-olive">Beyond Your Front Door</SectionLabel>
          </Reveal>
          <Reveal as="h2" id="life-title" className="h-section" delay={80}>
            More ways to spend your <em>days.</em>
          </Reveal>
        </div>
        <div className="col-span-4 md:col-span-5 md:col-start-8 md:self-end">
          <Reveal as="p" className="lede" delay={140}>
            Whether it is an early morning swim, an evening game of badminton or a quiet moment amidst greenery, Bhuvana Boulevard brings together spaces for recreation, relaxation and meaningful
            connections.
          </Reveal>
          <Reveal delay={200} className="mt-8">
            <TextLink href="/lifestyle">Explore the Lifestyle</TextLink>
          </Reveal>
        </div>
      </div>
      <Reel items={lifestyleReel} label="Amenities at Bhuvana Boulevard" />
    </section>
  );
}

/* 07 — Philosophy */
function Philosophy() {
  return (
    <section aria-labelledby="phil-title" className="on-dark relative overflow-hidden bg-forest-deep py-[clamp(8rem,18vw,15rem)] text-ivory">
      <EmblemLines className="pointer-events-none absolute top-1/2 left-1/2 h-[135%] w-auto -translate-x-1/2 -translate-y-1/2 text-ivory/[0.06]" strokeWidth={0.8} />
      <div className="shell relative text-center">
        <Reveal>
          <SectionLabel className="mb-12 justify-center text-sand">Our Philosophy</SectionLabel>
        </Reveal>
        <h2 id="phil-title" className="display mx-auto max-w-5xl text-[clamp(2.6rem,1.4rem+5vw,6.5rem)]">
          <Reveal as="span" className="block">
            True luxury is not about having more.
          </Reveal>
          <Reveal as="span" className="mt-4 block italic text-sand" delay={250}>
            It’s about living more.
          </Reveal>
        </h2>
      </div>
    </section>
  );
}

/* 08 — Master plan */
function MasterPlan() {
  return (
    <section id="masterplan" aria-labelledby="mp-title" className="bg-paper py-[var(--section-y)]">
      <div className="shell grid-12 gap-y-14">
        <div className="col-span-4 md:col-span-12 lg:col-span-4">
          <Reveal>
            <SectionLabel className="mb-7 text-olive">Thoughtfully Planned</SectionLabel>
          </Reveal>
          <Reveal as="h2" id="mp-title" className="h-section" delay={80}>
            A place for <em>everything.</em>
          </Reveal>
          <Reveal as="p" className="lede mt-8" delay={140}>
            Spread across three acres, Bhuvana Boulevard brings together private residences, landscaped avenues and shared community spaces in a considered residential layout.
          </Reveal>
          <Reveal delay={180}>
            <ol className="mt-10 grid grid-cols-2 gap-x-6 gap-y-2 text-[0.8125rem] text-ink-soft">
              {masterPlanLegend.slice(0, 9).map((l) => (
                <li key={l.n} className="flex gap-3">
                  <span className="w-5 shrink-0 text-brass tabular-nums">{l.n}</span>
                  {l.label}
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={220} className="mt-10">
            <TextLink href="/master-plan">Explore the Master Plan</TextLink>
          </Reveal>
        </div>
        <Reveal className="col-span-4 md:col-span-12 lg:col-span-8" delay={120}>
          <ZoomViewer src="/plans/master-plan.jpg" width={4320} height={2430} alt="Approved master plan of Bhuvana Boulevard showing 55 villa plots, internal driveways, clubhouse, pool and landscaped parks" label="Master plan" />
          <p className="mt-2 text-[0.6875rem] text-ink-soft">Master plan as supplied by the developer. Indicative, not to scale.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* 09 — Gallery */
function GalleryPreview() {
  const items = [media.exteriorDay, media.living, media.kitchen, media.bedroom5, media.terraceDusk, media.partyLawn];
  const names = ["Villa exterior", "Living room", "Kitchen", "Bedroom", "Terrace garden", "Community spaces"];
  const layout = [
    "col-span-4 md:col-span-7 aspect-[16/11]",
    "col-span-2 md:col-span-5 aspect-[4/5] md:aspect-auto",
    "col-span-2 md:col-span-4 aspect-[4/5] md:aspect-[4/5]",
    "col-span-4 md:col-span-4 aspect-[4/3] md:aspect-[4/5] md:mt-20",
    "col-span-2 md:col-span-4 aspect-square md:aspect-[4/5]",
    "col-span-2 md:col-span-12 aspect-square md:aspect-[24/9]",
  ];
  // Tile widths from `layout` (4-col mobile grid, 12-col from md).
  const tileSizes = [
    "(min-width: 768px) 58vw, 100vw",
    "(min-width: 768px) 42vw, 50vw",
    "(min-width: 768px) 33vw, 50vw",
    "(min-width: 768px) 33vw, 100vw",
    "(min-width: 768px) 33vw, 50vw",
    "(min-width: 768px) 100vw, 50vw",
  ];
  return (
    <section id="gallery" aria-labelledby="gal-title" className="py-[var(--section-y)]">
      <div className="shell">
        <div className="grid-12 mb-14 gap-y-8 md:mb-20">
          <div className="col-span-4 md:col-span-6">
            <Reveal>
              <SectionLabel className="mb-7 text-olive">A Closer Look</SectionLabel>
            </Reveal>
            <Reveal as="h2" id="gal-title" className="h-section" delay={80}>
              Picture your life <em>here.</em>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-4 md:col-start-9 md:self-end">
            <Reveal as="p" className="lede" delay={140}>
              Explore the architecture, interiors and outdoor spaces that shape the Bhuvana Boulevard experience.
            </Reveal>
          </div>
        </div>
        <LightboxGroup items={items} className="grid-12 gap-y-4 md:gap-y-8">
          {items.map((m, i) => (
            <figure key={m.src} className={`${layout[i]} group relative`}>
              <button type="button" data-lightbox-index={i} className="img-hover absolute inset-0 block w-full overflow-hidden text-left" aria-label={`View ${names[i]} full screen`}>
                <ArchImage media={m} sizes={coverSizes(tileSizes[i], m, layout[i])} tag={false} />
              </button>
              <figcaption className="pointer-events-none absolute bottom-0 left-0 bg-ivory px-3 pt-2 pb-1 text-[0.75rem] font-medium tracking-[0.04em]">{names[i]}</figcaption>
            </figure>
          ))}
        </LightboxGroup>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.75rem] text-ink-soft">All images are artist’s impressions.</p>
          <TextLink href="/gallery">View Full Gallery</TextLink>
        </div>
      </div>
    </section>
  );
}

/* 10 — Location */
function Location() {
  return (
    <section id="location" aria-labelledby="loc-title" className="border-t border-line bg-paper py-[var(--section-y)]">
      <div className="shell">
        <div className="grid-12 mb-14 gap-y-8 md:mb-20">
          <div className="col-span-4 md:col-span-7">
            <Reveal>
              <SectionLabel className="mb-7 text-olive">Your Address in East Bengaluru</SectionLabel>
            </Reveal>
            <Reveal as="h2" id="loc-title" className="h-section" delay={80}>
              Connected to the city.
              <br />
              <em>At home in your own space.</em>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-4 md:col-start-9 md:self-end">
            <Reveal as="p" className="lede" delay={140}>
              Located off Varthur Road, opposite Campan Valley, Bhuvana Boulevard places you within reach of East Bengaluru’s technology corridors, educational institutions, healthcare facilities
              and lifestyle destinations.
            </Reveal>
          </div>
        </div>
        <LocationExplorer categories={["Technology and Business", "Education", "Healthcare", "Shopping and Lifestyle"]} compact />
        <div className="mt-12 flex flex-wrap gap-4">
          <ButtonLink href="/location" variant="primary">
            Explore the Neighbourhood <Arrow />
          </ButtonLink>
          <TrackedLink event="directions_click" params={{ location: "home_location" }} href={contact.directionsUrl} target="_blank" rel="noopener" className="btn btn-outline">
            Get Directions
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}

/* 11 — Developer */
function Developer() {
  return (
    <section id="about" aria-labelledby="dev-title" className="py-[var(--section-y)]">
      <div className="shell grid-12 items-center gap-y-14">
        <div className="col-span-4 md:col-span-5">
          <ArchImage media={media.entrance} aspect="aspect-[4/5]" sizes="(min-width: 768px) 40vw, 100vw" position="35% 50%" rounded="arch" />
        </div>
        <div className="col-span-4 md:col-span-6 md:col-start-7">
          <Reveal>
            <SectionLabel className="mb-7 text-olive">The People Behind Bhuvana Boulevard</SectionLabel>
          </Reveal>
          <Reveal as="h2" id="dev-title" className="h-section" delay={80}>
            Built with a <em>vision.</em>
          </Reveal>
          <Reveal className="lede mt-8 space-y-5" delay={140}>
            <p>VSPR Developers brings together architectural design, residential development and thoughtfully planned living spaces.</p>
            <p>Bhuvana Boulevard reflects this approach through a residential experience centred on space, comfort and contemporary villa living.</p>
          </Reveal>
          <Reveal delay={200} className="mt-10">
            <TextLink href="/our-story">Discover Our Story</TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 12 — FAQ */
function Faq() {
  const items = faqs.map((f, i) => ({
    title: f.q,
    body: (
      <div className="max-w-2xl text-ink-soft">
        <p>{f.a}</p>
        {i === 6 && (
          <ul className="mt-4 space-y-1 text-[0.875rem] font-medium text-ink">
            {rera.numbers.map((n) => (
              <li key={n}>{n}</li>
            ))}
            <li className="pt-1 font-normal text-ink-soft">
              Verify on the{" "}
              <a href={rera.website} target="_blank" rel="noopener" className="underline underline-offset-4">
                Karnataka RERA website
              </a>
              .
            </li>
          </ul>
        )}
      </div>
    ),
  }));
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line py-[var(--section-y)]">
      <div className="shell grid-12 gap-y-12">
        <div className="col-span-4 md:col-span-4">
          <Reveal>
            <SectionLabel className="mb-7 text-olive">Questions</SectionLabel>
          </Reveal>
          <Reveal as="h2" id="faq-title" className="h-section" delay={80}>
            Good to <em>know.</em>
          </Reveal>
          <Reveal as="p" className="mt-8 text-ink-soft" delay={140}>
            Something else on your mind?{" "}
            <Link href="/contact" className="text-ink underline underline-offset-4">
              Speak with our team
            </Link>
            .
          </Reveal>
        </div>
        <div className="col-span-4 md:col-span-7 md:col-start-6">
          <Accordion items={items} />
        </div>
      </div>
    </section>
  );
}

