"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { motion, useInView } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

// The card shell: window dots, a short technical line, the product and
// feature under it, then the frame filling the rest.
function Card({
  title,
  meta,
  children,
}: {
  title: string;
  meta: string;
  children: ReactNode;
}) {
  return (
    <div className="group flex h-full flex-col overflow-hidden bg-[#e6e6e6] p-3.5 md:p-4">
      <div className="flex gap-1.5" aria-hidden>
        <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#ff5f57]" />
        <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#febc2e]" />
        <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#28c840]" />
      </div>
      <h3 className="mt-3 text-[18px] leading-[24px] tracking-[-0.01em] text-black">
        {title}
      </h3>
      <p className="mt-1 text-[12px] leading-[18px] text-black/50">{meta}</p>
      <div className="mt-4 flex min-h-0 flex-1 gap-3">{children}</div>
    </div>
  );
}

type FrameProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
};

// A whole frame, never cropped: it fills the width of its window, and when
// it is taller than the window it scrolls down and back on its own, slowly,
// while it is on screen.
function Frame({ src, alt, width, height, className = "flex-1" }: FrameProps) {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.2 });
  const [pan, setPan] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const shown = (el.clientWidth * height) / width;
      setPan(Math.max(0, Math.round(shown - el.clientHeight)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [width, height]);

  const style: CSSProperties | undefined = pan
    ? ({
        "--pg-pan": `-${pan}px`,
        animationDuration: `${Math.max(10, Math.round(pan / 25))}s`,
        animationPlayState: inView ? "running" : "paused",
      } as CSSProperties)
    : undefined;

  return (
    <div
      ref={box}
      className={`relative min-w-0 overflow-hidden ${pan ? "" : "flex items-center"} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={`block h-auto w-full ${pan ? "pg-pan" : ""}`}
        style={style}
      />
    </div>
  );
}

type Feature = {
  title: string;
  meta: string;
  span: string;
  frames: FrameProps[];
};

// Two cards a row: three quarters and a quarter, then two halves.
const FEATURES: Feature[] = [
  {
    title: "Tiered plans with Razorpay checkout",
    meta: "InterviewPrepUp · Pricing",
    span: "md:col-span-3",
    frames: [
      {
        src: "/features/ipu-pricing-desktop.webp",
        alt: "InterviewPrepUp pricing on desktop: Starter ₹499, Monthly ₹999 and Annual ₹7,999 plans, with what each includes",
        width: 1440,
        height: 1411,
      },
      {
        src: "/features/ipu-pricing-mobile.webp",
        alt: "The same pricing page on a phone",
        width: 375,
        height: 1837,
        className: "w-[24%] shrink-0",
      },
    ],
  },
  {
    title: "Automated installment reminders",
    meta: "Upivot · Payment reminder",
    span: "md:col-span-1",
    frames: [
      {
        src: "/features/payment-reminder.webp",
        alt: "The student dashboard with a payment reminder: ₹24,000 due on June 19, 2026, with a Pay Now button",
        width: 1440,
        height: 1928,
      },
    ],
  },
  {
    title: "Passwordless WhatsApp OTP login",
    meta: "Upivot · Sign-in",
    span: "md:col-span-2",
    frames: [
      {
        src: "/features/whatsapp-otp.webp",
        alt: "The Upivot sign-in page: continue with Google, or enter a phone number for a WhatsApp code",
        width: 1440,
        height: 1024,
      },
    ],
  },
  {
    title: "Google Calendar and Zoom sync",
    meta: "Upivot · Call booking",
    span: "md:col-span-2",
    frames: [
      {
        src: "/features/calendar-booking.webp",
        alt: "Session booking: a month calendar, time slots with Abhik Chowdhury, and the week's live sessions",
        width: 1440,
        height: 1507,
      },
    ],
  },
  {
    title: "HLS streaming, transcripts, smart chapters",
    meta: "Upivot · Video streaming",
    span: "md:col-span-3",
    frames: [
      {
        src: "/features/video-streaming.webp",
        alt: "A lecture recording page: the video player, a summary and downloadable resources",
        width: 1440,
        height: 1024,
      },
    ],
  },
  {
    title: "Role-based access control",
    meta: "Upivot · Access permissions",
    span: "md:col-span-1",
    frames: [
      {
        src: "/features/access-permissions.webp",
        alt: "Access settings for an employee: each feature set to None, View, Edit or Approve",
        width: 1440,
        height: 1378,
      },
    ],
  },
  {
    title: "Razorpay and Easebuzz gateways",
    meta: "Upivot · Payments",
    span: "md:col-span-2",
    frames: [
      {
        src: "/features/payments.webp",
        alt: "The payments page: totals for the month, pending and overdue, and a table of Razorpay payments with their status",
        width: 1440,
        height: 1024,
      },
    ],
  },
  {
    title: "Two-way WhatsApp webhook sync",
    meta: "Upivot · Loop Chat",
    span: "md:col-span-2",
    frames: [
      {
        src: "/features/loop-chat.webp",
        alt: "Loop Chat: a class group chat with messages, reactions and replies",
        width: 1440,
        height: 1024,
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

        {/* The two landing pages, full width, each scrolling through the
            whole page. */}
        <div className="mt-14 grid gap-4 md:mt-20 [&>*]:h-[440px] md:[&>*]:h-[520px]">
          <motion.div {...rise} transition={{ duration: 0.9, ease }}>
            <Card
              title="Responsive, SEO-ready landing page"
              meta="Upivot · Landing page"
            >
              <Frame
                src="/features/upivot-landing.webp"
                alt="The Upivot landing page, from the hero through the curriculum, comparison table and newsletter sign-up"
                width={763}
                height={2000}
              />
            </Card>
          </motion.div>
          <motion.div {...rise} transition={{ duration: 0.9, ease }}>
            <Card
              title="No-signup AI interview funnel"
              meta="InterviewPrepUp · Landing page"
            >
              <Frame
                src="/features/ipu-landing.webp"
                alt="The InterviewPrepUp landing page, from the hero and resume check through the comparison table, pricing and FAQ"
                width={510}
                height={2000}
              />
            </Card>
          </motion.div>
        </div>

        {/* The features as a bento. */}
        <div className="mt-4 grid gap-4 md:grid-cols-4 [&>*]:h-[380px] md:[&>*]:h-[400px]">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              {...rise}
              transition={{ duration: 0.9, ease, delay: i % 2 ? 0.08 : 0 }}
              className={f.span}
            >
              <Card title={f.title} meta={f.meta}>
                {f.frames.map((frame) => (
                  <Frame key={frame.src} {...frame} />
                ))}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
