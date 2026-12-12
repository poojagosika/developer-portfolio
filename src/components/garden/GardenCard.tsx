"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Scribble } from "@/components/Nav";
import { INTERACTIONS, docsUrl, type GardenItem } from "./data";

// One card in the garden: the family and number on top, the component
// running in a loop, its name over a dashed rule, one line on what it does,
// and a row of three interactions with the one it uses ringed by hand. The
// loop plays only while the card is on screen; with reduced motion it shows
// a still. The card opens the component's page in the library.
export function GardenCard({ item, n }: { item: GardenItem; n: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const v = video.current;
    if (!el || !v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setSeen(true);
        if (e.isIntersecting && !reduce) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  const src = `/components/${item.slug}`;
  return (
    <a
      ref={ref}
      href={docsUrl(item)}
      target="_blank"
      rel="noopener"
      data-seen={seen || undefined}
      className="pg-garden-card group flex flex-col border border-black/10 bg-white transition-colors hover:border-black/40"
    >
      <div className="flex items-center justify-between px-4 pt-4 text-[12px] leading-[18px]">
        <span className="text-black/50">{item.family}</span>
        <span className="tabular-nums">{String(n).padStart(4, "0")}</span>
      </div>
      <div className="mx-4 mt-3 overflow-hidden border border-black/5 bg-black/[0.03]">
        <video
          ref={video}
          src={`${src}.mp4`}
          poster={`${src}.webp`}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${item.name} running: ${item.line}`}
          className="block aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
      <h2 className="mx-4 mt-4 border-b border-dashed border-black/20 pb-3 text-[18px] leading-[24px] tracking-[-0.01em]">
        {item.name}
      </h2>
      <p className="mx-4 mt-3 mb-6 flex-1 text-[14px] leading-[21px] text-black/65">
        {item.line}
      </p>
      <ul
        aria-label="How you use it"
        className="grid grid-cols-3 border-t border-black/10 text-[12px] leading-[18px]"
      >
        {INTERACTIONS.map((t) => (
          <li
            key={t}
            className="flex justify-center border-black/10 py-3 not-last:border-r"
          >
            <span
              className={`relative ${t === item.does ? "pg-garden-on text-black" : "text-black/40"}`}
            >
              {t === item.does && <Scribble />}
              {t}
              {t === item.does && <span className="sr-only"> (this one)</span>}
            </span>
          </li>
        ))}
      </ul>
    </a>
  );
}
