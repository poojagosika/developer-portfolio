"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
} from "motion/react";

// The orange band between the black and white sections. It grows 30% taller
// as it scrolls through the window, so the glow spreads as you pass it.
export function Band({ flip = false }: { flip?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const grow = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.3]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      className="pg-band"
      data-flip={flip ? "" : undefined}
      style={{ "--pg-grow": grow } as unknown as MotionStyle}
    />
  );
}
