"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { person } from "@/data/site";

// A slow ticker of short facts under the big line, drawn twice so it can
// slide one copy's width and start over without a seam.
const TICKER = [
  "Open to full-stack roles",
  "Backend",
  "AI",
  "Cloud",
  "Based in Hyderabad, India",
  "I reply within 8 hours",
  person.email,
];

function TickerRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-8 pr-8"
      aria-hidden={hidden || undefined}
    >
      {TICKER.map((t) => (
        <li key={t} className="flex items-center gap-8 whitespace-nowrap">
          <span>{t}</span>
          <svg
            viewBox="0 0 12 12"
            className="size-3 fill-[#ef8a22]"
            aria-hidden="true"
          >
            <path d="M6 0l1.2 4.8L12 6 7.2 7.2 6 12 4.8 7.2 0 6l4.8-1.2z" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

const SOCIAL = [
  { label: "GitHub", href: person.links.github },
  { label: "LinkedIn", href: person.links.linkedin },
  { label: "X", href: person.links.x },
  { label: "Email", href: `mailto:${person.email}` },
  { label: "Resume", href: "/resume/" },
];

// The footer, on black. First a line that fills the width, "Let's Connect",
// which grows to full size as it scrolls into view, and a ticker under it.
// Below a rule, the small print: copyright, where to find her, and a way
// back to the top.
export function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const scale = useTransform(
    scrollYProgress,
    [0, 0.9],
    reduce ? [1, 1] : [0.6, 1],
  );
  const year = new Date().getFullYear();

  return (
    <footer data-nav-tone="dark" className="relative z-10 bg-black text-white">
      <div ref={ref} className="overflow-hidden pt-[clamp(96px,14svh,160px)]">
        <motion.a
          href={`mailto:${person.email}`}
          style={{ scale }}
          className="block origin-bottom text-center text-[clamp(52px,15.2vw,232px)] leading-[0.86] font-medium tracking-[-0.055em] whitespace-nowrap transition-colors hover:text-[#f8b24b]"
        >
          Let&apos;s Connect
        </motion.a>
        <div className="pg-ticker mt-[clamp(32px,5vw,64px)] border-y border-white/15 text-[14px] leading-[20px] text-white/70">
          <div className="pg-ticker-track py-4 [animation-duration:40s]">
            <TickerRow />
            <TickerRow hidden />
          </div>
        </div>
      </div>

      {/* The part under the rule, on the hero's edges. */}
      <div className="pg-grid mx-auto px-4 pt-6 pb-8">
        <div className="flex flex-col gap-6 text-[12px] leading-[18px] md:flex-row md:items-start md:justify-between">
          <p className="text-white/60">
            © {year} {person.name}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener" }
                    : {})}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#top"
            className="text-white/70 transition-colors hover:text-white"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
