"use client";

import { useEffect, useState } from "react";

// Types each phrase out, holds it, deletes it and moves to the next, with a
// blinking cursor. Starts once the intro has finished. With reduced motion
// it shows the first phrase and stays.
export function Typewriter({ phrases }: { phrases: string[] }) {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    let shown = phrases[0].length;
    let deleting = true;
    let timer = 0;

    const step = () => {
      const phrase = phrases[index];
      if (deleting) {
        shown -= 1;
        setText(phrase.slice(0, shown));
        if (shown <= 0) {
          deleting = false;
          index = (index + 1) % phrases.length;
        }
        timer = window.setTimeout(step, shown <= 0 ? 260 : 28);
      } else {
        shown += 1;
        setText(phrase.slice(0, shown));
        if (shown >= phrase.length) {
          deleting = true;
          timer = window.setTimeout(step, 2200);
        } else {
          timer = window.setTimeout(step, 55 + Math.random() * 40);
        }
      }
    };

    // Hold the first phrase for a moment after the intro, then begin.
    const begin = () => {
      timer = window.setTimeout(step, 2400);
    };
    if (document.documentElement.dataset.intro === "done") begin();
    else window.addEventListener("pg:intro-done", begin, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pg:intro-done", begin);
    };
  }, [phrases]);

  // Screen readers get the first phrase, not the letters changing.
  return (
    <span>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true">{text}</span>
      <span className="pg-caret" aria-hidden="true">
        |
      </span>
    </span>
  );
}
