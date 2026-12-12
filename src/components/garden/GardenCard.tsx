"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { docsUrl, type GardenItem } from "./data";

// One component in the garden: a loop cropped to the part you touch, then its
// name and one line on what it does. The loop sits on a grey stage, its white
// multiplied away, like the cards on the home page. The loop plays only while it is on
// screen; with reduced motion it shows a still. It opens the component's page
// in the library.
export function GardenCard({ item }: { item: GardenItem }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const v = video.current;
    if (!el || !v) return;
    const io = new IntersectionObserver(
      ([e]) => {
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
      className="group block"
    >
      <div className="overflow-hidden bg-[#f4f4f4]">
        <video
          ref={video}
          src={`${src}.mp4`}
          poster={`${src}.webp`}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${item.name} running: ${item.line}`}
          className="block aspect-[16/10] w-full object-cover mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
      <h2 className="mt-3 text-[13px] leading-[18px] font-medium tracking-[-0.01em] sm:mt-4 sm:text-[16px] sm:leading-[22px]">
        {item.name}
      </h2>
      <p className="mt-1 text-[12px] leading-[18px] text-black/55">
        {item.line}
      </p>
    </a>
  );
}
