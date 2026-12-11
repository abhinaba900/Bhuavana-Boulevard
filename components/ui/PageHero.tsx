import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { kindLabel, type Media } from "@/content/media";
import { fullBleedSizes } from "@/lib/image-sizes";
import { site } from "@/content/site";
import { HeroMotion } from "@/components/home/HeroMotion";

/** Inner-page hero: full-bleed image, breadcrumb, line-revealed title. */
export function PageHero({
  label,
  title,
  subtitle,
  media,
  position = "50% 50%",
  crumb,
  path,
  short = false,
}: {
  label: string;
  title: ReactNode;
  subtitle: string;
  media: Media;
  position?: string;
  crumb: string;
  path: string;
  short?: boolean;
}) {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: crumb, item: `${site.url}${path}` },
    ],
  };
  return (
    <section data-hero aria-labelledby="page-title" className={`on-dark relative flex ${short ? "h-[78svh]" : "h-[92svh]"} min-h-[32rem] items-end overflow-hidden bg-forest-deep text-ivory`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <HeroMotion />
      <div className="absolute inset-0">
        <div data-hero-img className="absolute inset-0">
          <Image src={media.src} alt={media.alt} fill priority sizes={fullBleedSizes} className="object-cover" style={{ objectPosition: position }} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,41,34,.5)_0%,rgba(28,41,34,0)_30%,rgba(28,41,34,.05)_50%,rgba(28,41,34,.8)_100%)]" />
      </div>
      <div className="shell relative pb-16 md:pb-20">
        <nav aria-label="Breadcrumb" className="hero-fade mb-8">
          <ol className="flex items-center gap-3 text-[0.75rem] tracking-[0.06em] text-ivory/75">
            <li>
              <Link href="/" className="hover:text-ivory">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ivory">
              {crumb}
            </li>
          </ol>
        </nav>
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-4 md:col-span-8">
            <p className="hero-fade label mb-6 text-sand">{label}</p>
            <h1 id="page-title" className="h-hero !text-[clamp(3rem,1.6rem+5.6vw,6.5rem)]">
              <span className="hero-line block overflow-hidden pb-[0.1em]">
                <span>{title}</span>
              </span>
            </h1>
          </div>
          <p className="hero-fade col-span-4 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/85 md:col-span-4 md:pb-3">{subtitle}</p>
        </div>
      </div>
      <span className="hero-fade absolute right-[var(--gutter)] bottom-4 text-[0.625rem] tracking-[0.08em] text-ivory/60">{kindLabel[media.kind]}</span>
    </section>
  );
}

/** Simple ivory header for legal pages. */
export function PlainHero({ label, title, updated }: { label: string; title: string; updated?: string }) {
  return (
    <section className="border-b border-line pt-40 pb-16 md:pt-48 md:pb-20">
      <div className="shell">
        <p className="label mb-6 text-olive">{label}</p>
        <h1 className="h-section">{title}</h1>
        {updated && <p className="mt-6 text-sm text-ink-soft">{updated}</p>}
      </div>
    </section>
  );
}
