"use client";

import { motion } from "motion/react";
import { CtaButton } from "@/components/ui/CtaButton";
import { person } from "@/data/site";

// The three kinds of work she does, from her resume.
const AREAS = [
  {
    title: "Backends and APIs",
    text: "Node.js APIs, payments with GST invoices and real-time chat over WebSockets, behind 2 live products.",
    image: "/areas/backend.webp",
    alt: "A stack of three white servers with green status lights",
  },
  {
    title: "AI features",
    text: "An AI interviewer that hears answers live, asks follow-ups and scores them, built with OpenAI and LangChain.",
    image: "/areas/ai.webp",
    alt: "A white studio microphone with a metal grille and an orange band",
  },
  {
    title: "Cloud and uptime",
    text: "Shipped with Docker, AWS and GitHub Actions. I watch the logs and fix issues before users report them.",
    image: "/areas/cloud.webp",
    alt: "A white cloud with an orange upload arrow",
  },
];

// Each block rises 30px and fades in once it scrolls into view.
const rise = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
};
const ease = [0.22, 1, 0.36, 1] as const;

export function Areas() {
  return (
    <section
      aria-labelledby="areas-title"
      className="pg-grid relative z-10 mx-auto px-4 py-[clamp(96px,16svh,180px)] text-center"
    >
      <motion.h2
        id="areas-title"
        {...rise}
        transition={{ duration: 0.9, ease }}
        className="mx-auto max-w-[24ch] text-[18px] leading-[24px] tracking-[-0.01em] text-balance"
      >
        I build products end to end, then keep them running.
      </motion.h2>

      <ul className="mx-auto mt-16 grid max-w-[960px] gap-y-14 md:mt-20 md:grid-cols-3 md:gap-x-8">
        {AREAS.map((area, i) => (
          <motion.li
            key={area.title}
            {...rise}
            transition={{ duration: 0.9, ease, delay: i * 0.08 }}
          >
            <img
              src={area.image}
              alt={area.alt}
              width="80"
              height="80"
              loading="lazy"
              className="mx-auto size-20"
            />
            <h3 className="mt-5 text-[14px] leading-[20px]">{area.title}</h3>
            <p className="mx-auto mt-2 max-w-[280px] text-[12px] leading-[18px] text-white/55 text-pretty">
              {area.text}
            </p>
          </motion.li>
        ))}
      </ul>

      <motion.div
        {...rise}
        transition={{ duration: 0.9, ease }}
        className="mt-16 flex justify-center md:mt-20"
      >
        <CtaButton href={`mailto:${person.email}`}>Get in touch</CtaButton>
      </motion.div>
    </section>
  );
}
