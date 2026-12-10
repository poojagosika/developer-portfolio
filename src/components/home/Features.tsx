"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};
const pop = {
  initial: { opacity: 0, y: 8, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -4 },
  transition: { duration: 0.45, ease },
};

// Steps a little scene forward on a timer while it is on screen, and loops.
// People who ask for less motion see the last step, standing still.
function useLoop(
  steps: number,
  ms: number,
): { ref: RefObject<HTMLDivElement | null>; step: number; inView: boolean } {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduce || !inView) return;
    const id = setInterval(() => setStep((s) => (s + 1) % steps), ms);
    return () => clearInterval(id);
  }, [inView, reduce, steps, ms]);
  return { ref, step: reduce ? steps - 1 : step, inView };
}

// A white piece of interface sitting on the card.
const panel = "rounded-lg bg-white ring-1 ring-black/[0.06]";

function Check({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 6.2 5 8.5l4.5-5" />
    </svg>
  );
}

function WhatsApp() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
      <circle cx="6" cy="6" r="6" fill="#25D366" />
      <path
        d="M4.2 3.6c.2-.2.4-.2.5 0l.5 1c.1.2 0 .3-.1.5l-.2.2c.3.6.8 1.1 1.4 1.4l.2-.2c.1-.1.3-.2.5-.1l1 .5c.2.1.2.3 0 .5-.4.5-.9.7-1.5.5C5.4 7.6 4.4 6.6 4 5.5c-.2-.6 0-1.1.2-1.9Z"
        fill="#fff"
      />
    </svg>
  );
}

// The card: the moving piece of interface on top, fading out at its foot,
// then a short technical line and the product and feature under it.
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
    <div className="flex h-full flex-col overflow-hidden bg-[#e6e6e6]">
      <div className="relative flex min-h-0 flex-1 flex-col justify-center overflow-hidden py-5 [mask-image:linear-gradient(to_bottom,#000_86%,transparent)]">
        {children}
      </div>
      <div className="px-4 pt-2 pb-4 md:px-5 md:pb-5">
        <h3 className="text-[18px] leading-[24px] tracking-[-0.01em] text-black">
          {title}
        </h3>
        <p className="mt-1 text-[12px] leading-[18px] text-black/50">{meta}</p>
      </div>
    </div>
  );
}

// A landing page in a browser window that runs off the card's right edge.
// The page scrolls down and back on its own while it is on screen.
function Browser({
  url,
  src,
  alt,
  width,
  height,
}: {
  url: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.2 });
  const [pan, setPan] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () =>
      setPan(
        Math.max(
          0,
          Math.round((el.clientWidth * height) / width - el.clientHeight),
        ),
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [width, height]);
  const style: CSSProperties | undefined = pan
    ? ({
        "--pg-pan": `-${pan}px`,
        animationDuration: `${Math.max(14, Math.round(pan / 30))}s`,
        animationPlayState: inView ? "running" : "paused",
      } as CSSProperties)
    : undefined;
  return (
    <div
      className={`${panel} absolute top-5 right-0 bottom-0 left-5 flex flex-col overflow-hidden rounded-r-none rounded-b-none md:top-6 md:left-6`}
    >
      <div className="flex h-8 shrink-0 items-center gap-3 border-b border-black/[0.06] px-3">
        <div className="flex gap-1.5" aria-hidden>
          <i className="size-2 rounded-full bg-black/10" />
          <i className="size-2 rounded-full bg-black/10" />
          <i className="size-2 rounded-full bg-black/10" />
        </div>
        <span className="rounded-full bg-black/[0.04] px-3 text-[12px] leading-[20px] text-black/50">
          {url}
        </span>
      </div>
      <div ref={box} className="relative min-h-0 flex-1 overflow-hidden">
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
    </div>
  );
}

