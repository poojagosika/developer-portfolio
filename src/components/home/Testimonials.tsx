"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

// What people she has worked with say, on black, carrying on from the dark
// end of the tools section. Only real quotes go here, with the person's
// name and role. Placeholder text stands in until the real quotes arrive.
type Testimonial = {
  quote: string;
  name: string;
  role: string;
  // A square photo in public/testimonials, if there is one.
  photo?: string;
};

// Placeholders: swap in the real quotes, names and roles.
const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Lorem Ipsum",
    role: "Founder, Company",
  },
  {
    quote:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Dolor Sit",
    role: "Product Manager, Company",
  },
  {
    quote:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    name: "Amet Consectetur",
    role: "Engineer, Company",
  },
  {
    quote:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    name: "Tempor Incididunt",
    role: "Mentor, Company",
  },
];

export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section
      aria-labelledby="testimonials-title"
      data-nav-tone="dark"
      className="relative z-10 bg-black pt-[clamp(96px,14svh,160px)] text-white"
    >
      <div className="pg-grid mx-auto px-4">
        <h2
          id="testimonials-title"
          className="text-center text-[18px] leading-[24px] font-medium tracking-[-0.01em]"
        >
          Kind Words
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <motion.li
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease, delay: (i % 2) * 0.08 }}
            >
              <figure className="flex h-full flex-col justify-between gap-10 border border-white/10 bg-white/[0.03] p-6">
                <blockquote className="text-[18px] leading-[26px] tracking-[-0.01em] text-pretty">
                  “{t.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  {t.photo ? (
                    <img
                      src={t.photo}
                      alt={t.name}
                      width={36}
                      height={36}
                      loading="lazy"
                      className="size-9 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className="flex size-9 items-center justify-center rounded-full bg-white/10 text-[12px]"
                    >
                      {t.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  )}
                  <span>
                    <span className="block text-[14px] leading-[20px]">
                      {t.name}
                    </span>
                    <span className="block text-[12px] leading-[18px] text-white/55">
                      {t.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
