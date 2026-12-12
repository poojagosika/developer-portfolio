"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

// Three numbers from her work, each counting up once it scrolls into view,
// with a short label above and a note in a pill below, centred. On phones
// each is a row, the number left of centre and its words right of it.
const STATS = [
  {
    label: "Users",
    value: 100,
    suffix: "+",
    note: "PMs use what I built",
  },
  {
    label: "Interviews",
    value: 3000,
    suffix: "+",
    note: "MAANG interviews train the AI",
  },
  {
    label: "Placements",
    value: 37,
    suffix: "%",
    note: "of students now work as PMs",
  },
];

function Count({ to, run }: { to: number; run: boolean }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [run, to, reduce]);
  return <>{value.toLocaleString("en-US")}</>;
}

export function Stats() {
  const ref = useRef<HTMLDListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <section
      aria-label="Results"
      data-nav-tone="light"
      className="relative z-10 bg-white py-8 md:py-[clamp(72px,10svh,120px)] text-black"
    >
      {/* On the hero's edges: the same column and 16px inner margin. */}
      <div className="pg-grid mx-auto px-4">
        <dl
          ref={ref}
          className="grid divide-y divide-black/10 border-y border-black/10 md:grid-cols-3 md:gap-x-4 md:divide-y-0 md:py-16"
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease, delay: i * 0.12 }}
              className="grid grid-cols-2 items-center gap-x-4 py-4 md:flex md:flex-col md:items-center md:py-0 md:text-center"
            >
              <dt className="col-start-2 row-start-1 text-[12px] leading-[18px] text-black/50">
                {s.label}
              </dt>
              <dd className="col-start-1 row-span-2 row-start-1 text-right text-[32px] md:text-center leading-none tracking-[-0.03em] tabular-nums md:mt-4 md:text-[clamp(40px,5vw,56px)]">
                <Count to={s.value} run={inView} />
                {s.suffix}
              </dd>
              <dd className="col-start-2 row-start-2 mt-0.5 md:mt-4">
                <span className="inline-block text-[12px] leading-[18px] text-black/60 md:rounded-full md:border md:border-black/25 md:px-2.5 md:leading-[22px] md:whitespace-nowrap">
                  {s.note}
                </span>
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
