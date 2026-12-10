"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

// A piece of a design frame placed on a card. The region (in the frame's own
// pixels) is the part that shows the feature. Either the region is lifted
// out on its own, with rounded corners and a soft shadow (solo), or the
// whole frame is placed so the region sits in a corner and the rest runs on
// past the card's edges, where it is blurred.
type Anchor = `${"t" | "c" | "b"}${"l" | "c" | "r"}`;
type Layer = {
  src: string;
  alt: string;
  width: number;
  height: number;
  // [left, top, width, height] of the part to show, in the frame's pixels.
  region: [number, number, number, number];
  anchor: Anchor;
  // How much of the card's width (and at most its height) the region takes.
  fill?: number;
  // Gap between the region and the card's edge, in CSS pixels.
  inset?: number;
  // Show only the region, as a component of its own.
  solo?: boolean;
  // Corner radius of a solo region, in the frame's pixels.
  radius?: number;
  // Scroll down the whole frame and back, for full landing pages.
  pan?: boolean;
};

type Place = {
  s: number;
  left: number;
  top: number;
  pan: number;
};

function Frame({
  layer,
  index,
  inView,
}: {
  layer: Layer;
  index: number;
  inView: boolean;
}) {
  const {
    src,
    alt,
    width,
    height,
    region,
    anchor,
    fill = 0.86,
    inset = 20,
    solo,
    radius = 24,
    pan,
  } = layer;
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [place, setPlace] = useState<Place | null>(null);

  useEffect(() => {
    const el = box.current?.parentElement;
    if (!el) return;
    const measure = () => {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const [, , rw, rh] = region;
      const s = pan
        ? (W - inset * 2) / rw
        : Math.min((W * fill) / rw, ((H - inset * 2) * fill) / rh);
      const left =
        anchor[1] === "l"
          ? inset
          : anchor[1] === "r"
            ? W - inset - rw * s
            : (W - rw * s) / 2;
      const top =
        anchor[0] === "t"
          ? inset
          : anchor[0] === "b"
            ? H - inset - rh * s
            : (H - rh * s) / 2;
      setPlace({
        s,
        left,
        top,
        pan: pan ? Math.max(0, height * s + top - H) : 0,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [region, anchor, fill, inset, pan, width, height]);

  const [rx, ry, rw, rh] = region;
  const panStyle: CSSProperties | undefined =
    place?.pan && !reduce
      ? ({
          "--pg-pan": `-${place.pan}px`,
          animationDuration: `${Math.max(16, Math.round(place.pan / 26))}s`,
          animationPlayState: inView ? "running" : "paused",
        } as CSSProperties)
      : undefined;

  const outer: CSSProperties = !place
    ? { visibility: "hidden" }
    : solo
      ? {
          left: place.left,
          top: place.top,
          width: rw * place.s,
          height: rh * place.s,
          borderRadius: radius * place.s,
        }
      : {
          left: place.left - rx * place.s,
          top: place.top - ry * place.s,
          width: width * place.s,
        };

  return (
    <motion.div
      ref={box}
      className={`absolute ${
        solo
          ? "overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.10)] ring-1 ring-black/[0.06]"
          : ""
      }`}
      style={outer}
      initial={{ opacity: 0, y: 14 }}
      animate={inView || reduce ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease, delay: 0.1 + index * 0.18 }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={`block h-auto max-w-none ${pan ? "pg-pan" : ""} ${
          solo ? "absolute" : "w-full"
        }`}
        style={
          solo && place
            ? {
                left: -rx * place.s,
                top: -ry * place.s,
                width: width * place.s,
              }
            : panStyle
        }
      />
    </motion.div>
  );
}

// The card: the frames on top, blurred where they run off the card, then a
// short technical title and one line on what it does.
function Card({ feature }: { feature: Feature }) {
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.3 });
  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#f4f4f4]">
      <div ref={stage} className="relative min-h-0 flex-1 overflow-hidden">
        {feature.layers.map((layer, i) => (
          <Frame key={layer.src + i} layer={layer} index={i} inView={inView} />
        ))}
        <i aria-hidden className="pg-edge pg-edge-t" />
        <i aria-hidden className="pg-edge pg-edge-r" />
        <i aria-hidden className="pg-edge pg-edge-b" />
        <i aria-hidden className="pg-edge pg-edge-l" />
      </div>
      <div className="p-4">
        <h3 className="text-[16px] leading-[22px] font-medium tracking-[-0.01em] text-black">
          {feature.title}
        </h3>
        <p className="mt-1 text-[12px] leading-[18px] text-black/55">
          {feature.body}
        </p>
      </div>
    </div>
  );
}

type Feature = {
  title: string;
  body: string;
  // Grid placement on wider screens, and the card's height on phones.
  span: string;
  layers: Layer[];
};

const OTP = "/features/whatsapp-otp.webp";

// A bento on a twelve-column grid, five rows of 300px: the two landing
// pages stand tall in a third of the width, one on each side, and the
// features fill in around them.
const FEATURES: Feature[] = [
  {
    title: "SEO-Ready Landing Page",
    body: "Upivot's public site, built to load fast and rank in search.",
    span: "md:col-span-4 md:row-span-2 max-md:h-[560px]",
    layers: [
      {
        src: "/features/upivot-landing.webp",
        alt: "The Upivot landing page, from the hero through the curriculum, comparison table and newsletter sign-up",
        width: 763,
        height: 2000,
        region: [0, 0, 763, 2000],
        anchor: "tl",
        pan: true,
      },
    ],
  },
  {
    title: "HLS Video Streaming",
    body: "Uploads and Loom videos stream in the platform with transcripts and chapters.",
    span: "md:col-span-8",
    layers: [
      {
        src: "/features/video-streaming.webp",
        alt: "A lecture recording page in Upivot: the video player and the lesson's downloadable resources",
        width: 1440,
        height: 1024,
        region: [600, 170, 820, 450],
        anchor: "cr",
        fill: 0.95,
      },
    ],
  },
  {
    title: "WhatsApp OTP Login",
    body: "Students sign in with a one-time code sent to WhatsApp.",
    span: "md:col-span-4",
    layers: [
      {
        src: OTP,
        alt: "The Upivot sign-in card: continue with Google, or enter a phone number for a WhatsApp code",
        width: 2000,
        height: 1422,
        region: [750, 418, 500, 585],
        anchor: "cc",
        fill: 0.92,
      },
    ],
  },
  {
    title: "Installment Reminders",
    body: "Scheduled jobs remind students before each payment is due.",
    span: "md:col-span-4",
    layers: [
      {
        src: "/features/payment-reminder.webp",
        alt: "A payment reminder: ₹24,000 due June 19, 2026, with a Pay Now button",
        width: 1494,
        height: 2000,
        region: [1097, 292, 372, 310],
        anchor: "cc",
        solo: true,
        radius: 20,
      },
    ],
  },
  {
    title: "WhatsApp Webhook Sync",
    body: "Loop Chat messages reach the mentor on WhatsApp, and replies come back to the chat.",
    span: "md:col-span-8",
    layers: [
      {
        src: "/features/loop-chat.webp",
        alt: "Loop Chat: a class group chat with a reminder, a student's question and replies",
        width: 2000,
        height: 1422,
        region: [1030, 690, 840, 590],
        anchor: "cc",
        fill: 0.95,
      },
    ],
  },
  {
    title: "No-Signup AI Funnel",
    body: "Visitors check their resume against a job description before they sign up.",
    span: "md:col-span-4 md:row-span-2 max-md:h-[560px]",
    layers: [
      {
        src: "/features/ipu-landing.webp",
        alt: "The InterviewPrepUp landing page, from the hero and resume check through the comparison table, pricing and FAQ",
        width: 510,
        height: 2000,
        region: [0, 0, 510, 2000],
        anchor: "tl",
        pan: true,
      },
    ],
  },
  {
    title: "Calendar + Zoom Sync",
    body: "Each booked call lands in Google Calendar with a Zoom link.",
    span: "md:col-span-4",
    layers: [
      {
        src: "/features/calendar-booking.webp",
        alt: "A June 2026 calendar with the 20th picked for a session",
        width: 1911,
        height: 2000,
        region: [236, 116, 482, 410],
        anchor: "cc",
        solo: true,
        radius: 22,
      },
    ],
  },
  {
    title: "Razorpay Checkout",
    body: "Students pick a plan and pay in one step.",
    span: "md:col-span-4",
    layers: [
      {
        src: "/features/ipu-pricing-mobile.webp",
        alt: "InterviewPrepUp plans on a phone: Starter ₹499, Monthly ₹999 and Annual ₹7,999, with what each includes",
        width: 408,
        height: 2000,
        region: [24, 262, 360, 548],
        anchor: "cc",
        solo: true,
        radius: 20,
      },
    ],
  },
  {
    title: "Razorpay + Easebuzz Gateways",
    body: "Payments from both gateways add up in one revenue view.",
    span: "md:col-span-6",
    layers: [
      {
        src: "/features/payments.webp",
        alt: "Revenue cards: ₹3,00,000 this month and ₹1,15,000 pending",
        width: 2000,
        height: 1422,
        region: [467, 212, 989, 168],
        anchor: "tl",
        fill: 1,
        solo: true,
        radius: 0,
      },
      {
        src: "/features/payments.webp",
        alt: "A table of payments with student, batch, amount, type, due date and status",
        width: 2000,
        height: 1422,
        region: [467, 490, 1500, 350],
        anchor: "bl",
        fill: 1.35,
      },
    ],
  },
  {
    title: "Role-Based Access",
    body: "Admins turn platform access on or off for each employee.",
    span: "md:col-span-6",
    layers: [
      {
        src: "/features/access-permissions.webp",
        alt: "An employee's profile with platform access set to Yes and status Active",
        width: 2000,
        height: 1914,
        region: [467, 235, 499, 459],
        anchor: "cc",
        solo: true,
        radius: 32,
      },
    ],
  },
];

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      data-nav-tone="light"
      className="relative z-10 bg-white pt-4 text-black"
    >
      {/* On the hero's edges: the same column and 16px inner margin. */}
      <div className="pg-grid mx-auto px-4">
        <motion.h2
          id="features-title"
          {...rise}
          transition={{ duration: 0.9, ease }}
          className="text-center text-[18px] leading-[24px] font-medium tracking-[-0.01em]"
        >
          What I Shipped
        </motion.h2>

        <div className="mt-8 grid gap-4 md:mt-10 md:auto-rows-[300px] md:grid-cols-12">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              {...rise}
              transition={{ duration: 0.9, ease, delay: (i % 3) * 0.06 }}
              className={`${f.span} ${f.span.includes("max-md:h-") ? "" : "max-md:h-[340px]"}`}
            >
              <Card feature={f} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
