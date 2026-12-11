"use client";

import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";
import { areaNote, formatSqft, villas } from "@/content/residences";
import { ZoomViewer } from "./ZoomViewer";
import { SiteVisitButton } from "@/components/forms/SiteVisit";
import { track } from "@/lib/analytics";

/**
 * Villa configuration selector + floor-by-floor plan viewer. Plans are never gated.
 * Desktop: details | floor thumbnails | plan sheet, sized so selector, floors and the whole plan share one screen.
 */
export function VillaExplorer() {
  const [vi, setVi] = useState(0);
  const [fi, setFi] = useState(0);
  const v = villas[vi];
  const f = v.floors[fi];

  const select = (i: number) => {
    setVi(i);
    setFi(0);
    track("villa_select", { villa: villas[i].name });
  };

  const facts: [string, string][] = [
    ["Configuration", `${v.bedrooms} BHK villa`],
    ["Facing", v.facing],
    ["Super built-up (SBA)", formatSqft(v.superBuiltUp)],
    ["Carpet (brochure)", formatSqft(v.carpet)],
    ["Plot", v.plot ?? "On request"],
    ["Levels", v.levels],
  ];

  return (
    <div>
      {/* Configuration selector */}
      <div role="tablist" aria-label="Villa configurations" className="grid grid-cols-2 border-t border-l border-line sm:grid-cols-3 lg:grid-cols-5">
        {villas.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            type="button"
            id={`villa-tab-${x.id}`}
            aria-selected={vi === i}
            aria-controls="villa-panel"
            onClick={() => select(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") select((i + 1) % villas.length);
              if (e.key === "ArrowLeft") select((i - 1 + villas.length) % villas.length);
            }}
            tabIndex={vi === i ? 0 : -1}
            className="border-r border-b border-line px-5 py-4 text-left transition-colors hover:bg-paper aria-selected:bg-forest aria-selected:text-ivory"
          >
            <span className="block font-serif text-[1.375rem] leading-tight">{x.name}</span>
            <span className="mt-1 block text-[0.75rem] opacity-75 tabular-nums">
              {x.facing} facing · {formatSqft(x.superBuiltUp)}
            </span>
          </button>
        ))}
      </div>

      <div id="villa-panel" role="tabpanel" aria-labelledby={`villa-tab-${v.id}`} className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-12 lg:gap-x-8">
        {/* Details */}
        <div className="lg:col-span-4">
          <h3 className="font-serif text-[2rem] leading-tight">{v.name}</h3>
          <dl className="mt-5 grid grid-cols-2 border-t border-l border-line">
            {facts.map(([k, val]) => (
              <div key={k} className="border-r border-b border-line px-4 py-2.5">
                <dt className="text-[0.6875rem] tracking-[0.08em] text-ink-soft uppercase">{k}</dt>
                <dd className="mt-1 text-[0.9375rem] tabular-nums">{val}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-4 space-y-1.5 text-[0.875rem] text-ink-soft">
            {v.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-brass" />
                {h} <span className="sr-only">(as drawn on plan)</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <SiteVisitButton className="btn btn-primary" enquiryType="availability" villa={v.name}>
              Enquire About Availability
            </SiteVisitButton>
            <a
              href={v.download}
              download={`bhuvana-boulevard-${v.id}-villa-floor-plans.jpg`}
              className="btn btn-outline"
              onClick={() => track("floor_plan_download", { villa: v.name })}
            >
              <Download className="size-4" strokeWidth={1.5} /> Download Plans
            </a>
          </div>
        </div>

        {/* Floor picker: thumbnails so all levels are visible at a glance */}
        <div role="tablist" aria-label="Floors" className="grid grid-cols-4 gap-2 lg:col-span-2 lg:grid-cols-1 lg:content-start lg:gap-3">
          {v.floors.map((fl, i) => (
            <button
              key={fl.key}
              role="tab"
              type="button"
              aria-selected={fi === i}
              onClick={() => setFi(i)}
              className="group flex flex-col items-center gap-2 border border-line bg-white p-2 text-[0.75rem] font-medium text-ink-soft transition-colors hover:border-forest/40 aria-selected:border-forest aria-selected:text-ink aria-selected:ring-1 aria-selected:ring-forest lg:flex-row lg:gap-3 lg:text-[0.8125rem]"
            >
              <span className="relative block h-16 w-full lg:h-[clamp(3.5rem,calc((100svh-26rem)/4),6.5rem)] lg:w-14 lg:shrink-0">
                <Image src={fl.src} alt="" fill sizes="80px" className="object-contain" />
              </span>
              <span className="text-center lg:text-left">{fl.label}</span>
            </button>
          ))}
        </div>

        {/* Plan sheet: height follows the screen, so the whole plan and its controls stay in view */}
        <div className="lg:col-span-6">
          <div className="border border-line bg-white p-3 lg:h-[clamp(24rem,calc(100svh-17rem),46rem)]">
            <ZoomViewer key={f.src} fillLg src={f.src} width={f.width} height={f.height} alt={`${v.name}, ${f.label} plan`} label={`${v.name} ${f.label} plan`} />
          </div>
          <p className="mt-3 text-[0.75rem] leading-relaxed text-ink-soft">Indicative floor plan from the project brochure. Furniture shown is for illustration and not included. {areaNote}</p>
        </div>
      </div>
    </div>
  );
}
