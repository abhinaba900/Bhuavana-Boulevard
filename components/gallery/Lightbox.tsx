"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { kindLabel, type Media } from "@/content/media";
import { useFocusTrap } from "@/components/ui/useFocusTrap";

/** Full-screen image viewer: keyboard arrows, swipe, focus trap, scroll lock. */
export function Lightbox({ items, index, onClose, onIndex }: { items: Media[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const touch = useRef<number | null>(null);
  const m = items[index];
  const go = useCallback((d: number) => onIndex((index + d + items.length) % items.length), [index, items.length, onIndex]);

  useFocusTrap(ref, true, onClose);
  useEffect(() => setLoaded(false), [index]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [go]);

  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${items.length}: ${m.caption}`}
      className="fixed inset-0 z-[85] flex animate-[fade_.35s_ease] flex-col bg-forest-deep text-ivory"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="flex h-16 shrink-0 items-center justify-between px-4 sm:px-8">
        <p className="text-[0.75rem] tracking-[0.14em] text-ivory/70 tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <button type="button" onClick={onClose} aria-label="Close viewer" className="-mr-2 grid size-11 place-items-center hover:bg-ivory/10" data-autofocus>
          <X className="size-6" strokeWidth={1.25} />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20">
        {/* Never stretch past the file's own pixel size: some renders are only 564px wide. */}
        <Image
          key={m.src}
          src={m.src}
          alt={m.alt}
          width={m.width}
          height={m.height}
          sizes="100vw"
          className={`h-auto max-h-full w-auto max-w-full transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setLoaded(true)}
        />
        {items.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute top-1/2 left-2 hidden size-12 -translate-y-1/2 place-items-center hover:bg-ivory/10 sm:grid">
              <ChevronLeft className="size-7" strokeWidth={1} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute top-1/2 right-2 hidden size-12 -translate-y-1/2 place-items-center hover:bg-ivory/10 sm:grid">
              <ChevronRight className="size-7" strokeWidth={1} />
            </button>
          </>
        )}
      </div>
      <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:px-8">
        <p className="font-serif text-xl italic">{m.caption}</p>
        <p className="label text-sand">{kindLabel[m.kind]}</p>
      </div>
      {items.length > 1 && (
        <div className="flex justify-center gap-6 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:hidden">
          <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="grid size-11 place-items-center">
            <ChevronLeft className="size-6" strokeWidth={1} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next image" className="grid size-11 place-items-center">
            <ChevronRight className="size-6" strokeWidth={1} />
          </button>
        </div>
      )}
    </div>,
    document.body,
  );
}

/** Wraps a set of thumbnails; any descendant button with data-lightbox-index opens the viewer. */
export function LightboxGroup({ items, children, className = "" }: { items: Media[]; children: React.ReactNode; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  return (
    <div
      className={className}
      onClick={(e) => {
        const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-lightbox-index]");
        if (!btn) return;
        opener.current = btn;
        setOpen(Number(btn.dataset.lightboxIndex));
      }}
    >
      {children}
      {open !== null && (
        <Lightbox
          items={items}
          index={open}
          onIndex={setOpen}
          onClose={() => {
            setOpen(null);
            requestAnimationFrame(() => opener.current?.focus());
          }}
        />
      )}
    </div>
  );
}
