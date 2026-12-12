"use client";

import { motion } from "motion/react";
import { person } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

// What she works on: three areas, each with a numbered square holding an
// isometric line drawing, grey at the top to black at the base, over light
// colour seen through fluted glass, then the name of the area and one line on it.
const AREAS = [
  {
    title: "Backend Systems",
    body: "Node.js APIs, payments and real-time",
    scene: "backend",
    bg: "/focus/glass-green.webp",
  },
  {
    title: "AI Integrations",
    body: "LLM features and speech-to-text",
    scene: "ai",
    bg: "/focus/glass-blue.webp",
  },
  {
    title: "Cloud & DevOps",
    body: "AWS deploys with Docker and CI/CD",
    scene: "cloud",
    bg: "/focus/glass-red.webp",
  },
] as const;

type Scene = (typeof AREAS)[number]["scene"];

// Isometric drawing: a point in space (x to the lower right, y to the lower
// left, z up) to a point in the 240×240 square.
const CX = 120;
const CY = 136;
const pt = (x: number, y: number, z: number) =>
  `${(CX + (x - y) * 0.866).toFixed(1)},${(CY + (x + y) * 0.5 - z).toFixed(1)}`;

// The lines fade from grey at the top of the drawing to black at its base,
// through one gradient defined once for the section (see InkGradient).
const INK = "url(#pg-focus-ink)";