// Video: the progress bar plays through the lesson and the chapter list
// follows it.
const CHAPTERS = [
  { t: "0:00", name: "Problem discovery" },
  { t: "4:12", name: "User interviews" },
  { t: "9:30", name: "Prioritisation" },
];
function VideoScene() {
  const { ref, step } = useLoop(9, 800);
  const progress = step / 8;
  const active = Math.min(2, Math.floor(progress * 3));
  return (
    <div
      ref={ref}
      role="img"
      aria-label="A lesson video streaming in the platform, with smart chapters that follow the playback"
      className="relative mx-5 md:mx-6 flex gap-3"
    >
      <div className="relative h-[150px] flex-[3] overflow-hidden rounded-lg bg-[#121212]">
        <span className="absolute top-2.5 left-2.5 rounded bg-white/10 px-1.5 text-[12px] leading-[18px] text-white/70">
          HLS · 1080p
        </span>
        <svg
          viewBox="0 0 12 12"
          width="12"
          height="12"
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[2.2] text-white"
        >
          <path d="M3.5 2.2v7.6L10 6z" fill="currentColor" />
        </svg>
        <div className="absolute inset-x-2.5 bottom-2.5 h-1 rounded-full bg-white/15">
          <motion.div
            className="h-full rounded-full bg-[#ef8a22]"
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.8, ease: "linear" }}
          />
          {[1 / 3, 2 / 3].map((x) => (
            <i
              key={x}
              className="absolute top-0 h-1 w-0.5 bg-[#121212]"
              style={{ left: `${x * 100}%` }}
            />
          ))}
        </div>
      </div>
      <ul className={`${panel} flex-[2] self-start p-1.5`}>
        {CHAPTERS.map((c, i) => (
          <li
            key={c.t}
            className={`flex flex-col rounded-md px-2 py-1.5 text-[12px] leading-[16px] transition-colors duration-300 ${
              i === active ? "bg-black/[0.05] text-black" : "text-black/40"
            }`}
          >
            <span className="tabular-nums opacity-60">{c.t}</span>
            {c.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Sign-in: a code arrives on WhatsApp and types itself in.
const CODE = "482913";
function OtpScene() {
  const { ref, step } = useLoop(10, 550);
  const typed = Math.max(0, Math.min(6, step - 1));
  const done = step >= 8;
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Signing in with a one-time code sent on WhatsApp"
      className="relative mx-5 md:mx-6 flex flex-col items-center gap-3"
    >
      <div
        className={`${panel} flex w-full max-w-[260px] items-center gap-2 px-3 py-2 text-[12px] leading-[18px]`}
      >
        <WhatsApp />
        <span className="text-black/50">+91</span>
        <span className="tabular-nums text-black">98765 43210</span>
      </div>
      <div className="flex gap-1.5">
        {CODE.split("").map((d, i) => (
          <div
            key={i}
            className={`${panel} flex size-9 items-center justify-center text-[16px] tabular-nums transition-shadow duration-300 ${
              i === typed && !done ? "ring-black/30" : ""
            }`}
          >
            <AnimatePresence>
              {i < typed && (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {d}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <div className="h-[22px]">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.span
              key="ok"
              {...pop}
              className="flex items-center gap-1.5 rounded-full bg-[#e3f6e8] px-2.5 text-[12px] leading-[22px] text-[#1a7f3c]"
            >
              <Check /> Signed in
            </motion.span>
          ) : step >= 1 ? (
            <motion.span
              key="sent"
              {...pop}
              className="flex items-center gap-1.5 text-[12px] leading-[22px] text-black/50"
            >
              <WhatsApp /> Code sent on WhatsApp
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Reminder: the installment comes due, a WhatsApp nudge goes out, it is paid.
function ReminderScene() {
  const { ref, step } = useLoop(5, 1300);
  const paid = step >= 3;
  return (
    <div
      ref={ref}
      role="img"
      aria-label="An installment of ₹24,000 comes due, a WhatsApp reminder goes out, and it is paid"
      className="relative mx-4 md:mx-5 flex flex-col gap-2"
    >
      <div className={`${panel} p-3`}>
        <div className="flex items-center justify-between">
          <span className="text-[12px] leading-[18px] text-black/50">
            Installment 2 of 4
          </span>
          <motion.svg
            viewBox="0 0 12 12"
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            aria-hidden="true"
            className="text-black/60"
            animate={step === 1 ? { rotate: [0, -16, 14, -10, 6, 0] } : {}}
            transition={{ duration: 0.7 }}
          >
            <path d="M3 8.5V5.5a3 3 0 0 1 6 0v3l1 1H2zM5 10.5h2" />
          </motion.svg>
        </div>
        <p className="mt-1 text-[16px] leading-[22px] tabular-nums">₹24,000</p>
        <div className="mt-2 flex items-center justify-between text-[12px] leading-[18px]">
          <span className="whitespace-nowrap text-black/50">Due Jun 19</span>
          <span
            className={`rounded-full px-2 transition-colors duration-300 ${
              paid
                ? "bg-[#e3f6e8] text-[#1a7f3c]"
                : "bg-[#fff3df] text-[#b26a00]"
            }`}
          >
            {paid ? "Paid" : "Pending"}
          </span>
        </div>
      </div>
      <AnimatePresence>
        {step >= 1 && step < 4 && (
          <motion.div
            {...pop}
            className={`${panel} flex gap-2 p-2.5 text-[12px] leading-[16px]`}
          >
            <WhatsApp />
            <span className="text-black/70">
              ₹24,000 is due June 19.{" "}
              <span className={step >= 2 ? "text-black" : "text-[#1a6fd1]"}>
                {step >= 2 ? "Paid via Razorpay" : "Pay now"}
              </span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Pricing: the selection moves through the plans, then Razorpay checks out.
const PLANS = [
  { name: "Starter", note: "10 interviews", price: "₹499" },
  { name: "Monthly", note: "Unlimited", price: "₹999" },
  { name: "Annual", note: "Unlimited", price: "₹7,999" },
];
function PricingScene() {
  const { ref, step } = useLoop(6, 1000);
  const chosen = Math.min(step, 2);
  const paying = step === 4;
  const paid = step === 5;
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Picking a plan, Starter ₹499, Monthly ₹999 or Annual ₹7,999, and paying with Razorpay"
      className="relative mx-5 md:mx-6 flex flex-col gap-1.5"
    >
      {PLANS.map((p, i) => (
        <div
          key={p.name}
          className={`${panel} flex items-center gap-2.5 px-3 py-2 text-[12px] leading-[18px] transition-shadow duration-300 ${
            i === chosen ? "ring-black/40" : ""
          }`}
        >
          <span
            className={`flex size-3 items-center justify-center rounded-full ring-1 transition-colors duration-300 ${
              i === chosen ? "bg-black ring-black" : "ring-black/25"
            }`}
          >
            {i === chosen && <i className="size-1 rounded-full bg-white" />}
          </span>
          <span className="text-black">{p.name}</span>
          <span className="text-black/40">{p.note}</span>
          <span className="ml-auto tabular-nums">{p.price}</span>
        </div>
      ))}
      <div
        className={`mt-1 flex h-9 items-center justify-center gap-1.5 rounded-lg text-[12px] transition-colors duration-300 ${
          paid ? "bg-[#e3f6e8] text-[#1a7f3c]" : "bg-black text-white"
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={paid ? "paid" : paying ? "paying" : "pay"}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-1.5"
          >
            {paid ? (
              <>
                <Check /> Payment successful
              </>
            ) : paying ? (
              "Opening Razorpay…"
            ) : (
              `Pay ${PLANS[chosen].price}`
            )}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Booking: a date and a slot get picked, and the call lands in Google
// Calendar with a Zoom link.
const SLOTS = ["1:00 PM", "2:00 PM", "3:30 PM", "6:00 PM"];
function BookingScene() {
  const { ref, step } = useLoop(6, 1000);
  // June 2026 starts on a Monday.
  const days = [null, ...Array.from({ length: 30 }, (_, i) => i + 1)];
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Booking a call: a date in June and a time slot are picked, and the call is added to Google Calendar with a Zoom link"
      className="relative mx-5 flex flex-col gap-2 md:mx-6"
    >
      <div className="flex gap-2">
        <div className={`${panel} shrink-0 p-2.5`}>
          <p className="mb-1.5 text-[12px] leading-[16px]">June 2026</p>
          <div className="grid grid-cols-7 gap-0.5 text-center text-[11px] leading-[20px] tabular-nums">
            {"SMTWTFS".split("").map((d, i) => (
              <span key={i} className="text-black/30">
                {d}
              </span>
            ))}
            {days.map((d, i) => (
              <span
                key={i}
                className={`size-5 rounded transition-colors duration-300 ${
                  d === 20 && step >= 1
                    ? "bg-[#ef8a22] text-white"
                    : d
                      ? "text-black/70"
                      : ""
                }`}
              >
                {d ?? ""}
              </span>
            ))}
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          {SLOTS.map((s, i) => (
            <motion.div
              key={s}
              initial={false}
              animate={{
                opacity: step >= 2 ? 1 : 0,
                y: step >= 2 ? 0 : 6,
              }}
              transition={{ duration: 0.35, delay: step >= 2 ? i * 0.06 : 0 }}
              className={`${panel} px-2.5 text-[12px] leading-[28px] tabular-nums transition-shadow duration-300 ${
                i === 1 && step >= 3 ? "ring-black/40" : ""
              }`}
            >
              {s}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="h-7">
        <AnimatePresence>
          {step >= 4 && (
            <motion.div
              {...pop}
              className="flex items-center gap-1.5 rounded-lg bg-[#e8f0fe] px-2.5 text-[12px] leading-[28px] text-[#1a56c4]"
            >
              <Check /> Added to Google Calendar, with a Zoom link
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Payments: this month's total counts up and payments come in through
// either gateway.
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
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v / 1000) * 1000),
    });
    return () => controls.stop();
  }, [run, to, reduce]);
  return <>₹{inr.format(value)}</>;
}
const PAYMENTS = [
  { who: "Nikhil R.", via: "Razorpay", amount: "₹30,000" },
  { who: "Sneha Y.", via: "Easebuzz", amount: "₹30,000" },
  { who: "Chandra L.", via: "Razorpay", amount: "₹1,25,000" },
];
function PaymentsScene() {
  const { ref, step, inView } = useLoop(5, 1100);
  return (
    <div
      ref={ref}
      role="img"
      aria-label="This month's revenue counting up to ₹3,00,000 as payments arrive through Razorpay and Easebuzz"
      className="relative mx-4 md:mx-5 flex flex-col gap-1.5"
    >
      <div className={`${panel} p-3`}>
        <p className="text-[12px] leading-[18px] text-black/50">This month</p>
        <p className="mt-1 text-[16px] leading-[22px] tabular-nums">
          <CountUp to={300000} run={inView} />
        </p>
      </div>
      {PAYMENTS.map((p, i) => (
        <motion.div
          key={p.who}
          initial={false}
          animate={{ opacity: step > i ? 1 : 0, y: step > i ? 0 : 6 }}
          transition={{ duration: 0.4, ease }}
          className={`${panel} flex justify-between gap-2 px-3 py-2 text-[12px] leading-[16px]`}
        >
          <span className="text-black/50">{p.via}</span>
          <span className="tabular-nums">{p.amount}</span>
        </motion.div>
      ))}
    </div>
  );
}

// Loop Chat: a student asks, the mentor is told on WhatsApp, replies from
// WhatsApp, and the reply lands back in the chat.
function ChatScene() {
  const { ref, step } = useLoop(7, 1100);
  const bubble = "max-w-[82%] rounded-lg px-3 py-2 text-[12px] leading-[16px]";
  return (
    <div
      ref={ref}
      role="img"
      aria-label="A question in Loop Chat reaches the mentor on WhatsApp, and the reply sent from WhatsApp shows up in the chat"
      className="relative mx-5 flex h-[210px] flex-col justify-end gap-1.5 md:mx-6"
    >
      <div className={`${bubble} self-end bg-[#121212] text-white`}>
        Assignment 5 closes tonight at 11:59 PM.
      </div>
      <AnimatePresence>
        {step >= 1 && (
          <motion.div {...pop} className={`${bubble} ${panel} self-start`}>
            Will marks be cut for a late submission?
          </motion.div>
        )}
        {step >= 2 && step < 4 && (
          <motion.div
            {...pop}
            className={`${panel} flex items-center gap-2 self-center px-2.5 py-1.5 text-[12px] leading-[16px] text-black/60 shadow-[0_6px_20px_rgba(0,0,0,0.08)]`}
          >
            <WhatsApp /> Sent to Abhik on WhatsApp
          </motion.div>
        )}
        {step >= 4 && (
          <motion.div
            {...pop}
            className={`${bubble} self-end bg-[#121212] text-white`}
          >
            No, you'd already submitted. The revision has its own deadline.
            <span className="mt-1 flex items-center gap-1 text-white/50">
              <WhatsApp /> Replied from WhatsApp
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Access: each feature's level slides between None, View, Edit and Approve.
const LEVELS = ["None", "View", "Edit", "Approve"];
const ACCESS = [
  "Student profiles",
  "Student invoices",
  "Initiate invoice",
  "Leave requests",
];
const PRESETS = [
  [0, 0, 0, 0],
  [2, 1, 3, 1],
  [1, 2, 0, 3],
];
function AccessScene() {
  const { ref, step } = useLoop(3, 1700);
  const levels = PRESETS[step];
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Setting an employee's access for each feature to None, View, Edit or Approve"
      className={`${panel} relative mx-5 md:mx-6 px-3 py-1`}
    >
      {ACCESS.map((name, i) => (
        <div
          key={name}
          className="flex items-center justify-between gap-2 border-b border-black/[0.06] py-2 last:border-0"
        >
          <span className="truncate text-[12px] leading-[16px]">{name}</span>
          <div className="relative grid w-[176px] shrink-0 grid-cols-4 rounded-md bg-black/[0.04] p-0.5 text-center text-[11px] leading-[20px] text-black/45">
            <motion.span
              aria-hidden
              className="absolute top-0.5 bottom-0.5 left-0.5 w-[calc((100%-4px)/4)] rounded bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
              animate={{ x: `${levels[i] * 100}%` }}
              transition={{ duration: 0.5, ease, delay: i * 0.08 }}
            />
            {LEVELS.map((l, j) => (
              <span
                key={l}
                className={`relative transition-colors duration-300 ${
                  j === levels[i] ? "text-black" : ""
                }`}
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

type Feature = {
  title: string;
  meta: string;
  span: string;
  scene: ReactNode;
};

// Two cards a row on a four-column grid: halves, then three quarters and a
// quarter, alternating sides.
const FEATURES: Feature[] = [
  {
    title: "HLS streaming, transcripts, smart chapters",
    meta: "Upivot · Video streaming",
    span: "md:col-span-2",
    scene: <VideoScene />,
  },
  {
    title: "Passwordless WhatsApp OTP login",
    meta: "Upivot · Sign-in",
    span: "md:col-span-2",
    scene: <OtpScene />,
  },
  {
    title: "Responsive, SEO-ready landing page",
    meta: "Upivot · Landing page",
    span: "md:col-span-3",
    scene: (
      <Browser
        url="upivot.in"
        src="/features/upivot-landing.webp"
        alt="The Upivot landing page, from the hero through the curriculum, comparison table and newsletter sign-up"
        width={763}
        height={2000}
      />
    ),
  },
  {
    title: "Automated installment reminders",
    meta: "Upivot · Payment reminder",
    span: "md:col-span-1",
    scene: <ReminderScene />,
  },
  {
    title: "Tiered plans with Razorpay checkout",
    meta: "InterviewPrepUp · Pricing",
    span: "md:col-span-2",
    scene: <PricingScene />,
  },
  {
    title: "Google Calendar and Zoom sync",
    meta: "Upivot · Call booking",
    span: "md:col-span-2",
    scene: <BookingScene />,
  },
  {
    title: "Razorpay and Easebuzz gateways",
    meta: "Upivot · Payments",
    span: "md:col-span-1",
    scene: <PaymentsScene />,
  },
  {
    title: "No-signup AI interview funnel",
    meta: "InterviewPrepUp · Landing page",
    span: "md:col-span-3",
    scene: (
      <Browser
        url="interviewprepup.com"
        src="/features/ipu-landing.webp"
        alt="The InterviewPrepUp landing page, from the hero and resume check through the comparison table, pricing and FAQ"
        width={510}
        height={2000}
      />
    ),
  },
  {
    title: "Two-way WhatsApp webhook sync",
    meta: "Upivot · Loop Chat",
    span: "md:col-span-2",
    scene: <ChatScene />,
  },
  {
    title: "Role-based access control",
    meta: "Upivot · Access permissions",
    span: "md:col-span-2",
    scene: <AccessScene />,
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
          className="text-center text-[24px] leading-[30px] font-bold tracking-[-0.02em] md:text-[28px] md:leading-[34px]"
        >
          What I Shipped
        </motion.h2>

        {/* The features as a bento: each card shows the feature itself,
            built in the page and moving, rather than a screenshot. */}
        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-4 [&>*]:h-[340px] md:[&>*]:h-[360px]">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              {...rise}
              transition={{ duration: 0.9, ease, delay: i % 2 ? 0.08 : 0 }}
              className={f.span}
            >
              <Card title={f.title} meta={f.meta}>
                {f.scene}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
