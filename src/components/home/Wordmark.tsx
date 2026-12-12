"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { person } from "@/data/site";
import { switzerVariable } from "@/app/home/fonts";

// The top of the footer: a ruler across the width with an orange marker,
// and "Let's Connect" filling the width under it, "Let's" in the heaviest
// weight and "Connect" in the lightest. The marker follows the pointer, and
// the letters under it swap weight: heavy ones thin out, thin ones fill in.
// With no pointer (on phones, or before the mouse arrives) the marker drifts
// slowly from side to side on its own. With reduced motion it all stands
// still.
const WORDS = [
  { text: "Let's", heavy: true },
  { text: "Connect", heavy: false },
];
const LETTERS = WORDS.flatMap((w, wi) =>
  [...((wi ? " " : "") + w.text)].map((ch) => ({ ch, heavy: w.heavy })),
);
const TICKS = 24;

function Letter({
  ch,
  heavy,
  at,
  width,
  mx,
}: {
  ch: string;
  heavy: boolean;
  at: number;
  width?: number;
  mx: MotionValue<number>;
}) {
  const wght = useTransform(mx, (v) => {
    const f = Math.exp(-(((at - v) / 0.1) ** 2));
    return heavy ? 900 - 800 * f : 100 + 800 * f;
  });
  const settings = useTransform(wght, (w) => `"wght" ${Math.round(w)}`);
  return (
    <motion.span
      className="inline-block text-center"
      style={{
        fontVariationSettings: width ? settings : `"wght" ${heavy ? 900 : 100}`,
        width: width ? `${width}em` : undefined,
      }}
    >
      {ch === " " ? " " : ch}
    </motion.span>
  );
}

export function Wordmark() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  // Letter widths in em at their resting weights, so a letter changing
  // weight never pushes its neighbours; and the size that fills the width.
  const [widths, setWidths] = useState<number[] | null>(null);
  const [size, setSize] = useState(0);
  const raw = useMotionValue(reduce ? -1 : 0.2);
  const mx = useSpring(raw, { stiffness: 90, damping: 20, mass: 0.6 });
  const left = useTransform(mx, (v) => `${Math.min(1, Math.max(0, v)) * 100}%`);

  // Measure once the font is in.
  useEffect(() => {
    let off = false;
    document.fonts.ready.then(() => {
      if (off || !line.current) return;
      const spans = [...line.current.children] as HTMLElement[];
      const px = parseFloat(getComputedStyle(line.current).fontSize);
      setWidths(spans.map((s) => s.getBoundingClientRect().width / px));
    });
    return () => {
      off = true;
    };
  }, []);

  // Fit the line to the box.
  useEffect(() => {
    const el = box.current;
    if (!el || !widths) return;
    const total = widths.reduce((a, b) => a + b, 0);
    const fit = () => setSize(el.clientWidth / total);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [widths]);

  // Drift while the pointer is away.
  const drift = useRef<ReturnType<typeof animate> | null>(null);
  const startDrift = () => {
    if (reduce) return;
    drift.current?.stop();
    drift.current = animate(raw, [raw.get(), 0.9, 0.1, raw.get()], {
      duration: 12,
      ease: "easeInOut",
      repeat: Infinity,
    });
  };
  useEffect(() => {
    startDrift();
    return () => drift.current?.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  // Where each letter's centre sits, as a share of the line.
  let run = 0;
  const total = widths?.reduce((a, b) => a + b, 0) ?? 1;
  const centres = LETTERS.map((_, i) => {
    const w = widths?.[i] ?? 1 / LETTERS.length;
    const c = (run + w / 2) / (widths ? total : 1);
    run += w;
    return c;
  });

  return (
    <div
      ref={box}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        drift.current?.stop();
        const r = e.currentTarget.getBoundingClientRect();
        raw.set((e.clientX - r.left) / r.width);
      }}
      onPointerLeave={startDrift}
      className="relative"
    >
      {/* The ruler. */}
      <div aria-hidden className="relative h-7 border-b border-white/45">
        {Array.from({ length: TICKS + 1 }, (_, i) => (
          <span
            key={i}
            className={`absolute bottom-0 w-px -translate-x-1/2 bg-white/45 ${
              i % 2 ? "h-2" : "h-[18px]"
            }`}
            style={{ left: `${(i / TICKS) * 100}%` }}
          />
        ))}
        <motion.span
          className="absolute bottom-0 h-[26px] w-[3px] -translate-x-1/2 bg-[#ef8a22]"
          style={{ left }}
        />
      </div>

      <a
        href={`mailto:${person.email}`}
        aria-label={`Let's Connect: email ${person.name}`}
        className={`${switzerVariable.className} mt-[clamp(12px,2vw,28px)] block leading-[0.8] tracking-[-0.02em] whitespace-nowrap text-white`}
        style={{
          fontSize: size ? `${size}px` : "15vw",
          visibility: size ? "visible" : "hidden",
        }}
      >
        <span ref={line} aria-hidden className="block">
          {LETTERS.map((l, i) => (
            <Letter
              key={i}
              ch={l.ch}
              heavy={l.heavy}
              at={centres[i]}
              width={widths?.[i]}
              mx={mx}
            />
          ))}
        </span>
      </a>
    </div>
  );
}
