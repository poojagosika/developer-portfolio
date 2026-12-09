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

type Side = "left" | "right";

// The lens at each edge of the screen bends what passes under it round a
// drum: half the card's height at its inner edge, growing to 1.5 times that
// at the screen edge. Heights are in units of the pane, which is 1.6 cards
// tall, so the card itself spans 0.3125 above and below the middle.
const CARD = 0.5 / 1.6;
const half = (t: number) => CARD + 0.155 * t * t; // t: 0 inner edge, 1 screen edge
// Sideways pull toward the middle of the card, so the card looks squeezed
// as it turns away: none, and flat, at the inner edge, so nothing tears there.
const squeeze = (t: number) => 0.4 * t * t * (1 - t);

// The pane's outline, as a mask: the drum's silhouette.
function outline(side: Side) {
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const x = (i / 48) * 1000;
    const t = side === "left" ? 1 - i / 48 : i / 48;
    const h = half(t) * 1000;
    top.push(`${x.toFixed(1)} ${(500 - h).toFixed(2)}`);
    bottom.unshift(`${x.toFixed(1)} ${(500 + h).toFixed(2)}`);
  }
  const d = `M${top.join("L")}L${bottom.join("L")}Z`;
  return `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="${d}"/></svg>`,
  )}")`;
}

// The displacement map for one pane: red moves each pixel sideways, green up
// or down, 0.5 meaning stay. Every row inside the drum samples the card
// nearer the middle, which stretches the card out to the drum's outline.
function lensMap(side: Side, width: number, height: number, scale: number) {
  const cw = 96;
  const ch = 256;
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(cw, ch);
  for (let x = 0; x < cw; x++) {
    const u = (x + 0.5) / cw;
    const t = side === "left" ? 1 - u : u;
    const k = half(t) / CARD;
    const dx = squeeze(t) * width * (side === "left" ? 1 : -1);
    for (let y = 0; y < ch; y++) {
      const v = (y + 0.5) / ch;
      const dy = (v - 0.5) * (1 / k - 1) * height;
      const o = (y * cw + x) * 4;
      img.data[o] = Math.round(
        Math.min(1, Math.max(0, 0.5 + dx / scale)) * 255,
      );
      img.data[o + 1] = Math.round(
        Math.min(1, Math.max(0, 0.5 + dy / scale)) * 255,
      );
      img.data[o + 2] = 128;
      img.data[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

function Lens({ side }: { side: Side }) {
  return (
    <div aria-hidden="true" data-side={side} className="pg-lens">
      <i />
      <i />
      <i />
      <b
        className="pg-lens-bend"
        style={{ maskImage: outline(side), WebkitMaskImage: outline(side) }}
      />
      <svg width="0" height="0" className="pg-lens-defs">
        <filter
          id={`pg-lens-${side}`}
          x="0"
          y="0"
          filterUnits="userSpaceOnUse"
          primitiveUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feImage preserveAspectRatio="none" x="0" y="0" result="map" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </div>
  );
}

// Selected work, after the hero, as on saatvik.space. On wide screens the
// section pins while you scroll and the row of cards travels across it, one
// card per screen of scrolling, its neighbours peeking in at the edges. At
// each edge a lens bends the peeking card round a drum and blurs it more the
// nearer it is to the edge. A card's caption fades in as it arrives in the
// middle and out as it leaves, and its highlight draws in once it is there.
// On small screens, and with reduced motion, the cards simply stack.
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
    const slides = Array.from(track.children) as HTMLElement[];
    const caps = slides.map((s) => s.querySelector<HTMLElement>(".pg-cap"));
    let travel = 0;
    let step = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!wide.matches || !travel) return;
      const progress = Math.min(
        Math.max(-section.getBoundingClientRect().top / travel, 0),
        1,
      );
      track.style.transform = `translate3d(${-progress * travel}px,0,0)`;
      const at = progress * (slides.length - 1);
      slides.forEach((slide, i) => {
        // -1: one card to the right of the middle, 0: in it, 1: one to the left.
        const p = at - i;
        const cap = caps[i];
        let o = 1;
        if (p < 0 && i > 0) o = ramp((p + 1 - 0.15) / 0.8);
        if (p > 0 && i < slides.length - 1) o = 1 - ramp((p - 0.05) / 0.8);
        if (cap) cap.style.opacity = String(o);
        if (Math.abs(p) < 0.5) slide.dataset.at = "";
        else delete slide.dataset.at;
      });
    };

    const layout = () => {
      if (!wide.matches) {
        section.style.height = "";
        track.style.transform = "";
        caps.forEach((c) => c && (c.style.opacity = ""));
        slides.forEach((s) => delete s.dataset.at);
        travel = 0;
        return;
      }
      step =
        slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : 0;
      travel = (slides.length - 1) * step;
      section.style.height = `${window.innerHeight + travel}px`;
      // Fit each lens's map to its pane.
      section.querySelectorAll<HTMLElement>(".pg-lens").forEach((pane) => {
        const side = pane.dataset.side as Side;
        const { width, height } = pane.getBoundingClientRect();
        const filter = pane.querySelector("filter");
        const image = pane.querySelector("feImage");
        const map = pane.querySelector("feDisplacementMap");
        if (!filter || !image || !map || !width) return;
        const scale = height * 0.4;
        for (const el of [filter, image]) {
          el.setAttribute("width", String(width + 6));
          el.setAttribute("height", String(height + 6));
        }
        image.setAttribute("href", lensMap(side, width + 6, height + 6, scale));
        map.setAttribute("scale", String(scale));
      });
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    layout();
    document.fonts?.ready.then(layout);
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
        <div className="pg-projects-win">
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
                    className="pg-project-img w-full object-cover object-top transition-[scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </a>
                <div className="pg-cap mt-4 grid gap-3 md:grid-cols-[2fr_3fr] md:gap-8">
                  <div>
                    <p className="flex items-center gap-2 text-[14px] leading-[20px]">
                      {project.logo && (
                        <img
                          src={project.logo}
                          alt=""
                          width="18"
                          height="18"
                          className="rounded"
                        />
                      )}
                      {project.name}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md bg-white/[0.07] px-2 py-1 text-[11px] leading-none text-white/60"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-[12px] leading-[18px] text-white/65">
                    {project.before}
                    <mark className="pg-hl">{project.highlight}</mark>
                    {project.after}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <Lens side="left" />
          <Lens side="right" />
        </div>
      </div>
    </section>
  );
}

// 0 below 0, 1 above 1, eased in and out between.
function ramp(x: number) {
  const t = Math.min(Math.max(x, 0), 1);
  return t * t * (3 - 2 * t);
}
