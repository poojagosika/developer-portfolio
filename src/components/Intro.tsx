"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import { Logo } from "@/components/Logo";
import { EASE } from "@/lib/motion";

const LOADER_SIZE = 96;
const NAV_SIZE = 28;

// The nav bar and the loader.
//
// The loader is a white cover with the PG mark playing large in the middle
// (0.78s). Then a black circle grows from behind the mark until the whole
// screen is black, and the mark glides into its place in the nav. The mark
// is white with a difference blend, so it shows black on white and white on
// black, and inverts as the circle's edge crosses it. The page underneath is
// already black, so the cover simply goes. People who ask their device for
// less motion get the black page and the nav straight away.
export function Intro() {
  const [phase, setPhase] = useState<"loading" | "landing" | "done">("loading");
  const circleRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
    }
  }, []);

  // Keep the page still behind the loader.
  useEffect(() => {
    if (phase === "done") return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [phase]);

  const land = async () => {
    const mark = markRef.current;
    const slot = slotRef.current;
    const circle = circleRef.current;
    if (!mark || !slot || !circle) return setPhase("done");
    setPhase("landing");

    // The circle is sized to reach the farthest corner from the centre.
    const diameter = Math.hypot(window.innerWidth, window.innerHeight);
    circle.style.width = circle.style.height = `${diameter}px`;

    const from = mark.getBoundingClientRect();
    const to = slot.getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const scale = to.height / from.height;

    await Promise.all([
      animate(
        circle,
        { scale: [0, 1] },
        { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
      ),
      animate(
        mark,
        { x: dx, y: dy, scale },
        { duration: 0.8, delay: 0.35, ease: EASE },
      ),
    ]);
    setPhase("done");
  };

  return (
    <>
      {/* The nav blends with whatever is under it, like the mark. */}
      <nav className="fixed inset-x-0 top-0 z-40 text-white mix-blend-difference">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-6">
          <a
            ref={slotRef}
            href="/home/"
            aria-label="Pooja Gosika, home"
            style={{ opacity: phase === "done" ? 1 : 0 }}
          >
            <Logo size={NAV_SIZE} />
          </a>
        </div>
      </nav>

      {phase !== "done" && (
        <div
          className="pg-loader fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-white"
          aria-hidden="true"
        >
          <div
            ref={circleRef}
            className="absolute rounded-full bg-black"
            style={{ transform: "scale(0)" }}
          />
          <div
            ref={markRef}
            className="relative text-white mix-blend-difference"
          >
            <Logo size={LOADER_SIZE} animated onDone={land} />
          </div>
        </div>
      )}
    </>
  );
}
