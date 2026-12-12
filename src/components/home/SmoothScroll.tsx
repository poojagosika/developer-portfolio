"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Eased scrolling for the home page: the wheel and trackpad glide instead of jump.
// It starts once the intro has finished (the intro holds the page still
// until then), leaves touch scrolling to the phone, and stays off for anyone
// who asks for less motion.
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lenis: Lenis | null = null;
    let frame = 0;
    const start = () => {
      if (lenis) return;
      lenis = new Lenis({ lerp: 0.1, anchors: true });
      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    };
    if (document.documentElement.dataset.intro === "done") start();
    else window.addEventListener("pg:intro-done", start, { once: true });
    return () => {
      window.removeEventListener("pg:intro-done", start);
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);
  return null;
}
