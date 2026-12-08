"use client";

import { useEffect, useRef } from "react";

type Project = {
  name: string;
  logo?: string;
  href: string;
  image: string;
  alt: string;
  tags: string[];
  // The sentence under the card, split around the phrase that gets the
  // highlight.
  before: string;
  highlight: string;
  after: string;
};

// Her two live products, from her resume.
const PROJECTS: Project[] = [
  {
    name: "InterviewPrepUp",
    href: "https://interviewprepup.com",
    image: "/work/interviewprepup.png",
    alt: "InterviewPrepUp: practise with AI interviews and get hired as an AI PM",
    tags: ["AI", "Real-time voice", "Shipped"],
    before: "I launched ",
    highlight: "an AI interviewer for PM roles",
    after:
      " that asks follow-ups and scores 5 competencies, built on 3,000+ real MAANG interviews.",
  },
  {
    name: "Upivot",
    logo: "/logos/upivot.png",
    href: "https://upivot.in",
    image: "/work/upivot.png",
    alt: "Upivot: the platform behind a PM career program, built by an ex-Amazon senior PM",
    tags: ["Sole engineer", "EdTech", "Shipped"],
    before: "As ",
    highlight: "the only engineer",
    after:
      ", I built the platform behind a PM career program with a 37% placement rate, now used by 100+ product managers.",
  },
];

// Selected work, after the hero, as on saatvik.space. On wide screens the
// section pins to the screen while you scroll, and the cards travel across
// it from right to left; a card tilts away and softens as it nears either
// edge, as if the row were bent round a drum, and its highlight draws in
// once it reaches the middle. On small screens, and with reduced motion,
// the cards simply stack.
export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const wide = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    const cards = Array.from(track.children) as HTMLElement[];
    let frame = 0;

    const layout = () => {
      if (!wide.matches) {
        section.style.height = "";
        track.style.transform = "";
        cards.forEach((card) => {
          card.style.transform = "";
          card.style.filter = "";
          card.style.opacity = "";
          card.dataset.at = "";
        });
        return;
      }
      // One screen of scrolling per card after the first.
      const travel = track.scrollWidth - window.innerWidth;
      section.style.height = `${window.innerHeight + travel}px`;
      update();
    };

    const update = () => {
      frame = 0;
      if (!wide.matches) return;
      const travel = track.scrollWidth - window.innerWidth;
      const top = section.getBoundingClientRect().top;
      const progress = Math.min(Math.max(-top / travel, 0), 1);
      track.style.transform = `translate3d(${-progress * travel}px,0,0)`;

      const mid = window.innerWidth / 2;
      cards.forEach((card) => {
        const box = card.getBoundingClientRect();
        // -1 at the left edge of the screen, 0 in the middle, 1 at the right.
        const d = Math.max(
          -1.4,
          Math.min(1.4, (box.left + box.width / 2 - mid) / mid),
        );
        const a = Math.abs(d);
        card.style.transform = `rotateY(${-d * 18}deg) translateZ(${-a * 110}px)`;
        card.style.filter =
          a > 0.05 ? `blur(${Math.max(0, a - 0.6) * 3}px)` : "";
        card.style.opacity = String(1 - Math.max(0, a - 0.6) * 0.6);
        card.dataset.at = a < 0.35 ? "true" : "";
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    layout();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    wide.addEventListener("change", layout);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      wide.removeEventListener("change", layout);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-title"
      className="pg-projects relative z-10"
    >
      <h2 id="work-title" className="sr-only">
        Selected work
      </h2>
      <div className="pg-projects-pin">
        <ul ref={trackRef} className="pg-projects-track">
          {PROJECTS.map((project) => (
            <li key={project.name} className="pg-project">
              <a
                href={project.href}
                target="_blank"
                rel="noopener"
                className="group block overflow-hidden rounded-xl bg-[#0f0f0f]"
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  className="aspect-[1200/630] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
              </a>
              <div className="mt-5 grid gap-4 md:grid-cols-[2fr_3fr] md:gap-8">
                <div>
                  <p className="flex items-center gap-2 text-[18px] font-medium tracking-[-0.01em]">
                    {project.logo && (
                      <img
                        src={project.logo}
                        alt=""
                        width="22"
                        height="22"
                        className="rounded-md"
                      />
                    )}
                    {project.name}
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md bg-white/[0.07] px-2 py-0.5 text-[12px] text-white/60"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-[14px] leading-[22px] text-white/65">
                  {project.before}
                  <mark className="pg-hl">{project.highlight}</mark>
                  {project.after}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
