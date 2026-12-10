"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

// One frame from the designs, placed so the part that shows the feature
// (its region, in the frame's own pixels) sits in a corner of the card.
// The rest of the frame runs on past the card's edges, where it is blurred.
type Anchor = `${"t" | "c" | "b"}${"l" | "c" | "r"}`;
type Layer = {
  src: string;
  alt: string;
  width: number;
  height: number;
  // [left, top, width, height] of the part to show, in the frame's pixels.
  region: [number, number, number, number];
  anchor: Anchor;
  // How much of the card's width the region takes.
  fill?: number;
  // Gap between the region and the card's edge, in CSS pixels.
  inset?: number;
  // Scroll down the whole frame and back, for full landing pages.
  pan?: boolean;
  // Lift the frame off the card with a soft shadow and rounded corners.
  float?: boolean;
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
    fill = 0.9,
    inset = 20,
    pan,
    float,
  } = layer;
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [place, setPlace] = useState<{
    w: number;
    x: number;
    y: number;
    pan: number;
  } | null>(null);

  useEffect(() => {
    const el = box.current?.parentElement;
    if (!el) return;
    const measure = () => {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const [rx, ry, rw, rh] = region;
      const s = pan
        ? (W - inset) / rw
        : Math.min((W * fill) / rw, (H - inset * 2) / rh);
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
        w: width * s,
        x: left - rx * s,
        y: top - ry * s,
        pan: pan ? Math.max(0, height * s + top - H) : 0,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [region, anchor, fill, inset, pan, width, height]);

  const panStyle: CSSProperties | undefined =
    place?.pan && !reduce
      ? ({
          "--pg-pan": `-${place.pan}px`,
          animationDuration: `${Math.max(16, Math.round(place.pan / 28))}s`,
          animationPlayState: inView ? "running" : "paused",
        } as CSSProperties)
      : undefined;

  return (
    <motion.div
      ref={box}
      className="absolute"
      style={
        place
          ? { left: place.x, top: place.y, width: place.w }
          : { visibility: "hidden" }
      }
      initial={{ opacity: 0, scale: 1.04 }}
      animate={inView || reduce ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1.1, ease, delay: 0.1 + index * 0.15 }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={`block h-auto w-full ${pan ? "pg-pan" : ""} ${
          float
            ? "rounded-xl shadow-[0_18px_50px_rgba(0,0,0,0.14)] ring-1 ring-black/5"
            : ""
        }`}
        style={panStyle}
      />
    </motion.div>
  );
}

// The card: the frames on top, blurred where they run off the card, then a
// short technical title and a line or two on what it does.
function Card({
  title,
  body,
  layers,
}: {
  title: string;
  body: string;
  layers: Layer[];
}) {
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.3 });
  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#f4f4f4]">
      <div ref={stage} className="relative min-h-0 flex-1 overflow-hidden">
        {layers.map((layer, i) => (
          <Frame key={layer.src} layer={layer} index={i} inView={inView} />
        ))}
        <i aria-hidden className="pg-edge pg-edge-t" />
        <i aria-hidden className="pg-edge pg-edge-r" />
        <i aria-hidden className="pg-edge pg-edge-b" />
        <i aria-hidden className="pg-edge pg-edge-l" />
      </div>
      <div className="p-4">
        <h3 className="text-[18px] leading-[24px] font-medium tracking-[-0.01em] text-black">
          {title}
        </h3>
        <p className="mt-1 max-w-[46ch] text-[14px] leading-[20px] text-black/55">
          {body}
        </p>
      </div>
    </div>
  );
}

type Feature = {
  title: string;
  body: string;
  span: string;
  layers: Layer[];
};

