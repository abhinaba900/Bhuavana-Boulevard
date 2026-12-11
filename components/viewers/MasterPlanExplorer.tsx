"use client";

import { useState } from "react";
import { masterPlanLegend } from "@/content/places";
import { ZoomViewer } from "./ZoomViewer";

/** Approved master plan with a clickable legend that highlights the plan's own numbered labels. */
export function MasterPlanExplorer() {
  const [active, setActive] = useState<string | null>(null);
  const item = masterPlanLegend.find((l) => l.n === active);

  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:justify-center">
      {/* Width follows screen height (plan is 16:9), so the whole plan and its controls fit below the header */}
      <div className="min-w-0 lg:w-[min(calc(100%-19rem),calc((100svh-12.5rem)*1.7778))]">
        <ZoomViewer
          src="/plans/master-plan.jpg"
          width={4320}
          height={2430}
          alt="Approved master plan of Bhuvana Boulevard: 55 villa plots in blocks A and B, internal driveways, clubhouse, pool, courts and parks"
          label="Master plan"
          maxScale={5}
          overlay={item?.spots.map((s, i) => (
            <span
              key={i}
              aria-hidden
              className="pointer-events-none absolute size-[3.2%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brass bg-brass/20 motion-safe:animate-pulse"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            />
          ))}
        />
        <p aria-live="polite" className="mt-2 min-h-5 text-[0.8125rem] text-ink-soft">
          {item ? `Highlighting ${item.n} — ${item.label}` : "Select a legend item to locate it on the plan."}
        </p>
      </div>
      <div className="lg:w-64 lg:shrink-0">
        <p className="label mb-3 text-olive">Legend</p>
        <ol className="border-t border-line">
          {masterPlanLegend.map((l) => (
            <li key={l.n} className="border-b border-line">
              <button
                type="button"
                aria-pressed={active === l.n}
                onClick={() => setActive(active === l.n ? null : l.n)}
                className="flex w-full items-baseline gap-4 py-[clamp(0.3rem,0.95svh,0.625rem)] text-left text-[0.875rem] transition-colors hover:text-ink aria-pressed:text-ink aria-pressed:[&>span:last-child]:italic"
              >
                <span className="w-6 shrink-0 text-brass tabular-nums">{l.n}</span>
                <span className="font-serif text-[clamp(1rem,2.1svh,1.125rem)] leading-snug">{l.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
