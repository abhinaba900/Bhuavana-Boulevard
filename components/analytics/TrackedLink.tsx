"use client";

import type { AnchorHTMLAttributes } from "react";
import { track, type TrackEvent } from "@/lib/analytics";

/** Plain anchor that records a conversion event on click (phone, directions, downloads). */
export function TrackedLink({ event, params, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { event: TrackEvent; params?: Record<string, string> }) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, params);
        onClick?.(e);
      }}
    />
  );
}
