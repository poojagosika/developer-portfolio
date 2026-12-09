"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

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
  className = "",
  children,
}: {
  title: string;
  meta: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`group flex flex-col overflow-hidden bg-[#eeeeee] p-3.5 md:p-4 ${className}`}
    >
      <div className="flex gap-1.5" aria-hidden>
        <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#ff5f57]" />
        <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#febc2e]" />
        <i className="size-2 rounded-full bg-black/15 transition-colors duration-300 group-hover:bg-[#28c840]" />
      </div>
      <h3 className="mt-3 text-[18px] leading-[24px] tracking-[-0.01em] text-black">
        {title}
      </h3>
      <p className="mt-1 text-[12px] leading-[18px] text-black/50">{meta}</p>
      <div className="relative mt-4 min-h-0 flex-1 overflow-hidden bg-white ring-1 ring-black/5">
        {children}
      </div>
    </div>
  );
}

// A full landing page that scrolls inside its window as the card passes
// through the screen, top of the page as it enters, bottom as it leaves.
function ScrollPage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const position = useTransform(scrollYProgress, [0.15, 0.85], [0, 100], {
    clamp: true,
  });
  const objectPosition = useTransform(position, (v) => `50% ${v}%`);
  return (
    <div ref={ref} className="absolute inset-0">
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="size-full object-cover"
        style={{ objectPosition: reduce ? "50% 0%" : objectPosition }}
      />
    </div>
  );
}

// One frame, cropped to the part that shows the feature.
function Frame({
  src,
  alt,
  position = "50% 0%",
}: {
  src: string;
  alt: string;
  position?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="absolute inset-0 size-full object-cover"
      style={{ objectPosition: position }}
    />
  );
}

// Access permissions, rebuilt from the frame so the level pickers can move:
// each slides from None to its level once the card is in view.
const LEVELS = ["None", "View", "Edit", "Approve"];
const ACCESS = [
  { feature: "Student profiles and onboarding", level: 2 },
  { feature: "Student invoices", level: 1 },
  { feature: "Initiate invoice", level: 3 },
];

function AccessTable() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  return (
    <div
      ref={ref}
      className="absolute inset-0 overflow-hidden px-3 py-2 md:px-4"
      role="img"
      aria-label="Access settings for an employee: each feature set to None, View, Edit or Approve"
    >
      {ACCESS.map((row, i) => (
        <div
          key={row.feature}
          className="border-b border-black/5 py-2.5 last:border-0"
        >
          <p className="text-[12px] leading-[18px] text-black">{row.feature}</p>
          <div className="relative mt-1.5 grid w-full max-w-[240px] grid-cols-4 rounded-md border border-black/10 p-0.5 text-center text-[11px] leading-[22px] text-black/45">
            <motion.span
              aria-hidden
              className="absolute top-0.5 bottom-0.5 left-0.5 w-[calc((100%-4px)/4)] rounded bg-[#eeeeee]"
              initial={{ x: "0%" }}
              animate={{ x: inView || reduce ? `${row.level * 100}%` : "0%" }}
              transition={{
                duration: reduce ? 0 : 0.6,
                ease,
                delay: reduce ? 0 : 0.3 + i * 0.15,
              }}
            />
            {LEVELS.map((level, j) => (
              <span
                key={level}
                className={`relative ${j === row.level ? "text-black" : ""}`}
              >
                {level}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// The payment totals, rebuilt so they count up from 0 in view, above the
// payments table from the frame.
const TOTALS = [
  { label: "This month", value: 300000 },
  { label: "Pending", value: 115000 },
  { label: "Overdue", value: 0 },
];
const inr = new Intl.NumberFormat("en-IN");

function CountUp({ to, run }: { to: number; run: boolean }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v / 1000) * 1000),
    });
    return () => controls.stop();
  }, [run, to, reduce]);
  return <>₹{inr.format(value)}</>;
}

function PaymentsPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden p-3 md:p-4">
      <dl className="grid grid-cols-3 gap-2">
        {TOTALS.map((t) => (
          <div
            key={t.label}
            className="rounded-md border border-black/10 px-2.5 py-2"
          >
            <dt className="text-[11px] leading-[16px] text-black/50">
              {t.label}
            </dt>
            <dd className="mt-1 text-[14px] leading-[20px] tabular-nums text-black">
              <CountUp to={t.value} run={inView} />
            </dd>
          </div>
        ))}
      </dl>
      <img
        src="/features/payments-table.webp"
        alt="Payments table with students, total amounts, pending amounts and payment status"
        loading="lazy"
        className="mt-3 w-full"
      />
    </div>
  );
}

