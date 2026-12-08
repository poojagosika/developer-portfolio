"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import { Logo } from "@/components/Logo";
import { Nav } from "@/components/Nav";

const LOADER_SIZE = 96;

// The nav bar and the loader.
//
// The loader is a white cover with the PG mark playing large in the middle
// (about 1s). Then a black circle grows from behind the mark until the whole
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

  // Tell the page the intro is over: the hero rises in (CSS keys off
  // html[data-intro="done"]) and the typing line starts.
  useEffect(() => {
    if (phase !== "done") return;
    document.documentElement.dataset.intro = "done";
    window.dispatchEvent(new Event("pg:intro-done"));
  }, [phase]);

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

    // A short beat after the mark settles, then the circle opens slowly and
    // the mark glides off once the circle has covered most of the screen.
    // Both ease in and out, so nothing starts or stops with a jolt.
    await Promise.all([
      animate(
        circle,
        { scale: [0, 1] },
        { duration: 1, delay: 0.12, ease: [0.65, 0, 0.35, 1] },
      ),
      animate(
        mark,
        { x: dx, y: dy, scale },
        { duration: 1, delay: 0.55, ease: [0.6, 0, 0.2, 1] },
      ),
    ]);
    setPhase("done");
  };

  return (
    <>
      <Nav logoRef={slotRef} logoVisible={phase === "done"} />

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
