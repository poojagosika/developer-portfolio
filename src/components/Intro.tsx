"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import { Logo } from "@/components/Logo";
import { EASE } from "@/lib/motion";

const LOADER_SIZE = 96;
const NAV_SIZE = 28;

// The nav bar and the loader. The loader covers the page and plays the PG
// mark large in the middle; when the mark is finished it glides into its
// place in the nav and the cover fades away. People who ask their device for
// less motion get the nav straight away.
export function Intro() {
  const [phase, setPhase] = useState<"loading" | "landing" | "done">("loading");
  const coverRef = useRef<HTMLDivElement>(null);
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
    const cover = coverRef.current;
    if (!mark || !slot || !cover) return setPhase("done");
    setPhase("landing");

    const from = mark.getBoundingClientRect();
    const to = slot.getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const scale = to.height / from.height;

    await Promise.all([
      animate(mark, { x: dx, y: dy, scale }, { duration: 0.9, ease: EASE }),
      animate(cover, { opacity: 0 }, { duration: 0.6, delay: 0.3, ease: EASE }),
    ]);
    setPhase("done");
  };

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-6">
          <a
            ref={slotRef}
            href="/home/"
            aria-label="Pooja Gosika, home"
            className="text-[var(--primary)]"
            style={{ opacity: phase === "done" ? 1 : 0 }}
          >
            <Logo size={NAV_SIZE} />
          </a>
        </div>
      </nav>

      {phase !== "done" && (
        <div
          className="pg-loader fixed inset-0 z-50 flex items-center justify-center"
          aria-hidden="true"
        >
          <div ref={coverRef} className="absolute inset-0 bg-[var(--page)]" />
          <div ref={markRef} className="relative text-[var(--primary)]">
            <Logo size={LOADER_SIZE} animated onDone={land} />
          </div>
        </div>
      )}
    </>
  );
}
