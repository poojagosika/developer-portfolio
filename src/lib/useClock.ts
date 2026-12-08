"use client";

import { useEffect, useState } from "react";

// The current time, as "17:08" (or "17:08:42" with seconds), in the given
// time zone, or on the visitor's own clock when none is given. Updates on
// its own: every second when showing seconds, otherwise every 15 seconds.
export function useClock(timeZone?: string, { seconds = false } = {}) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      ...(seconds ? { second: "2-digit" } : {}),
      timeZone,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, seconds ? 1000 : 15_000);
    return () => window.clearInterval(id);
  }, [timeZone, seconds]);

  return time;
}
