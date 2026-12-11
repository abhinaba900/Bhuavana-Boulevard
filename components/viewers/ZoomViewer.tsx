"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Expand, Minimize, Minus, Plus, RotateCcw } from "lucide-react";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Rendered inside the zoomed layer (e.g. hotspots positioned in %). */
  overlay?: ReactNode;
  className?: string;
  maxScale?: number;
  label: string;
  toolbarExtra?: ReactNode;
  /** From lg up, fill the parent's height (plan fitted inside) instead of keeping the image's aspect ratio. */
  fillLg?: boolean;
};

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Zoom + pan viewer for plans. Mouse wheel (with ctrl/⌘ or in fullscreen), drag, pinch, buttons, keyboard. */
export function ZoomViewer({ src, alt, width, height, overlay, className = "", maxScale = 4, label, toolbarExtra, fillLg = false }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(1);
  const [p, setP] = useState({ x: 0, y: 0 });
  const [full, setFull] = useState(false);
  // Once zoomed, keep the largest file: the unzoomed one is only as wide as the box, so scaling it blurs.
  const [hiRes, setHiRes] = useState(false);
  if (s > 1 && !hiRes) setHiRes(true);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d: number; s: number } | null>(null);

  const bound = useCallback((x: number, y: number, scale: number) => {
    const el = wrap.current;
    if (!el) return { x, y };
    const mx = (el.clientWidth * (scale - 1)) / 2;
    const my = (el.clientHeight * (scale - 1)) / 2;
    return { x: clamp(x, -mx, mx), y: clamp(y, -my, my) };
  }, []);

  const zoom = useCallback(
    (next: number) => {
      const ns = clamp(next, 1, maxScale);
      setS(ns);
      setP((cur) => bound((cur.x * ns) / s, (cur.y * ns) / s, ns));
    },
    [bound, maxScale, s],
  );
  const reset = () => {
    setS(1);
    setP({ x: 0, y: 0 });
  };

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!full && !e.ctrlKey && !e.metaKey) return; // don't hijack page scroll
      e.preventDefault();
      zoom(s * (e.deltaY < 0 ? 1.15 : 1 / 1.15));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [full, s, zoom]);

  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === wrap.current?.parentElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);
  useEffect(reset, [src]);
  useEffect(() => {
    if (!full || document.fullscreenElement) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [full]);

  const toggleFull = async () => {
    const host = wrap.current?.parentElement;
    if (!host) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (host.requestFullscreen) await host.requestFullscreen().catch(() => setFull((f) => !f));
    else setFull((f) => !f); // iOS Safari fallback: CSS fixed overlay
  };

  const btn = "grid size-11 place-items-center border border-line bg-paper text-ink transition-colors hover:bg-ivory disabled:opacity-40";

  return (
    <div className={`${full ? "fixed inset-0 z-[85] flex flex-col bg-paper p-3 sm:p-6" : `relative ${fillLg ? "lg:flex lg:h-full lg:flex-col" : ""}`} ${className}`}>
      <div
        ref={wrap}
        role="img"
        aria-label={alt}
        tabIndex={0}
        className={`relative overflow-hidden ${s > 1 || full ? "touch-none" : "touch-pan-y"} bg-paper outline-none select-none focus-visible:ring-2 focus-visible:ring-brass ${full ? "min-h-0 flex-1" : fillLg ? "aspect-(--ar) bg-white lg:aspect-auto lg:min-h-0 lg:flex-1" : ""} ${s > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
        style={full ? undefined : fillLg ? ({ "--ar": `${width} / ${height}` } as CSSProperties) : { aspectRatio: `${width} / ${height}` }}
        onKeyDown={(e) => {
          const step = 60;
          if (e.key === "+" || e.key === "=") zoom(s * 1.3);
          else if (e.key === "-") zoom(s / 1.3);
          else if (e.key === "0") reset();
          else if (e.key.startsWith("Arrow") && s > 1) {
            e.preventDefault();
            const dx = e.key === "ArrowLeft" ? step : e.key === "ArrowRight" ? -step : 0;
            const dy = e.key === "ArrowUp" ? step : e.key === "ArrowDown" ? -step : 0;
            setP((c) => bound(c.x + dx, c.y + dy, s));
          }
        }}
        onDoubleClick={() => (s > 1 ? reset() : zoom(2.2))}
        onPointerDown={(e) => {
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          if (pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()];
            pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), s };
          } else drag.current = { x: e.clientX, y: e.clientY, px: p.x, py: p.y };
        }}
        onPointerMove={(e) => {
          if (!pointers.current.has(e.pointerId)) return;
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          if (pinch.current && pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()];
            const ns = clamp((pinch.current.s * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.current.d, 1, maxScale);
            setS(ns);
            setP((c) => bound(c.x, c.y, ns));
          } else if (drag.current && s > 1) {
            setP(bound(drag.current.px + e.clientX - drag.current.x, drag.current.py + e.clientY - drag.current.y, s));
          }
        }}
        onPointerUp={(e) => {
          pointers.current.delete(e.pointerId);
          if (pointers.current.size < 2) pinch.current = null;
          if (pointers.current.size === 0) drag.current = null;
        }}
        onPointerCancel={(e) => pointers.current.delete(e.pointerId)}
      >
        <div className="absolute inset-0 origin-center transition-transform duration-200 ease-out will-change-transform" style={{ transform: `translate3d(${p.x}px, ${p.y}px, 0) scale(${s})` }}>
          <Image src={src} alt="" fill sizes={hiRes ? "3840px" : full ? "100vw" : "(min-width: 1024px) 70vw, 100vw"} className="pointer-events-none object-contain" draggable={false} />
          {overlay}
        </div>
      </div>
      <div className={`mt-3 flex flex-wrap items-center justify-between gap-3 ${full ? "shrink-0" : ""}`}>
        <p className="hidden text-[0.75rem] text-ink-soft sm:block">{full ? "Scroll or pinch to zoom · drag to pan · Esc to exit" : "Pinch, double-tap or use the controls to zoom · drag to pan"}</p>
        <div role="toolbar" aria-label={`${label} controls`} className="flex gap-1.5">
          <button type="button" className={btn} onClick={() => zoom(s / 1.4)} disabled={s <= 1} aria-label="Zoom out">
            <Minus className="size-4" strokeWidth={1.5} />
          </button>
          <button type="button" className={btn} onClick={() => zoom(s * 1.4)} disabled={s >= maxScale} aria-label="Zoom in">
            <Plus className="size-4" strokeWidth={1.5} />
          </button>
          <button type="button" className={btn} onClick={reset} disabled={s === 1} aria-label="Reset view">
            <RotateCcw className="size-4" strokeWidth={1.5} />
          </button>
          <button type="button" className={btn} onClick={toggleFull} aria-label={full ? "Exit full screen" : "View full screen"}>
            {full ? <Minimize className="size-4" strokeWidth={1.5} /> : <Expand className="size-4" strokeWidth={1.5} />}
          </button>
          {toolbarExtra}
        </div>
      </div>
    </div>
  );
}
