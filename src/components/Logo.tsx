"use client";

import type { AnimationEvent } from "react";

// The PG mark: two semicircles. The upper left one is the curve of the P,
// grown to 80% of a circle; the lower right one is the bottom curve of the G.
//
// Animated, it plays once: the two start as one circle, break along the
// middle, slide apart onto one line, then swirl clockwise into place. The
// lower half travels round to the top left and turns upright into the P, the
// upper half travels round to the bottom right and becomes the G. Last, the
// P's half fills on clockwise from 50% to 80% of a circle. Timing lives in
// globals.css (.pg-*). Without animation it shows the finished mark.
//
// The mark is 84 by 64 units; `size` is its height in pixels.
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
      viewBox="-42 -32 84 64"
      width={(size * 84) / 64}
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
      {/* P: the same semicircle drawn as a pie, a thick stroke on a circle
          of half the radius, so it can fill on past half. */}
      <g className="pg-half pg-p">
        <circle
          className="pg-p-fill"
          r="10"
          fill="none"
          stroke="currentColor"
          strokeWidth="20"
          pathLength="100"
          transform="rotate(180)"
        />
      </g>
    </svg>
  );
}
