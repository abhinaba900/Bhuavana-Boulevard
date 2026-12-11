"use client";

import { useState } from "react";
import { contact } from "@/content/site";
import { landmarks, type LandmarkCategory } from "@/content/places";
import { track } from "@/lib/analytics";

const embed = (q: string) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=14&output=embed`;
const route = (to: string) => `https://www.google.com/maps?saddr=${encodeURIComponent(contact.mapQuery)}&daddr=${encodeURIComponent(to)}&output=embed`;

/**
 * Category-filtered landmarks beside a Google Map. Selecting a landmark shows Google's
 * live route from the project, so no travel times are published by us.
 */
export function LocationExplorer({ categories, compact = false }: { categories?: LandmarkCategory[]; compact?: boolean }) {
  const groups = categories ? landmarks.filter((g) => categories.includes(g.category)) : landmarks;
  const [cat, setCat] = useState(groups[0].category);
  const [place, setPlace] = useState<string | null>(null);
  const active = groups.find((g) => g.category === cat)!;
  const current = place ? active.items.find((i) => i.name === place) : null;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <div role="tablist" aria-label="Landmark categories" className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-wrap lg:px-0">
          {groups.map((g) => (
            <button
              key={g.category}
              role="tab"
              type="button"
              aria-selected={cat === g.category}
              onClick={() => {
                setCat(g.category);
                setPlace(null);
              }}
              className="shrink-0 border border-line px-4 py-2.5 text-[0.8125rem] font-medium transition-colors hover:border-forest aria-selected:border-forest aria-selected:bg-forest aria-selected:text-ivory"
            >
              {g.category}
            </button>
          ))}
        </div>
        <ul role="tabpanel" aria-label={cat} className="mt-8 border-t border-line">
          {active.items.map((it) => (
            <li key={it.name} className="border-b border-line">
              <button
                type="button"
                aria-pressed={place === it.name}
                onClick={() => setPlace(place === it.name ? null : it.name)}
                className="group flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className={`font-serif ${compact ? "text-[1.5rem]" : "text-[1.75rem]"} leading-tight transition-transform duration-500 group-hover:translate-x-1 group-aria-pressed:italic`}>{it.name}</span>
                <span className="label shrink-0 text-olive">{place === it.name ? "Showing route" : "View on map"}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[0.75rem] text-ink-soft">Routes and travel times are calculated live by Google Maps and vary with traffic.</p>
      </div>
      <div className="lg:col-span-7">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand/30 sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[min(32rem,calc(100svh-18rem))]">
          <iframe
            key={current?.query ?? "project"}
            title={current ? `Route from Bhuvana Boulevard to ${current.name}` : "Map showing Bhuvana Boulevard"}
            src={current ? route(current.query) : embed(contact.mapQuery)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 [filter:grayscale(.55)_sepia(.12)_contrast(.96)]"
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm">
          <p className="text-ink-soft">{contact.addressInline}</p>
          <a href={contact.directionsUrl} target="_blank" rel="noopener" onClick={() => track("directions_click", { location: "map" })} className="link">
            Get Directions
            <svg aria-hidden viewBox="0 0 22 10" width="22" height="10" className="arrow" fill="none" stroke="currentColor" strokeWidth="1.1">
              <path d="M0 5h20M16 1l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
