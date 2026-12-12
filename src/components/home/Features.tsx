"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { AccessFx, CalendarFx, OtpFx, ReminderFx } from "./FeatureFx";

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
  // Scroll down the whole frame and back, for full landing pages. The page
  // runs off the card's right edge and floats with a soft shadow.
  pan?: boolean;
  // Size the region by the card's width alone, so it runs off the bottom.
  fitWidth?: boolean;
  // An animation laid over the frame, in the frame's own pixels.
  fx?: (play: boolean) => ReactNode;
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
    fitWidth,
    fx,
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
        ? (W - inset) / rw
        : fitWidth
          ? ((W - inset * 2) * fill) / rw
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
  }, [region, anchor, fill, inset, pan, fitWidth, width, height]);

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
        className={`block h-auto max-w-none ${
          pan
            ? "pg-pan rounded-xl shadow-[0_18px_50px_rgba(0,0,0,0.14)] ring-1 ring-black/5"
            : ""
        } ${solo ? "absolute" : "w-full"}`}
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
      {fx && place && (
        <div
          aria-hidden
          className="pointer-events-none absolute origin-top-left"
          style={{
            left: solo ? -rx * place.s : 0,
            top: solo ? -ry * place.s : 0,
            width,
            height,
            transform: `scale(${place.s})`,
          }}
        >
          {fx(inView)}
        </div>
      )}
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
      <div className="px-2.5 py-3 sm:p-4">
        <h3 className="text-[13px] leading-[18px] font-medium tracking-[-0.02em] text-black sm:text-[16px] sm:leading-[22px] sm:tracking-[-0.01em]">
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
  // Grid placement. On phones each row is split so both titles fit on one
  // line where they can; from 640px up, the desktop bento.
  span: string;
  layers: Layer[];
};

const OTP = "/features/whatsapp-otp.webp";

// A bento on a twelve-column grid, five rows of 300px. The rows swap
// between a wide and a narrow card, so the two landing pages sit in wide
// cards on opposite sides, and end on two halves.
const FEATURES: Feature[] = [
  {
    title: "SEO-Ready Landing Page",
    body: "Meta tags, structured data and sitemaps tuned for Core Web Vitals",
    span: "col-span-6 sm:col-span-7",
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
    title: "Installment Reminders",
    body: "Auto reminders before each payment is due",
    span: "col-span-6 sm:col-span-5",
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
        fx: (play) => <ReminderFx play={play} />,
      },
    ],
  },
  {
    title: "WhatsApp OTP Login",
    body: "One-time sign-in codes sent over WhatsApp",
    span: "col-span-7 sm:col-span-5",
    layers: [
      {
        src: OTP,
        alt: "The Upivot sign-in card: continue with Google, or enter a phone number for a WhatsApp code",
        width: 2000,
        height: 1422,
        region: [750, 418, 500, 585],
        anchor: "cc",
        fill: 0.92,
        fx: (play) => <OtpFx play={play} />,
      },
    ],
  },
  {
    title: "HLS Video Streaming",
    body: "Course and Loom videos stream from S3 with Whisper transcripts",
    span: "col-span-5 sm:col-span-7",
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
    title: "No-Signup AI Funnel",
    body: "Resume parsing and JD match scoring with no account needed",
    span: "col-span-5 sm:col-span-7",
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
    title: "Tiered Subscription Plans",
    body: "Razorpay Subscriptions handle recurring billing",
    span: "col-span-7 sm:col-span-5",
    layers: [
      {
        src: "/features/ipu-pricing-mobile.webp",
        alt: "InterviewPrepUp plans on a phone: Starter ₹499, Monthly ₹999 and Annual ₹7,999, with what each includes",
        width: 408,
        height: 2000,
        region: [24, 262, 360, 560],
        anchor: "tc",
        fitWidth: true,
        fill: 1,
      },
    ],
  },
  {
    title: "Calendar + Zoom Sync",
    body: "Zoom and Google Calendar APIs book each call",
    span: "col-span-6 sm:col-span-5",
    layers: [
      {
        src: "/features/calendar-booking.webp",
        alt: "A June 2026 calendar with the 20th picked for a session",
        width: 1911,
        height: 2000,
        region: [248, 124, 460, 420],
        anchor: "cc",
        solo: true,
        fill: 1,
        radius: 16,
        fx: (play) => <CalendarFx play={play} />,
      },
    ],
  },
  {
    title: "WhatsApp Webhook Sync",
    body: "WebSocket chat mirrored to WhatsApp via webhook",
    span: "col-span-6 sm:col-span-7",
    layers: [
      {
        src: "/features/loop-chat.webp",
        alt: "Upivot Community: a group chat with a reminder about Assignment 5, a student's question and replies",
        width: 1440,
        height: 1024,
        region: [760, 500, 600, 410],
        anchor: "tc",
        fitWidth: true,
        fill: 1,
      },
    ],
  },
  {
    title: "Razorpay + Easebuzz Gateways",
    body: "Webhooks from both gateways reconcile into one view",
    span: "col-span-7 sm:col-span-6",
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
    body: "Per-feature RBAC with view, edit and approve levels",
    span: "col-span-5 sm:col-span-6",
    layers: [
      {
        src: "/features/access-permissions.webp",
        alt: "The Access tab of an employee's profile: each feature set to None, View, Edit or Approve, for all records or their own",
        width: 2000,
        height: 1914,
        region: [488, 712, 960, 540],
        anchor: "tl",
        fill: 0.98,
        fx: (play) => <AccessFx play={play} />,
      },
    ],
  },
];

// The grid is split in two so the numbers can sit between: the first two rows
// lead in under the heading, the rest follow the numbers.
const SPLIT = 4;

function Grid({ items }: { items: Feature[] }) {
  return (
    <div className="grid auto-rows-[200px] grid-cols-12 gap-2 sm:auto-rows-[240px] sm:gap-4 md:auto-rows-[300px]">
      {items.map((f, i) => (
        <motion.div
          key={f.title}
          {...rise}
          transition={{ duration: 0.9, ease, delay: (i % 3) * 0.06 }}
          className={f.span}
        >
          <Card feature={f} />
        </motion.div>
      ))}
    </div>
  );
}

export function Features({ part }: { part: "first" | "rest" }) {
  if (part === "rest")
    return (
      <section
        aria-label="What I Shipped, continued"
        data-nav-tone="light"
        className="relative z-10 bg-white pb-20 text-black md:pb-[clamp(96px,14svh,160px)]"
      >
        <div className="pg-grid mx-auto px-4">
          <Grid items={FEATURES.slice(SPLIT)} />
        </div>
      </section>
    );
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
        <div className="mt-6 md:mt-10">
          <Grid items={FEATURES.slice(0, SPLIT)} />
        </div>
      </div>
    </section>
  );
}
