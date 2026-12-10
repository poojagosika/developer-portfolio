"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

// What she works on: three areas, each a square of warm colour with a line
// drawing that moves slowly, the tools underneath on the left and the name
// of the area on the right.
const AREAS = [
  {
    title: "Backend",
    tags: ["Node.js", "APIs", "Payments", "Real-time"],
    bg: "linear-gradient(160deg, #2b2b2b 0%, #141414 55%, #050505 100%)",
    icon: "backend",
  },
  {
    title: "AI features",
    tags: ["LLM outputs", "Speech-to-text", "LangChain"],
    bg: "linear-gradient(160deg, #d2620e 0%, #933c08 50%, #2f1103 100%)",
    icon: "ai",
  },
  {
    title: "Cloud and DevOps",
    tags: ["AWS", "CI/CD", "Docker"],
    bg: "linear-gradient(160deg, #f8b24b 0%, #d2620e 55%, #5c2105 100%)",
    icon: "cloud",
  },
] as const;

function Icon({ kind }: { kind: (typeof AREAS)[number]["icon"] }) {
  const line = {
    fill: "none",
    stroke: "#fff",
    strokeWidth: 1.2,
    vectorEffect: "non-scaling-stroke" as const,
  };
  if (kind === "backend")
    // A stack of data: three discs, the middle one rising and settling.
    return (
      <svg viewBox="0 0 120 120" className="size-[44%]" aria-hidden="true">
        <ellipse cx="60" cy="38" rx="34" ry="11" {...line} />
        <ellipse
          cx="60"
          cy="60"
          rx="34"
          ry="11"
          {...line}
          className="pg-focus-bob"
        />
        <ellipse cx="60" cy="82" rx="34" ry="11" {...line} />
        <circle cx="60" cy="60" r="1.8" fill="#fff" className="pg-focus-bob" />
      </svg>
    );
  if (kind === "ai")
    // A ring orbiting a sphere, turning slowly.
    return (
      <svg viewBox="0 0 120 120" className="size-[44%]" aria-hidden="true">
        <circle cx="60" cy="60" r="30" {...line} />
        <g className="pg-focus-spin">
          <ellipse
            cx="60"
            cy="60"
            rx="50"
            ry="14"
            transform="rotate(-18 60 60)"
            {...line}
          />
        </g>
        <circle cx="60" cy="60" r="1.8" fill="#fff" />
      </svg>
    );
  // A globe: its meridian narrows and widens as if it were turning.
  return (
    <svg viewBox="0 0 120 120" className="size-[44%]" aria-hidden="true">
      <circle cx="60" cy="60" r="34" {...line} />
      <ellipse cx="60" cy="60" rx="34" ry="8" {...line} />
      <ellipse
        cx="60"
        cy="60"
        rx="34"
        ry="34"
        {...line}
        className="pg-focus-turn"
      />
      <circle cx="60" cy="60" r="1.8" fill="#fff" />
    </svg>
  );
}

export function Focus() {
  return (
    <section
      aria-labelledby="focus-title"
      data-nav-tone="light"
      className="relative z-10 bg-white pb-[clamp(96px,14svh,160px)] text-black"
    >
      {/* On the hero's edges: the same column and 16px inner margin. */}
      <div className="pg-grid mx-auto px-4">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.h2
            id="focus-title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease }}
            className="max-w-[440px] text-[22px] leading-[28px] tracking-[-0.02em] text-pretty"
          >
            I build the backend, the AI and the cloud setup behind live
            products, from the first API to every deploy after it.
          </motion.h2>
          <a
            href="/Pooja_Gosika_Resume.pdf"
            target="_blank"
            rel="noopener"
            className="shrink-0 text-[12px] leading-[18px] underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black"
          >
            See my resume →
          </a>
        </div>

        <ul className="mt-10 grid gap-x-4 gap-y-10 md:grid-cols-3">
          {AREAS.map((a, i) => (
            <motion.li
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease, delay: i * 0.1 }}
            >
              <div
                className="pg-grain relative flex aspect-square items-center justify-center overflow-hidden"
                style={{ background: a.bg }}
              >
                <span className="absolute top-3 left-3 text-[12px] leading-[18px] text-white/70 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon kind={a.icon} />
              </div>
              <div className="mt-3 flex items-start justify-between gap-4">
                <ul className="flex flex-wrap gap-1" aria-label="Tools">
                  {a.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-black/25 px-2 text-[12px] leading-[20px] text-black/60"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <h3 className="shrink-0 text-right text-[16px] leading-[22px] tracking-[-0.01em]">
                  {a.title}
                </h3>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
