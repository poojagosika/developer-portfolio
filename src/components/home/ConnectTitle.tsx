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

// "Let's Connect" on two lines, "Let's" in the heaviest weight and "Connect"
// in the lightest. Letters near the pointer swap weight: heavy ones thin out,
// thin ones fill in. With no mouse (phones, or before it arrives) a point
// drifts slowly across the title instead. With reduced motion it all stands
// still. Each letter keeps the width it has at rest, so nothing reflows.
const LINES = [
  { text: "Let's", heavy: true },
  { text: "Connect", heavy: false },
];
const LETTERS = LINES.flatMap((l, li) =>
  [...l.text].map((ch) => ({ ch, heavy: l.heavy, line: li })),
);

type Geo = { w: number; h: number; em: number; c: [number, number][] };

function Letter({
  ch,
  heavy,
  i,
  width,
  geo,
  nx,
  ny,
}: {
  ch: string;
  heavy: boolean;
  i: number;
  width?: number;
  geo: { current: Geo | null };
  nx: MotionValue<number>;
  ny: MotionValue<number>;
}) {
  const settings = useTransform([nx, ny], ([x, y]: number[]) => {
    const g = geo.current;
    let f = 0;
    if (g && g.c[i]) {
      const d = Math.hypot(x * g.w - g.c[i][0], y * g.h - g.c[i][1]);
      f = Math.exp(-((d / (g.em * 0.7)) ** 2));
    }
    return `"wght" ${Math.round(heavy ? 900 - 800 * f : 100 + 800 * f)}`;
  });
  return (
    <motion.span
      data-l
      className="inline-block text-center"
      style={{
        fontVariationSettings: width ? settings : `"wght" ${heavy ? 900 : 100}`,
        width: width ? `${width}em` : undefined,
      }}
    >
      {ch}
    </motion.span>
  );
}

export function ConnectTitle({ onLift }: { onLift: (on: boolean) => void }) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLAnchorElement>(null);
  const geo = useRef<Geo | null>(null);
  const [widths, setWidths] = useState<number[] | null>(null);
  // The point, as a share of the title's width and height.
  const rx = useMotionValue(-1);
  const ry = useMotionValue(0.5);
  const spring = { stiffness: 90, damping: 20, mass: 0.6 };
  const nx = useSpring(rx, spring);
  const ny = useSpring(ry, spring);

  // Measure each letter at its resting weight once the font is in.
  useEffect(() => {
    let off = false;
    document.fonts.ready.then(() => {
      const el = box.current;
      if (off || !el) return;
      const px = parseFloat(getComputedStyle(el).fontSize);
      const spans = [...el.querySelectorAll<HTMLElement>("[data-l]")];
      setWidths(spans.map((s) => s.getBoundingClientRect().width / px));
    });
    return () => {
      off = true;
    };
  }, []);

  // Where each letter's centre sits in the title, kept up to date on resize.
  useEffect(() => {
    const el = box.current;
    if (!el || !widths) return;
    const read = () => {
      const r = el.getBoundingClientRect();
      const spans = [...el.querySelectorAll<HTMLElement>("[data-l]")];
      geo.current = {
        w: r.width,
        h: r.height,
        em: parseFloat(getComputedStyle(el).fontSize),
        c: spans.map((s) => {
          const b = s.getBoundingClientRect();
          return [b.left - r.left + b.width / 2, b.top - r.top + b.height / 2];
        }),
      };
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [widths]);

  // Drift across both lines while the mouse is away.
  const drift = useRef<ReturnType<typeof animate>[]>([]);
  const startDrift = () => {
    drift.current.forEach((a) => a.stop());
    if (reduce) {
      rx.set(-1);
      return;
    }
    drift.current = [
      animate(rx, [0.05, 0.95, 0.05], {
        duration: 10,
        ease: "easeInOut",
        repeat: Infinity,
      }),
      animate(ry, [0.25, 0.75, 0.25], {
        duration: 7,
        ease: "easeInOut",
        repeat: Infinity,
      }),
    ];
  };
  useEffect(() => {
    startDrift();
    return () => drift.current.forEach((a) => a.stop());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  // Follow the mouse anywhere in the section, so letters react as it nears.
  useEffect(() => {
    if (reduce) return;
    const section = box.current?.closest("section");
    if (!section) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !box.current) return;
      drift.current.forEach((a) => a.stop());
      const r = box.current.getBoundingClientRect();
      rx.set((e.clientX - r.left) / r.width);
      ry.set((e.clientY - r.top) / r.height);
    };
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", startDrift);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", startDrift);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  return (
    <a
      ref={box}
      href={`mailto:${person.email}`}
      aria-label={`Let's Connect: email ${person.name}`}
      onPointerEnter={() => onLift(true)}
      onPointerLeave={() => onLift(false)}
      onFocus={() => onLift(true)}
      onBlur={() => onLift(false)}
      className={`${switzerVariable.className} pg-connect inline-block whitespace-nowrap`}
    >
      {LINES.map((l, li) => (
        <span key={l.text} aria-hidden className="block">
          {LETTERS.map((t, i) =>
            t.line === li ? (
              <Letter
                key={i}
                ch={t.ch}
                heavy={t.heavy}
                i={i}
                width={widths?.[i]}
                geo={geo}
                nx={nx}
                ny={ny}
              />
            ) : null,
          )}
        </span>
      ))}
    </a>
  );
}
