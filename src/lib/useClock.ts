"use client";

import { useEffect, useState } from "react";

// The current time, as "17:08", in the given time zone, or on the visitor's
// own clock when none is given. Updates on its own.
export function useClock(timeZone?: string) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return time;
}
