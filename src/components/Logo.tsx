"use client";

import type { AnimationEvent, ReactNode } from "react";

// The PG mark: two semicircles. The upper left one is the curve of the P,
// waxed like a moon to span 80% of its diameter; the lower right one is the
// bottom curve of the G.
//
// Animated, it plays once (about 1s): the two start as one circle, ease
// apart onto one line, then swirl clockwise into place. The lower half
// travels round to the top left and turns upright into the P, the upper half
// travels round to the bottom right and becomes the G. As they settle, the
// P's half waxes like a moon. Without animation it shows the finished mark.
//
// Each half is a stack of groups, one per movement (orbit round the centre,
// a small break, the slide apart, the settle into place, its own turn), so
// each movement has its own timing and they overlap into one smooth motion.
// Timing lives in globals.css (.pg-*).
//
// The mark is 72 by 60 units; `size` is its height in pixels.
const HALF = "M-20 0A20 20 0 0 1 20 0Z";

function Half({ which, children }: { which: "g" | "p"; children: ReactNode }) {
  return (
    <g className={`pg-orbit pg-${which}`}>
      <g className="pg-break">
        <g className="pg-apart">
          <g className="pg-settle">
            <g className="pg-spin">{children}</g>
          </g>
        </g>
      </g>
    </g>
  );
}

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
      fill="currentColor"
      onAnimationEnd={handleEnd}
      className={`pg-logo ${animated ? "pg-logo-animated" : ""} ${className}`}
    >
      {/* G: a semicircle of radius 20, flat edge on the x axis, dome up. */}
      <Half which="g">
        <path d={HALF} />
      </Half>
      {/* P: the same semicircle, plus a half-ellipse past its flat edge
          that grows like a waxing moon, the edge bowing out until the shape
          spans 80% of the diameter (12 of the other 20 units). */}
      <Half which="p">
        <path d={HALF} />
        <ellipse className="pg-p-fill" rx="20" ry="12" />
      </Half>
    </svg>
  );
}
