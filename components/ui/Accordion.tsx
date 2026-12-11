"use client";

import { useId, useState, type ReactNode } from "react";

/** Minimal accessible accordion (button + region), smooth height via grid rows. */
export function Accordion({
  items,
  tone = "light",
  headingLevel = "h3",
  titleClass = "font-serif text-[clamp(1.35rem,1.1rem+0.8vw,1.875rem)] leading-snug",
  defaultOpen = -1,
}: {
  items: { title: string; body: ReactNode }[];
  tone?: "light" | "dark";
  headingLevel?: "h2" | "h3" | "h4";
  titleClass?: string;
  defaultOpen?: number;
}) {
  const id = useId();
  const [open, setOpen] = useState<number>(defaultOpen);
  const H = headingLevel;
  const line = tone === "dark" ? "border-ivory/15" : "border-line";
  return (
    <div className={`border-t ${line}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.title} className={`border-b ${line}`}>
            <H className="m-0">
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
              >
                <span className={titleClass}>{it.title}</span>
                <span aria-hidden className="relative size-4 shrink-0">
                  <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
                  <span className={`absolute top-1/2 left-0 h-px w-4 bg-current transition-transform duration-500 ${isOpen ? "" : "rotate-90"}`} />
                </span>
              </button>
            </H>
            <div
              id={`${id}-p${i}`}
              role="region"
              aria-labelledby={`${id}-b${i}`}
              hidden={!isOpen}
              className="grid animate-[fade_.5s_ease]"
            >
              <div className="pb-7 md:pb-8">{it.body}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
