"use client";

import { useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { telugu } from "@/app/home/fonts";

// Her name, large, in two lines. Hovering or focusing it sweeps it into
// Telugu (పూజ గోసిక) from left to right: a band of fine dots runs ahead of
// the edge, drawing the new name in halftone before it turns solid. Leaving
// sweeps it back. With reduced motion the swap is instant.
const BAND = 14;

export function NameSwap({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  // Where the sweep's edge is, as a share of the width, from -BAND to 100 + BAND.
  const x = useMotionValue(-BAND);

  const go = (to: boolean) => {
    setOn(to);
    const target = to ? 100 + BAND : -BAND;
    if (reduce) x.set(target);
    else animate(x, target, { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] });
  };

  // English shows to the right of the edge, Telugu to its left, and the dots
  // in the band just ahead of it.
  const en = useTransform(
    x,
    (v) => `linear-gradient(90deg, transparent ${v}%, #000 ${v}%)`,
  );
  const te = useTransform(
    x,
    (v) =>
      `linear-gradient(90deg, #000 ${v - BAND}%, transparent ${v - BAND}%)`,
  );
  const band = useTransform(
    x,
    (v) =>
      `radial-gradient(circle, #000 0.9px, transparent 1.2px), linear-gradient(90deg, transparent ${v - BAND}%, #000 ${v - BAND}%, #000 ${v}%, transparent ${v}%)`,
  );

  const lines = (a: string, b: string) => (
    <>
      {a}
      <br />
      {b}
    </>
  );
  // Room above and below each layer, so the mask never trims tall Telugu
  // vowel signs; the negative margins keep the layout as tight as before.
  const layer = "col-start-1 row-start-1 -my-[0.5em] py-[0.5em]";

  return (
    <h1
      tabIndex={0}
      aria-label="Pooja Gosika"
      onPointerEnter={(e) => e.pointerType === "mouse" && go(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && go(false)}
      onFocus={() => go(true)}
      onBlur={() => go(false)}
      onClick={() => go(!on)}
      className={`grid w-fit cursor-default outline-none focus-visible:underline focus-visible:decoration-1 focus-visible:underline-offset-8 ${className}`}
    >
      <motion.span
        aria-hidden
        className={layer}
        style={{ maskImage: en, WebkitMaskImage: en }}
      >
        {lines("Pooja", "Gosika")}
      </motion.span>
      <motion.span
        aria-hidden
        className={`${layer} ${telugu.className}`}
        style={{ maskImage: te, WebkitMaskImage: te }}
      >
        {lines("పూజ", "గోసిక")}
      </motion.span>
      <motion.span
        aria-hidden
        className={`${layer} ${telugu.className} text-black/70`}
        style={{
          maskImage: band,
          WebkitMaskImage: band,
          maskSize: "3px 3px, 100% 100%",
          WebkitMaskSize: "3px 3px, 100% 100%",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      >
        {lines("పూజ", "గోసిక")}
      </motion.span>
    </h1>
  );
}
