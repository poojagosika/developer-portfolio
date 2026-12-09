"use client";

import { motion } from "motion/react";

type Feature = {
  // A short technical line on what was built.
  title: string;
  // The product and the feature's name.
  meta: string;
  // What fills the card once the frames from Figma arrive: a video that
  // plays with the scroll, one image, or desktop and mobile side by side.
  media: "scroll-video" | "image" | "desktop-mobile";
  wide?: boolean;
};

// Features she built. Wide cards span the row; the rest sit two to a row.
// Each card is the plain panel until its frame is added.
const FEATURES: Feature[] = [
  {
    title: "Responsive, SEO-ready landing page",
    meta: "Upivot · Landing page",
    media: "scroll-video",
    wide: true,
  },
  {
    title: "No-signup AI interview funnel",
    meta: "InterviewPrepUp · Landing page",
    media: "scroll-video",
    wide: true,
  },
  {
    title: "Tiered plans with Razorpay checkout",
    meta: "InterviewPrepUp · Pricing",
    media: "desktop-mobile",
    wide: true,
  },
  {
    title: "Automated installment reminders",
    meta: "Upivot · Payment reminder",
    media: "image",
  },
  {
    title: "Passwordless WhatsApp OTP login",
    meta: "Upivot · Sign-in",
    media: "image",
  },
  {
    title: "Google Calendar and Zoom sync",
    meta: "Upivot · Call booking",
    media: "image",
  },
  {
    title: "Role-based access control",
    meta: "Upivot · Access permissions",
    media: "image",
  },
  {
    title: "Razorpay and Easebuzz gateways",
    meta: "Upivot · Payments",
    media: "image",
  },
  {
    title: "Two-way WhatsApp webhook sync",
    meta: "Upivot · Loop Chat",
    media: "image",
  },
  {
    title: "HLS streaming, transcripts, smart chapters",
    meta: "Upivot · Video streaming",
    media: "image",
    wide: true,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;
const rise = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

function Card({ feature }: { feature: Feature }) {
  return (
    <div
      className={`group relative overflow-hidden bg-[#eeeeee] aspect-[4/3] ${
        feature.wide ? "md:aspect-[1152/545]" : "md:aspect-[564/545]"
      }`}
    >
      {/* Window dots. They light up on hover. */}
      <div
        className="absolute top-3.5 left-3.5 flex gap-1.5 md:top-4 md:left-4"
        aria-hidden
      >
        <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#ff5f57]" />
        <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#febc2e]" />
        <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#28c840]" />
      </div>

      <div className="absolute right-3.5 bottom-3.5 left-3.5 md:right-4 md:bottom-4 md:left-4">
        <h3 className="text-[18px] leading-[24px] tracking-[-0.01em] text-black">
          {feature.title}
        </h3>
        <p className="mt-1 text-[12px] leading-[18px] text-black/50">
          {feature.meta}
        </p>
      </div>
    </div>
  );
}

export function Features() {
  // Half cards alternate: the second of each pair comes in a beat later.
  let half = 0;
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative z-10 bg-white pt-4 pb-[clamp(96px,14svh,160px)] text-black"
    >
      {/* On the hero's edges: the same column and 16px inner margin. */}
      <div className="pg-grid mx-auto px-4">
        <motion.h2
          id="features-title"
          {...rise}
          transition={{ duration: 0.9, ease }}
          className="text-center text-[18px] leading-[24px] tracking-[-0.01em]"
        >
          Features I built
        </motion.h2>

        <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2">
          {FEATURES.map((feature) => {
            const delay = feature.wide ? 0 : half++ % 2 ? 0.08 : 0;
            return (
              <motion.li
                key={feature.meta}
                {...rise}
                transition={{ duration: 0.9, ease, delay }}
                className={feature.wide ? "md:col-span-2" : undefined}
              >
                <Card feature={feature} />
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
