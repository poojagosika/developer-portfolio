"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";

// Small animations laid over the feature frames, so the interface in the
// picture seems to work. Every position and size is in the frame's own
// pixels: the layer that holds them is scaled with the frame.

type Fx = { play: boolean };

// A box at a spot in the frame.
const at = (
  left: number,
  top: number,
  width: number,
  height: number,
): CSSProperties => ({ position: "absolute", left, top, width, height });

// Runs a looping timeline of steps while the card is in view, and holds the
// last step with reduced motion.
function useSteps(play: boolean, steps: number[], hold: number) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? hold : 0);
  useEffect(() => {
    if (reduce) {
      setStep(hold);
      return;
    }
    if (!play) return;
    const id = setTimeout(
      () => setStep((s) => (s + 1) % steps.length),
      steps[step],
    );
    return () => clearTimeout(id);
  }, [play, step, steps, hold, reduce]);
  return step;
}

// Installment reminder: the alert on the card pulses and a light sweeps
// across the Pay Now button.
export function ReminderFx({ play }: Fx) {
  return (
    <div className="pg-fx" data-paused={play ? undefined : ""}>
      <span
        className="pg-fx-ping rounded-full border-[3px] border-[#e5383b]"
        style={at(1284, 372, 35, 35)}
      />
      <span
        className="overflow-hidden rounded-[24px]"
        style={at(1121, 528, 322, 47)}
      >
        <span className="pg-fx-shine absolute inset-y-0 w-[90px] bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.32),transparent)]" />
      </span>
    </div>
  );
}

// WhatsApp OTP: a phone number types itself into the field, waits, then
// clears and starts again.
const PHONE = "98765 43210";
const TYPE_STEPS = [
  900,
  ...Array.from({ length: PHONE.length }, () => 110),
  1800,
];
export function OtpFx({ play }: Fx) {
  const step = useSteps(play, TYPE_STEPS, PHONE.length + 1);
  const typed = PHONE.slice(0, Math.max(0, step));
  return (
    <div className="pg-fx" data-paused={play ? undefined : ""}>
      <span
        className="flex items-center bg-white text-[19px] leading-none tracking-[0.01em]"
        style={at(902, 845, 288, 40)}
      >
        {typed ? (
          <span className="text-[#1a1a1a]">{typed}</span>
        ) : (
          <span className="text-[#9b9b9b]">XXXXX XXXXX</span>
        )}
        <span className="pg-fx-caret ml-px h-[22px] w-[1.6px] bg-[#1a1a1a]" />
      </span>
    </div>
  );
}

// Calendar: a pointer moves from today to the 20th and clicks it, and a ring
// spreads from the picked day.
export function CalendarFx({ play }: Fx) {
  return (
    <div className="pg-fx" data-paused={play ? undefined : ""}>
      <span
        className="pg-fx-click-ring rounded-[10px] border-2 border-[#ef8a22]"
        style={at(645, 377, 37, 33)}
      />
      <svg
        viewBox="0 0 24 24"
        className="pg-fx-pointer"
        style={at(546, 388, 40, 40)}
        aria-hidden="true"
      >
        <path
          d="M5 3l14 8-6.2 1.6L10 19z"
          fill="#111"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

// Role-based access: each level switch moves between None, View, Edit and
// Approve, on its own rhythm. The switch is redrawn over the one in the
// picture so its labels can change colour.
const LEVELS = [
  { label: "None", center: 1176, width: 64 },
  { label: "View", center: 1244, width: 58 },
  { label: "Edit", center: 1306, width: 50 },
  { label: "Approve", center: 1381, width: 82 },
];
const SWITCHES = [
  { top: 948, order: [0, 1, 2, 3, 2], steps: [1600, 1300, 1300, 1600, 1300] },
  { top: 1020, order: [0, 2, 1], steps: [2100, 1700, 1900] },
  { top: 1162, order: [0, 0, 1, 3], steps: [1200, 1400, 1500, 1800] },
];
function Switch({ top, order, steps, play }: (typeof SWITCHES)[number] & Fx) {
  const step = useSteps(play, steps, order.length - 1);
  const active = order[step];
  const pill = LEVELS[active];
  return (
    <span
      className="rounded-[10px] border border-[#e5e5e5] bg-[#f1f1f1]"
      style={at(1134, top, 301, 54)}
    >
      <span
        className="absolute top-[10px] h-[33px] rounded-[6px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-[left,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ left: pill.center - pill.width / 2 - 1135, width: pill.width }}
      />
      {LEVELS.map((l, i) => (
        <span
          key={l.label}
          className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-[16px] leading-none transition-colors duration-500 ${
            i === active ? "font-medium text-[#111]" : "text-[#7a7a7a]"
          }`}
          style={{ left: l.center - 1135 }}
        >
          {l.label}
        </span>
      ))}
    </span>
  );
}
export function AccessFx({ play }: Fx) {
  return (
    <div className="pg-fx">
      {SWITCHES.map((s) => (
        <Switch key={s.top} {...s} play={play} />
      ))}
    </div>
  );
}