// Two cards a row on a twelve-column grid: halves, then a wide and a narrow
// card, the narrow one swapping sides.
const FEATURES: Feature[] = [
  {
    title: "HLS video streaming",
    body: "Uploaded and Loom videos play inside the platform, with transcripts and smart chapters.",
    span: "md:col-span-6",
    layers: [
      {
        src: "/features/video-streaming.webp",
        alt: "A lecture recording page in Upivot: the video player, its summary and downloadable resources",
        width: 1440,
        height: 1024,
        region: [330, 95, 640, 520],
        anchor: "tl",
      },
    ],
  },
  {
    title: "WhatsApp OTP login",
    body: "Students sign in with a code sent to their WhatsApp. No passwords to forget.",
    span: "md:col-span-6",
    layers: [
      {
        src: "/features/whatsapp-otp.webp",
        alt: "The Upivot sign-in card: continue with Google, or enter a phone number for a WhatsApp code",
        width: 2000,
        height: 1422,
        region: [740, 410, 520, 600],
        anchor: "cc",
        fill: 0.92,
      },
    ],
  },
  {
    title: "SEO-ready landing page",
    body: "Upivot's public site: responsive, quick to load and built to be found in search.",
    span: "md:col-span-7",
    layers: [
      {
        src: "/features/upivot-landing.webp",
        alt: "The Upivot landing page, from the hero through the curriculum, comparison table and newsletter sign-up",
        width: 763,
        height: 2000,
        region: [0, 0, 763, 2000],
        anchor: "tl",
        pan: true,
        float: true,
      },
    ],
  },
  {
    title: "Installment reminders",
    body: "Scheduled jobs remind students before each payment is due.",
    span: "md:col-span-5",
    layers: [
      {
        src: "/features/payment-reminder.webp",
        alt: "A payment reminder on the student dashboard: ₹24,000 due June 19, 2026, with a Pay Now button",
        width: 1494,
        height: 2000,
        region: [1090, 240, 385, 365],
        anchor: "cr",
      },
    ],
  },
  {
    title: "Razorpay checkout",
    body: "Three InterviewPrepUp plans, paid for in one step on desktop or phone.",
    span: "md:col-span-6",
    layers: [
      {
        src: "/features/ipu-pricing-desktop.webp",
        alt: "InterviewPrepUp pricing on desktop: Starter ₹499, Monthly ₹999 and Annual ₹7,999",
        width: 2000,
        height: 1960,
        region: [770, 370, 900, 740],
        anchor: "tl",
        fill: 0.95,
      },
      {
        src: "/features/ipu-pricing-mobile.webp",
        alt: "The same pricing page on a phone",
        width: 408,
        height: 2000,
        region: [0, 0, 408, 900],
        anchor: "tr",
        fill: 0.34,
        inset: 28,
        float: true,
      },
    ],
  },
  {
    title: "Google Calendar + Zoom sync",
    body: "A booked call lands in both calendars with a Zoom link attached.",
    span: "md:col-span-6",
    layers: [
      {
        src: "/features/calendar-booking.webp",
        alt: "Session booking: a June calendar, time slots with Abhik Chowdhury, and the week's live sessions",
        width: 1911,
        height: 2000,
        region: [235, 110, 520, 560],
        anchor: "tl",
      },
    ],
  },
  {
    title: "Razorpay + Easebuzz",
    body: "Two payment gateways feed one view of revenue, installments and status.",
    span: "md:col-span-5",
    layers: [
      {
        src: "/features/payments.webp",
        alt: "The payments page: this month's revenue, pending and overdue totals, and a table of payments with status",
        width: 2000,
        height: 1422,
        region: [460, 120, 620, 740],
        anchor: "tl",
      },
    ],
  },
  {
    title: "No-signup AI funnel",
    body: "InterviewPrepUp lets people check their resume against a job description before they sign up.",
    span: "md:col-span-7",
    layers: [
      {
        src: "/features/ipu-landing.webp",
        alt: "The InterviewPrepUp landing page, from the hero and resume check through the comparison table, pricing and FAQ",
        width: 510,
        height: 2000,
        region: [0, 0, 510, 2000],
        anchor: "tl",
        pan: true,
        float: true,
      },
    ],
  },
  {
    title: "WhatsApp webhook sync",
    body: "Loop Chat messages reach Abhik on WhatsApp, and his replies come back into the chat.",
    span: "md:col-span-6",
    layers: [
      {
        src: "/features/loop-chat.webp",
        alt: "Loop Chat: a class group chat with a reminder, a student's question and replies",
        width: 2000,
        height: 1422,
        region: [1020, 690, 840, 600],
        anchor: "cl",
        fill: 0.95,
      },
    ],
  },
  {
    title: "Role-based access",
    body: "Admins set each employee's access per feature: none, view, edit or approve.",
    span: "md:col-span-6",
    layers: [
      {
        src: "/features/access-permissions.webp",
        alt: "Access settings for an employee: each feature set to None, View, Edit or Approve",
        width: 2000,
        height: 1914,
        region: [470, 780, 960, 560],
        anchor: "tl",
        fill: 1.15,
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

        {/* The features as a bento: each card zooms into the part of the
            design that shows the feature. */}
        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-12 [&>*]:h-[420px] md:[&>*]:h-[440px]">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              {...rise}
              transition={{ duration: 0.9, ease, delay: i % 2 ? 0.08 : 0 }}
              className={f.span}
            >
              <Card title={f.title} body={f.body} layers={f.layers} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
