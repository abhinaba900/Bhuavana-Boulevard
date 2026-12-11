"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { kindLabel, type GalleryCategory, type Media } from "@/content/media";
import { Lightbox } from "./Lightbox";

const ORDER: GalleryCategory[] = ["Exteriors", "Living Spaces", "Bedrooms", "Kitchen", "Terrace Gardens", "Amenities", "Construction Progress"];

/** Filterable masonry (CSS columns) with a full-screen lightbox. Empty categories are not shown. */
export function GalleryGrid({ items }: { items: Media[] }) {
  const cats = useMemo(() => ORDER.filter((c) => items.some((m) => m.category === c)), [items]);
  const [cat, setCat] = useState<"All" | GalleryCategory>("All");
  const [open, setOpen] = useState<number | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  const shown = cat === "All" ? items : items.filter((m) => m.category === cat);

  return (
    <>
      <div ref={bar} role="toolbar" aria-label="Filter gallery" className="no-scrollbar sticky top-[4.5rem] z-30 -mx-[var(--gutter)] mb-12 flex gap-2 overflow-x-auto border-b border-line bg-ivory px-[var(--gutter)] py-3">
        {(["All", ...cats] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => {
              setCat(c);
              // If the bar is stuck (grid scrolled under it), bring the new results' top back into view.
              const b = bar.current, list = b?.nextElementSibling?.nextElementSibling;
              if (b && list && list.getBoundingClientRect().top < b.getBoundingClientRect().bottom)
                scrollTo({ top: list.getBoundingClientRect().top + scrollY - b.getBoundingClientRect().bottom - 16, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
            }}
            className="shrink-0 border border-line px-4 py-2.5 text-[0.8125rem] font-medium transition-colors hover:border-forest aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-ivory"
          >
            {c}
            <span className="ml-2 opacity-60 tabular-nums">{c === "All" ? items.length : items.filter((m) => m.category === c).length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} images{cat === "All" ? "" : ` in ${cat}`}.
      </p>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {shown.map((m, i) => (
          <li key={m.src} className="break-inside-avoid">
            <figure>
              <button type="button" data-gi={i} onClick={() => setOpen(i)} className="img-hover group relative block w-full overflow-hidden bg-sand/30" aria-label={`Open ${m.caption} full screen`}>
                <Image
                  src={m.src}
                  alt={m.alt}
                  width={m.width}
                  height={m.height}
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                  className="h-auto w-full"
                />
                <span className="absolute right-3 bottom-3 bg-forest-deep/55 px-2 py-1 text-[0.625rem] tracking-[0.08em] text-ivory">{kindLabel[m.kind]}</span>
              </button>
              <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 text-[0.8125rem]">
                <span>{m.caption}</span>
                <span className="text-[0.6875rem] text-ink-soft">{m.category}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {open !== null && (
        <Lightbox items={shown} index={open} onIndex={setOpen} onClose={() => {
            const last = open;
            setOpen(null);
            requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-gi="${last}"]`)?.focus());
          }}
        />
      )}
    </>
  );
}
