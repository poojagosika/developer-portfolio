"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";

// The first screen: the hero, then the logos, with a gap above each. The
// gaps take the screen's spare height so the work starts no lower than 90%
// of the screen, and each stops at 120px, so on tall screens more of the
// work shows. CSS does the sums; this only measures how tall the hero and
// logos are (they change with the screen's width) and passes it on.
export function FirstScreen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const parts = Array.from(box.children).filter(
      (el) => !el.classList.contains("pg-gap"),
    ) as HTMLElement[];
    const measure = () => {
      const content = parts.reduce((sum, el) => sum + el.offsetHeight, 0);
      box.style.setProperty("--pg-content", `${content}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    parts.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="pg-first">
      {Children.toArray(children).flatMap((child, i) => [
        <div key={`gap-${i}`} className="pg-gap" aria-hidden="true" />,
        child,
      ])}
    </div>
  );
}
