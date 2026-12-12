"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";
import { person } from "@/data/site";
import { TOOL_ICONS } from "./toolIcons";

const ease = [0.22, 1, 0.36, 1] as const;

type Tool = { name: string; path?: string; text?: string };

// AWS has no logo in Simple Icons, so it is set as text on its tile.
const ALL: Tool[] = [
  ...TOOL_ICONS.slice(0, 6),
  { name: "AWS", text: "aws" },
  ...TOOL_ICONS.slice(6),
];
// On phones the arc is short, so it carries fewer tools.
const PHONE = ALL.filter((t) =>
  [
    "Node.js",
    "TypeScript",
    "React",
    "MongoDB",
    "AWS",
    "Docker",
    "GitHub Actions",
    "LangChain",
    "Claude",
  ].includes(t.name),
);

function Tile({ tool }: { tool: Tool }) {
  return (
    <span className="flex size-full items-center justify-center rounded-[22%] bg-[linear-gradient(160deg,#2e2e2e,#0a0a0a)] shadow-[0_10px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
      {tool.path ? (
        <svg
          viewBox="0 0 24 24"
          className="size-[46%] fill-white"
          role="img"
          aria-label={tool.name}
        >
          <path d={tool.path} />
        </svg>
      ) : (
        <span className="text-[clamp(11px,1.4vw,17px)] leading-none font-medium tracking-[-0.02em] text-white">
          {tool.text}
        </span>
      )}
    </span>
  );
}

// A tile that leans toward the pointer: it slides and tilts with it, each by
// its own amount, so the row moves like loose cards. While the title is
// hovered the tiles lift and turn a little more.
function Lean({
  i,
  mx,
  my,
  lift,
  children,
}: {
  i: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  lift: boolean;
  children: ReactNode;
}) {
  const depth = 10 + (i % 3) * 7;
  const turn = (i % 2 ? 1 : -1) * (6 + (i % 4) * 2);
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  const rotate = useTransform(mx, (v) => v * turn);
  return (
    <motion.span className="block size-full" style={{ x, y, rotate }}>
      <motion.span
        className="block size-full"
        animate={
          lift ? { scale: 1.14, rotate: turn * 1.4 } : { scale: 1, rotate: 0 }
        }
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 18,
          delay: lift ? (i % 7) * 0.025 : 0,
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

// The tools sit along the edge of the black dome, from left to right.
function Arc({
  tools,
  className,
  from,
  to,
  r,
  k,
  mx,
  my,
  lift,
}: {
  tools: Tool[];
  mx: MotionValue<number>;
  my: MotionValue<number>;
  lift: boolean;
  // How far the dome has grown, from 0.55 to 1; the tools ride its edge.
  k: MotionValue<number>;
  className: string;
  // Start and end angles in degrees, and the radius as a share of the width.
  from: number;
  to: number;
  r: number;
}) {
  return (
    <motion.ul
      aria-label="Tools I use"
      className={className}
      style={{ "--k": k } as unknown as MotionStyle}
    >
      {tools.map((tool, i) => {
        const a =
          ((from + ((to - from) * i) / (tools.length - 1)) * Math.PI) / 180;
        const style = {
          left: `calc(50% + ${(Math.cos(a) * r).toFixed(2)}% * var(--k))`,
          bottom: `calc(${(Math.sin(a) * r * 2).toFixed(2)}% * var(--k))`,
        } as CSSProperties;
        return (
          <motion.li
            key={tool.name}
            title={tool.name}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.06 }}
            className="absolute size-[var(--tile)] -translate-x-1/2 translate-y-1/2"
            style={style}
          >
            <span
              className="pg-tool block size-full"
              style={{ animationDelay: `${-i * 0.7}s` }}
            >
              <Lean i={i} mx={mx} my={my} lift={lift}>
                <Tile tool={tool} />
              </Lean>
            </span>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}

// The page's orange glow, with a black dome rising from the bottom, the tools
// she uses set along its edge and "Let's Connect" under it, which opens an
// email. The dome starts small and grows as the section scrolls up; the glow
// around it stays. The tiles lean toward the pointer.
export function Tools() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const k = useTransform(
    scrollYProgress,
    [0.15, 1],
    reduce ? [1, 1] : [0.55, 1],
  );
  const spring = { stiffness: 120, damping: 16, mass: 0.6 };
  const mx = useSpring(0, spring);
  const my = useSpring(0, spring);
  const [lift, setLift] = useState(false);
  const move = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const leave = () => {
    mx.set(0);
    my.set(0);
  };
  return (
    <section
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      aria-labelledby="tools-title"
      data-nav-tone="dark"
      className="relative z-10 overflow-hidden bg-[linear-gradient(to_bottom,#fff_0%,#feebbd_12%,#f8b24b_30%,#d2620e_50%,#933c08_68%,#5c2105_80%,#2f1103_90%,#000_100%)] pt-[clamp(200px,30vw,420px)] text-white"
    >
      <div className="relative mx-auto aspect-[2/1] w-[min(1100px,100vw-16px)] [--tile:clamp(34px,4.6vw,60px)]">
        {/* The dome: black, softening at its rim. */}
        <motion.div
          aria-hidden
          style={{ scale: k }}
          className="absolute bottom-0 left-1/2 aspect-square w-[118%] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,#000_0%,#000_80%,rgba(0,0,0,0.8)_88%,rgba(0,0,0,0)_100%)]"
        />
        <Arc
          tools={ALL}
          from={168}
          to={12}
          r={49}
          k={k}
          mx={mx}
          my={my}
          lift={lift}
          className="absolute inset-0 max-md:hidden"
        />
        <Arc
          tools={PHONE}
          from={160}
          to={20}
          r={45}
          k={k}
          mx={mx}
          my={my}
          lift={lift}
          className="absolute inset-0 md:hidden"
        />
        <div className="absolute inset-x-0 bottom-[12%] text-center">
          <motion.h2
            id="tools-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1, ease }}
            className="text-[clamp(56px,11vw,150px)] leading-[0.88] font-medium tracking-[-0.045em]"
          >
            <a
              href={`mailto:${person.email}`}
              onPointerEnter={() => setLift(true)}
              onPointerLeave={() => setLift(false)}
              onFocus={() => setLift(true)}
              onBlur={() => setLift(false)}
              className="pg-connect inline-block"
            >
              <span className="pg-connect-line">Let&apos;s</span>
              <br />
              <span className="pg-connect-line">Connect</span>
            </a>
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
