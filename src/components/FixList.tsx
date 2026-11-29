"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_OUT } from "../lib/motion";
import type { MergedFix } from "../lib/github";
import { ChevronDown } from "./ui/Icons";

const FIRST = 6;

function Fix({ pr }: { pr: MergedFix }) {
  return (
    <a
      href={pr.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group -mx-2 flex items-baseline justify-between gap-6 px-2 py-2 transition-colors duration-150"
    >
      <span className="min-w-0">
        <span className="text-foreground/80 group-hover:text-primary block text-pretty transition-colors duration-150">
          {pr.title}
        </span>
        <span className="text-foreground/50 mt-0.5 block font-mono text-xs">
          {pr.project} · {pr.repo}
        </span>
      </span>
      <span className="text-foreground/50 group-hover:text-primary shrink-0 font-mono text-xs font-light tabular-nums transition-colors duration-150">
        {pr.date.replace(/, \d{4}$/, "")}
      </span>
    </a>
  );
}

// The newest merged pull requests, with a button to show the rest.
export function FixList({ merged }: { merged: MergedFix[] }) {
  const [open, setOpen] = useState(false);
  const first = merged.slice(0, FIRST);
  const rest = merged.slice(FIRST);

  return (
    <>
      <ul className="mt-4 flex flex-col gap-1">
        {first.map((pr) => (
          <li key={pr.url}>
            <Fix pr={pr} />
          </li>
        ))}
      </ul>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.ul
            id="more-fixes"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: {
                height: { type: "spring", duration: 0.5, bounce: 0 },
                opacity: { duration: 0.25, ease: EASE_OUT },
              },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: { duration: 0.22, ease: EASE_OUT },
            }}
            className="flex flex-col gap-1 overflow-hidden pt-1"
          >
            {rest.map((pr) => (
              <li key={pr.url}>
                <Fix pr={pr} />
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>

      {rest.length > 0 ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls="more-fixes"
          onClick={() => setOpen((value) => !value)}
          className="text-foreground/60 hover:text-primary mt-3 flex cursor-pointer items-center gap-1 text-sm transition-colors duration-150"
        >
          {open ? "Show fewer" : `Show all ${merged.length}`}
          <ChevronDown
            className={`size-4 transition-transform duration-200 ease-out ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      ) : null}
    </>
  );
}
