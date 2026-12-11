"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { kindLabel, type Media } from "@/content/media";
import { coverSizes } from "@/lib/image-sizes";

/** Horizontal scroll-snap gallery: native swipe on touch, arrows + drag on desktop, progress line, 3s auto-slide. Never captures vertical scroll. */
const AUTO_MS = 3000;

export function Reel({ items, label }: { items: { title: string; image: Media }[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [playing, setPlaying] = useState(true);
  const hover = useRef(false);
  const visible = useRef(false);
  const touched = useRef(0); // last user interaction; auto-slide waits a full interval after it

  // Auto-advance one card every 3s; loops to the start. Pauses on hover, keyboard focus, user interaction, off-screen and hidden tabs.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const io = new IntersectionObserver(([en]) => (visible.current = en.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const el = track.current;
      if (!el || hover.current || !visible.current || document.hidden || drag.current) return;
      if (Date.now() - touched.current < AUTO_MS || el.contains(document.activeElement)) return;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 8) el.scrollTo({ left: 0, behavior: "smooth" });
      else step(1);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    };
    on();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const step = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 400) + 24), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const arrow = "grid size-12 place-items-center border border-current/30 transition-colors hover:bg-forest hover:text-ivory disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-current";

  return (
    <div onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)}>
      <ul
        ref={track}
        aria-label={label}
        tabIndex={0}
        className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain pr-[var(--gutter)] pl-[var(--gutter)] outline-none select-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-brass md:pl-[max(var(--gutter),calc((100vw-96rem)/2+var(--gutter)))]"
        style={{ scrollPaddingLeft: "var(--gutter)" }}
        onWheel={() => (touched.current = Date.now())}
        onTouchStart={() => (touched.current = Date.now())}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onPointerDown={(e) => {
          touched.current = Date.now();
          if (e.pointerType !== "mouse" || !track.current) return;
          drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
          track.current.style.scrollSnapType = "none";
        }}
        onPointerMove={(e) => {
          if (!drag.current || !track.current) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 4) drag.current.moved = true;
          track.current.scrollLeft = drag.current.left - dx;
        }}
        onPointerUp={() => {
          if (!track.current) return;
          track.current.style.scrollSnapType = "";
          drag.current = null;
        }}
        onPointerLeave={() => {
          if (track.current) track.current.style.scrollSnapType = "";
          drag.current = null;
        }}
      >
        {items.map((it, i) => (
          <li key={it.title} className="w-[86vw] shrink-0 snap-start sm:w-[min(30rem,50svh)]">
            <figure>
              <div className="img-hover relative aspect-[4/3] overflow-hidden bg-sand/30">
                <Image src={it.image.src} alt={it.image.alt} fill sizes={coverSizes("(min-width: 640px) 30rem, 86vw", it.image, "aspect-[4/3]")} className="pointer-events-none object-cover" draggable={false} />
                <span className="absolute right-3 bottom-3 bg-forest-deep/55 px-2 py-1 text-[0.625rem] tracking-[0.08em] text-ivory">{kindLabel[it.image.kind]}</span>
              </div>
              <figcaption className="mt-5 flex items-baseline gap-4">
                <span className="font-sans text-[0.6875rem] tracking-[0.14em] text-olive tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-[1.625rem] leading-tight">{it.title}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="shell mt-10 flex items-center gap-8">
        <div className="relative h-px flex-1 bg-line" aria-hidden>
          <div className="absolute inset-y-0 left-0 bg-forest transition-[width] duration-300" style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </div>
        <button type="button" className={`${arrow} size-10 md:size-12`} onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause auto-slide" : "Play auto-slide"}>
          {playing ? <Pause className="size-4" strokeWidth={1.5} /> : <Play className="size-4" strokeWidth={1.5} />}
        </button>
        <div className="-ml-6 hidden gap-2 md:flex">
          <button type="button" className={arrow} onClick={() => ((touched.current = Date.now()), step(-1))} disabled={edges.start} aria-label="Previous">
            <svg aria-hidden viewBox="0 0 22 10" width="22" height="10" fill="none" stroke="currentColor" strokeWidth="1.1">
              <path d="M22 5H2M6 1L2 5l4 4" />
            </svg>
          </button>
          <button type="button" className={arrow} onClick={() => ((touched.current = Date.now()), step(1))} disabled={edges.end} aria-label="Next">
            <svg aria-hidden viewBox="0 0 22 10" width="22" height="10" fill="none" stroke="currentColor" strokeWidth="1.1">
              <path d="M0 5h20M16 1l4 4-4 4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
