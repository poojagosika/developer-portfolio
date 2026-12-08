"use client";

import { useEffect, useState } from "react";
import { telugu } from "@/app/home/fonts";

const HOLD = 1000; // how long each word stays before switching, in ms
const SWITCH = 600; // the switch itself, matching .pg-swap-* in globals.css

// "based in Hyderabad", where the city keeps switching between English and
// Telugu (హైదరాబాద్): one word rises out through a blur as the other rises
// in. It starts a second after the intro ends. Both words share one grid
// cell and one baseline, so the line never shifts. With reduced motion it
// stays in English.
export function BasedIn() {
  const [inTelugu, setInTelugu] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let interval = 0;
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => {
        setInTelugu(true);
        interval = window.setInterval(
          () => setInTelugu((t) => !t),
          HOLD + SWITCH,
        );
      }, HOLD);
    };
    if (document.documentElement.dataset.intro === "done") start();
    else window.addEventListener("pg:intro-done", start, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
      window.removeEventListener("pg:intro-done", start);
    };
  }, []);

  return (
    <span className="inline-flex items-baseline gap-[0.5em]">
      <span>based in</span>
      <span
        className="pg-swap inline-grid items-baseline"
        data-on={inTelugu || undefined}
      >
        <span
          className="pg-swap-from col-start-1 row-start-1"
          aria-hidden={inTelugu}
        >
          hyderabad
        </span>
        <span
          lang="te"
          aria-hidden={!inTelugu}
          className={`pg-swap-to col-start-1 row-start-1 ${telugu.className} text-[15px] tracking-normal normal-case`}
        >
          హైదరాబాద్
        </span>
      </span>
    </span>
  );
}
