"use client";

import type { AnimationEvent } from "react";

// The PG mark: two semicircles. The upper left one is the curve of the P,
// waxed like a moon to span 80% of its diameter; the lower right one is the bottom curve of the G.
//
// Animated, it plays once: the two start as one circle, break along the
// middle, slide apart onto one line, then swirl clockwise into place. The
// lower half travels round to the top left and turns upright into the P, the
// upper half travels round to the bottom right and becomes the G. Last, the
// P's half waxes like a moon, from half to 80% of its diameter. Timing lives in
// globals.css (.pg-*). Without animation it shows the finished mark.
//
// The mark is 72 by 60 units; `size` is its height in pixels.
export function Logo({
  size = 32,
  animated = false,
  onDone,
  className = "",
}: {
  size?: number;
  animated?: boolean;
  onDone?: () => void;
  className?: string;
}) {
  const handleEnd = (event: AnimationEvent) => {
    if (event.animationName === "pg-fill") onDone?.();
  };
  return (
    <svg
      viewBox="-36 -30 72 60"
      width={(size * 72) / 60}
      height={size}
      role="img"
      aria-label="Pooja Gosika"
      overflow="visible"
      onAnimationEnd={handleEnd}
      className={`pg-logo ${animated ? "pg-logo-animated" : ""} ${className}`}
    >
      {/* G: a semicircle of radius 20, flat edge on the x axis, dome up,
          placed by its transform. */}
      <path
        className="pg-half pg-g"
        d="M-20 0A20 20 0 0 1 20 0Z"
        fill="currentColor"
      />
      {/* P: the same semicircle, plus a half-ellipse past its flat edge
          that grows like a waxing moon, the edge bowing out until the shape
          spans 80% of the diameter (12 of the other 20 units). */}
      <g className="pg-half pg-p" fill="currentColor">
        <path d="M-20 0A20 20 0 0 1 20 0Z" />
        <ellipse className="pg-p-fill" rx="20" ry="12" />
      </g>
    </svg>
  );
}