export function Features() {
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

        {/* The two landing pages, full width. */}
        <div className="mt-14 grid gap-4 md:mt-20">
          <motion.div {...rise} transition={{ duration: 0.9, ease }}>
            <Card
              title="Responsive, SEO-ready landing page"
              meta="Upivot · Landing page"
              className="h-[440px] md:h-[520px]"
            >
              <ScrollPage
                src="/features/upivot-landing.webp"
                alt="The Upivot landing page, from the hero through the curriculum, comparison table and newsletter sign-up"
              />
            </Card>
          </motion.div>
          <motion.div {...rise} transition={{ duration: 0.9, ease }}>
            <Card
              title="No-signup AI interview funnel"
              meta="InterviewPrepUp · Landing page"
              className="h-[440px] md:h-[520px]"
            >
              <ScrollPage
                src="/features/ipu-landing.webp"
                alt="The InterviewPrepUp landing page, from the hero and resume check through the comparison table, pricing and FAQ"
              />
            </Card>
          </motion.div>
        </div>

        {/* The features: a bento of two per row, the wider cell switching
            sides each row. */}
        <div className="mt-4 grid gap-4 md:grid-cols-5 [&>*]:h-[340px] md:[&>*]:h-[360px]">
          <motion.div
            {...rise}
            transition={{ duration: 0.9, ease }}
            className="md:col-span-3"
          >
            <Card
              title="Tiered plans with Razorpay checkout"
              meta="InterviewPrepUp · Pricing"
              className="h-full"
            >
              <Frame
                src="/features/ipu-pricing-desktop.webp"
                alt="InterviewPrepUp pricing on desktop: Starter ₹499, Monthly ₹999 and Annual ₹7,999 plans"
                position="50% 0%"
              />
              <img
                src="/features/ipu-pricing-mobile.webp"
                alt="The same pricing on a phone"
                loading="lazy"
                className="absolute right-3 bottom-0 w-[28%] translate-y-[12%] rounded-t-lg shadow-[0_8px_30px_rgba(0,0,0,0.18)] ring-1 ring-black/5"
              />
            </Card>
          </motion.div>
          <motion.div
            {...rise}
            transition={{ duration: 0.9, ease, delay: 0.08 }}
            className="md:col-span-2"
          >
            <Card
              title="Automated installment reminders"
              meta="Upivot · Payment reminder"
              className="h-full"
            >
              <Frame
                src="/features/payment-reminder.webp"
                alt="A payment reminder in the student dashboard: ₹24,000 due on June 19, 2026, with a Pay Now button"
                position="50% 50%"
              />
            </Card>
          </motion.div>

          <motion.div
            {...rise}
            transition={{ duration: 0.9, ease }}
            className="md:col-span-2"
          >
            <Card
              title="Passwordless WhatsApp OTP login"
              meta="Upivot · Sign-in"
              className="h-full"
            >
              <Frame
                src="/features/whatsapp-otp.webp"
                alt="The Upivot sign-in card: continue with Google, or enter a phone number for a WhatsApp code"
                position="50% 50%"
              />
            </Card>
          </motion.div>
          <motion.div
            {...rise}
            transition={{ duration: 0.9, ease, delay: 0.08 }}
            className="md:col-span-3"
          >
            <Card
              title="Google Calendar and Zoom sync"
              meta="Upivot · Call booking"
              className="h-full"
            >
              <Frame
                src="/features/calendar-booking.webp"
                alt="Session booking: a month calendar, time slots with Abhik Chowdhury, and the week's live sessions"
                position="0% 0%"
              />
            </Card>
          </motion.div>

          <motion.div
            {...rise}
            transition={{ duration: 0.9, ease }}
            className="md:col-span-3"
          >
            <Card
              title="Razorpay and Easebuzz gateways"
              meta="Upivot · Payments"
              className="h-full"
            >
              <PaymentsPanel />
            </Card>
          </motion.div>
          <motion.div
            {...rise}
            transition={{ duration: 0.9, ease, delay: 0.08 }}
            className="md:col-span-2"
          >
            <Card
              title="Role-based access control"
              meta="Upivot · Access permissions"
              className="h-full"
            >
              <AccessTable />
            </Card>
          </motion.div>

          <motion.div
            {...rise}
            transition={{ duration: 0.9, ease }}
            className="md:col-span-2"
          >
            <Card
              title="Two-way WhatsApp webhook sync"
              meta="Upivot · Loop Chat"
              className="h-full"
            >
              <Frame
                src="/features/loop-chat.webp"
                alt="Loop Chat: a class group chat with messages, reactions and replies"
                position="50% 100%"
              />
            </Card>
          </motion.div>
          <motion.div
            {...rise}
            transition={{ duration: 0.9, ease, delay: 0.08 }}
            className="md:col-span-3"
          >
            <Card
              title="HLS streaming, transcripts, smart chapters"
              meta="Upivot · Video streaming"
              className="h-full"
            >
              <Frame
                src="/features/video-streaming.webp"
                alt="A lecture recording page: the video player, a summary, and downloadable resources"
                position="0% 0%"
              />
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
