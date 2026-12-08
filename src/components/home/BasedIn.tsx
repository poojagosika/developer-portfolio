"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { telugu } from "@/app/home/fonts";

const HOLD = 1000; // how long each spelling stays, in ms

// Hyderabad in each script, one entry per character slot. Telugu letters
// are split into whole syllables (a consonant with its vowel sign), so a
// slot never shows half a letter.
const EN = Array.from("hyderabad");
const TE = segment("హైదరాబాద్");
const SLOTS = Math.max(EN.length, TE.length);
// Letters a slot spins past on its way, like a combination lock's dial.
const SPIN_EN = Array.from("abcdefghkmnprstuvwxyz");
const SPIN_TE = ["క", "మ", "ల", "స", "న", "ప", "వ", "త", "గ", "ర"];

function segment(text: string) {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter("te", { granularity: "grapheme" });
    return Array.from(seg.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}
const isTelugu = (ch: string) => /[ఀ-౿]/.test(ch);
const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

type Turn = { n: number; from: string[]; to: string[]; spin: string[][] };

// "based in Hyderabad". A second after the intro ends the city starts
// switching between English and Telugu, back and forth: each character slot
// spins up through two random letters and lands on the next spelling's
// letter, the slots one after another from the left, like the dials of a
// combination lock. Each slot's width eases to its new letter. Ordinary
// spaces sit between the words, so the spacing is even. With reduced motion
// it stays in English.
export function BasedIn() {
  const [turn, setTurn] = useState<Turn>({
    n: 0,
    from: pad(EN),
    to: pad(EN),
    spin: [],
  });
  const [widths, setWidths] = useState<Record<string, number>>({});
  const measureRef = useRef<HTMLSpanElement>(null);

  // Measure every letter that can land in a slot, once the fonts are in.
  useLayoutEffect(() => {
    const measure = () => {
      const box = measureRef.current;
      if (!box) return;
      const next: Record<string, number> = { "": 0 };
      box.querySelectorAll<HTMLElement>("[data-g]").forEach((el) => {
        next[el.dataset.g!] = el.getBoundingClientRect().width;
      });
      setWidths(next);
    };
    measure();
    document.fonts?.ready.then(measure);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let english = true;
    const flip = () => {
      english = !english;
      setTurn((t) => ({
        n: t.n + 1,
        from: t.to,
        to: pad(english ? EN : TE),
        spin: Array.from({ length: SLOTS }, () => [
          pick(SPIN_EN),
          pick(SPIN_TE),
        ]),
      }));
      // Each turn takes the roll plus the stagger, then holds.
      timer = window.setTimeout(flip, HOLD + 600 + SLOTS * 45);
    };
    const start = () => {
      timer = window.setTimeout(flip, HOLD);
    };
    if (document.documentElement.dataset.intro === "done") start();
    else window.addEventListener("pg:intro-done", start, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pg:intro-done", start);
    };
  }, []);

  const measured = Object.keys(widths).length > 0;

  return (
    <span className="pg-lock">
      <span className="sr-only">based in Hyderabad</span>
      <span aria-hidden="true">
        based in{" "}
        {turn.to.map((ch, i) => {
          const column =
            turn.n === 0 ? [ch] : [turn.from[i], ...turn.spin[i], ch];
          return (
            <span
              key={i}
              className="pg-lock-slot"
              style={{
                width: measured ? (widths[ch] ?? 0) : undefined,
                transitionDelay: `${i * 45}ms`,
              }}
            >
              <span
                key={turn.n}
                className={
                  turn.n === 0 ? "pg-lock-col" : "pg-lock-col pg-lock-roll"
                }
                style={
                  {
                    "--rows": column.length - 1,
                    animationDelay: `${i * 45}ms`,
                  } as React.CSSProperties
                }
              >
                {column.map((g, j) => (
                  <Glyph key={j} g={g} />
                ))}
              </span>
            </span>
          );
        })}
      </span>
      {/* Every letter that can land in a slot, laid out unseen to measure. */}
      <span ref={measureRef} className="pg-lock-measure" aria-hidden="true">
        {[...new Set([...EN, ...TE])].map((g) => (
          <span key={g} data-g={g}>
            <Glyph g={g} />
          </span>
        ))}
      </span>
    </span>
  );
}

function pad(letters: string[]) {
  return Array.from({ length: SLOTS }, (_, i) => letters[i] ?? "");
}

function Glyph({ g }: { g: string }) {
  if (isTelugu(g)) {
    return (
      <span lang="te" className={`pg-lock-te ${telugu.className}`}>
        {g}
      </span>
    );
  }
  return <span className="pg-lock-en">{g || "​"}</span>;
}
