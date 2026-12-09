"use client";

import { motion } from "motion/react";

type Feature = {
  title: string;
  // One line on what it does, shown at the top of the card.
  tagline: string;
  // The product, and the stack where her resume names it.
  meta: string;
  href?: string;
};

// Features she built, in rows of one wide card and two half cards. Each card
// waits for a frame exported from Figma; until then it is the plain panel.
const ROWS: Feature[][] = [
  [
    {
      title: "Landing page",
      tagline: "Sells a 16-week PM program and books calls with its founder",
      meta: "Upivot",
      href: "https://upivot.in",
    },
    {
      title: "Call booking",
      tagline: "Three questions and a time slot, then the call is booked",
      meta: "Upivot",
    },
    {
      title: "Workshop checkout",
      tagline: "Pay ₹199 with Razorpay and get a GST invoice by email",
      meta: "Upivot · Razorpay",
    },
  ],
  [
    {
      title: "Student dashboard",
      tagline:
        "Weekly progress, live sessions, payments and assignment reviews in one place",
      meta: "Upivot",
    },
    {
      title: "Loop chat",
      tagline:
        "Class chat in real time, with every message also sent to WhatsApp",
      meta: "Upivot · WebSockets, WhatsApp API",
    },
    {
      title: "Lecture recordings",
      tagline: "Recorded classes that stream smoothly, with transcripts",
      meta: "Upivot · HLS on S3, Whisper",
    },
  ],
  [
    {
      title: "Landing page",
      tagline: "Start a free AI mock interview with no sign-up",
      meta: "InterviewPrepUp",
      href: "https://interviewprepup.com",
    },
    {
      title: "Resume and JD match",
      tagline: "Upload a resume, paste a job description, see the gaps",
      meta: "InterviewPrepUp · Resume parsing",
    },
    {
      title: "Pricing",
      tagline: "Plans with Razorpay checkout, cancel anytime",
      meta: "InterviewPrepUp · Razorpay",
    },
  ],
];

const ease = [0.22, 1, 0.36, 1] as const;
const rise = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

function Card({ feature, wide }: { feature: Feature; wide: boolean }) {
  const body = (
    <>
      {/* Window dots and the line on what it does. Both light up on hover. */}
      <div className="absolute top-3.5 left-3.5 md:top-4 md:left-4">
        <div className="flex gap-1.5" aria-hidden>
          <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#ff5f57]" />
          <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#febc2e]" />
          <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#28c840]" />
        </div>
        <p className="mt-2.5 max-w-[34ch] text-[12px] leading-[18px] text-black/40 transition-colors duration-300 group-hover:text-black">
          {feature.tagline}
        </p>
      </div>

      <div className="absolute bottom-3.5 left-3.5 md:bottom-4 md:left-4">
        <h3 className="text-[18px] leading-[24px] tracking-[-0.01em] text-black">
          {feature.title}
        </h3>
        <p className="mt-1 text-[12px] leading-[18px] text-black/50">
          {feature.meta}
        </p>
      </div>

      {feature.href && (
        <span className="absolute top-0 right-0 bg-white px-3 py-2 text-[12px] leading-[18px] text-black opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Visit site
        </span>
      )}
    </>
  );

  const box = `group relative block overflow-hidden bg-[#eeeeee] aspect-[4/3] ${
    wide ? "md:aspect-[1152/545]" : "md:aspect-[564/545]"
  }`;

  return feature.href ? (
    <a href={feature.href} target="_blank" rel="noopener" className={box}>
      {body}
    </a>
  ) : (
    <div className={box}>{body}</div>
  );
}

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative z-10 bg-white pt-4 pb-[clamp(96px,14svh,160px)] text-black"
    >
      <motion.h2
        id="features-title"
        {...rise}
        transition={{ duration: 0.9, ease }}
        className="mx-auto px-4 text-center text-[18px] leading-[24px] tracking-[-0.01em]"
      >
        What I shipped, feature by feature
      </motion.h2>

      <ul className="pg-wide mx-auto mt-14 grid gap-3 md:mt-20 md:grid-cols-2 md:gap-6">
        {ROWS.flatMap((row) =>
          row.map((feature, i) => (
            <motion.li
              key={`${feature.meta}-${feature.title}`}
              {...rise}
              transition={{ duration: 0.9, ease, delay: i === 2 ? 0.08 : 0 }}
              className={i === 0 ? "md:col-span-2" : undefined}
            >
              <Card feature={feature} wide={i === 0} />
            </motion.li>
          )),
        )}
      </ul>
    </section>
  );
}
