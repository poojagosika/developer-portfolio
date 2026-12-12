"use client";

import { person } from "@/data/site";
import { Logo } from "@/components/Logo";

// Where to find her.
const LINKS = [
  { label: "GitHub", href: person.links.github },
  { label: "LinkedIn", href: person.links.linkedin },
  { label: "X", href: person.links.x },
  { label: "Email", href: `mailto:${person.email}` },
  { label: "Resume", href: "/resume/" },
];

// The footer, on black: her links in brackets spread across the width, a
// line, and under it her mark on the left and the copyright on the right.
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer data-nav-tone="dark" className="relative z-10 bg-black text-white">
      <div className="pg-nav-bar mx-auto max-w-[1448px] pt-[clamp(64px,10svh,120px)] pb-8">
        <nav aria-label="Contact">
          <ul className="flex flex-wrap justify-between gap-x-4 gap-y-2 text-[12px] leading-[18px]">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener" }
                    : {})}
                  className="group inline-flex gap-2 text-white/70 transition-colors hover:text-white focus-visible:text-white"
                >
                  <span className="transition-colors group-hover:text-[#ef8a22] group-focus-visible:text-[#ef8a22]">
                    [
                  </span>
                  {l.label}
                  <span className="transition-colors group-hover:text-[#ef8a22] group-focus-visible:text-[#ef8a22]">
                    ]
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/15 pt-6 text-[12px] leading-[18px] text-white/60">
          <a
            href="#top"
            aria-label={`${person.name}, back to the top`}
            className="text-white"
          >
            <Logo size={20} />
          </a>
          <p>
            © {year} {person.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