function InkGradient() {
  return (
    <svg aria-hidden className="absolute size-0">
      <defs>
        <linearGradient
          id="pg-focus-ink"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="30"
          x2="0"
          y2="210"
        >
          <stop offset="0" stopColor="#a3a3a3" />
          <stop offset="1" stopColor="#111" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const stroke = {
  stroke: INK,
  strokeWidth: 1.4,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

// A box with its three visible faces: top, left and right.
function Box({
  x,
  y,
  z,
  w,
  d,
  h,
}: {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
}) {
  return (
    <g {...stroke}>
      <polygon
        fill="none"
        points={[
          pt(x, y + d, z),
          pt(x + w, y + d, z),
          pt(x + w, y + d, z + h),
          pt(x, y + d, z + h),
        ].join(" ")}
      />
      <polygon
        fill="none"
        points={[
          pt(x + w, y, z),
          pt(x + w, y + d, z),
          pt(x + w, y + d, z + h),
          pt(x + w, y, z + h),
        ].join(" ")}
      />
      <polygon
        fill="none"
        points={[
          pt(x, y, z + h),
          pt(x + w, y, z + h),
          pt(x + w, y + d, z + h),
          pt(x, y + d, z + h),
        ].join(" ")}
      />
    </g>
  );
}

// A small dot on the left face of a box, at a point along its width.
function Light({
  x,
  y,
  z,
  className,
}: {
  x: number;
  y: number;
  z: number;
  className?: string;
}) {
  const [cx, cy] = pt(x, y, z).split(",").map(Number);
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx={2.6}
      ry={2.2}
      fill="none"
      stroke={INK}
      strokeWidth={1}
      className={className}
    />
  );
}

// The backdrop: a soft pale band crossing the square, stitched along both
// edges, and a base plate the drawing stands on.
function Stage() {
  const u = [0.866, 0.5];
  const n = [-0.5, 0.866];
  const at = (a: number, b: number) =>
    `${(CX + 6 + u[0] * a + n[0] * b).toFixed(1)},${(CY + 4 + u[1] * a + n[1] * b).toFixed(1)}`;
  return (
    <>
      <polygon
        fill="none"
        points={[at(-260, -52), at(260, -52), at(260, 52), at(-260, 52)].join(
          " ",
        )}
      />
      <polyline
        fill="none"
        stroke={INK}
        strokeOpacity={0.45}
        strokeWidth={1}
        strokeDasharray="4 4"
        points={[at(-260, -42), at(260, -42)].join(" ")}
      />
      <polyline
        fill="none"
        stroke={INK}
        strokeOpacity={0.45}
        strokeWidth={1}
        strokeDasharray="4 4"
        points={[at(-260, 42), at(260, 42)].join(" ")}
      />
      <Box x={-62} y={-62} z={0} w={124} d={124} h={10} />
    </>
  );
}

function Drawing({ scene }: { scene: Scene }) {
  if (scene === "backend")
    // A server rack: three slabs with lights, the top one lifting and
    // settling, and one light blinking.
    return (
      <>
        <Stage />
        <Box x={-38} y={-38} z={10} w={76} d={76} h={20} />
        <Box x={-38} y={-38} z={36} w={76} d={76} h={20} />
        <Light x={-24} y={38} z={46} />
        <Light x={-12} y={38} z={46} className="pg-focus-blink" />
        <Light x={-24} y={38} z={20} />
        <Light x={-12} y={38} z={20} />
        <g className="pg-focus-bob">
          <Box x={-38} y={-38} z={62} w={76} d={76} h={20} />
          <Light x={-24} y={38} z={72} />
          <Light x={-12} y={38} z={72} />
        </g>
      </>
    );
  if (scene === "ai") {
    // A chip with pins on every side, its core dark, and a cube floating
    // above it.
    const pins = [-24, -8, 8, 24];
    return (
      <>
        <Stage />
        {pins.map((p) => (
          <Box key={`b${p}`} x={p - 3} y={-46} z={10} w={6} d={12} h={4} />
        ))}
        {pins.map((p) => (
          <Box key={`l${p}`} x={-46} y={p - 3} z={10} w={12} d={6} h={4} />
        ))}
        <Box x={-36} y={-36} z={10} w={72} d={72} h={10} />
        {pins.map((p) => (
          <Box key={`r${p}`} x={36} y={p - 3} z={10} w={12} d={6} h={4} />
        ))}
        {pins.map((p) => (
          <Box key={`f${p}`} x={p - 3} y={36} z={10} w={6} d={12} h={4} />
        ))}
        <Box x={-20} y={-20} z={20} w={40} d={40} h={6} />
        <g className="pg-focus-bob">
          <Box x={-11} y={-11} z={52} w={22} d={22} h={22} />
        </g>
      </>
    );
  }
  // Two containers on the plate, a third stacked on them, and a cloud above
  // with a dashed line running down to them.
  const [cx, cy] = pt(0, 0, 104).split(",").map(Number);
  return (
    <>
      <Stage />
      <Box x={-44} y={-4} z={10} w={40} d={40} h={28} />
      <Box x={4} y={-44} z={10} w={40} d={40} h={28} />
      <Box x={4} y={4} z={10} w={40} d={40} h={28} />
      <Box x={-20} y={-20} z={38} w={40} d={40} h={24} />
      <line
        x1={cx}
        y1={cy + 16}
        x2={cx}
        y2={Number(pt(0, 0, 62).split(",")[1]) - 22}
        stroke={INK}
        strokeWidth={1.3}
        strokeDasharray="3 4"
        className="pg-focus-flow"
      />
      <g className="pg-focus-bob">
        <path
          {...stroke}
          fill="none"
          d={`M${cx - 30},${cy + 12} a12,12 0 0 1 2,-23 a16,16 0 0 1 30,-6 a13,13 0 0 1 24,10 a10,10 0 0 1 4,19 z`}
        />
      </g>
    </>
  );
}

export function Focus() {
  return (
    <section
      aria-labelledby="focus-title"
      data-nav-tone="light"
      className="relative z-10 bg-white pb-[clamp(96px,14svh,160px)] text-black"
    >
      <InkGradient />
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
            products.
          </motion.h2>
          <a
            href={person.links.github}
            target="_blank"
            rel="noopener"
            className="shrink-0 text-[12px] leading-[18px] underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black"
          >
            Check my GitHub →
          </a>
        </div>

        <ol className="mt-10 grid gap-x-4 gap-y-10 md:grid-cols-3">
          {AREAS.map((a, i) => (
            <motion.li
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease, delay: i * 0.1 }}
            >
              <span className="block text-[12px] leading-[18px] text-black/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative mt-2 aspect-square overflow-hidden bg-black">
                <img
                  src={a.bg}
                  alt=""
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover"
                />
                <svg
                  viewBox="0 0 240 240"
                  className="relative block size-full"
                  role="img"
                  aria-label={`Line drawing for ${a.title}`}
                >
                  <g transform="translate(120 128) scale(0.8) translate(-120 -120)">
                    <Drawing scene={a.scene} />
                  </g>
                </svg>
              </div>
              <h3 className="mt-3 text-[16px] leading-[22px] tracking-[-0.01em]">
                {a.title}
              </h3>
              <p className="mt-1 text-[12px] leading-[18px] text-black/55">
                {a.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
