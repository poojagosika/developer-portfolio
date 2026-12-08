"use client";

import { useEffect, useState, type Ref } from "react";
import { Logo } from "@/components/Logo";
import { person } from "@/data/site";

const LEFT = [
  { label: "home", href: "/home/" },
  { label: "about", href: "#about" },
];
const CENTRE = [
  { label: "work", href: "#work" },
  { label: "open source", href: "#open-source" },
  { label: "experience", href: "#experience" },
];
const EMAIL = { label: "email", href: `mailto:${person.email}` };
const ALL = [...LEFT, ...CENTRE, EMAIL];

export const NAV_LOGO_SIZE = 24;

// The nav: the PG mark and two words on the left, the sections in the
// middle, email on the right, in small lowercase. It is white with a
// difference blend, so it inverts over whatever scrolls under it. It slides
// away while you scroll down and comes back as soon as you scroll up.
// Hovering a word dims the others. On small screens the words fold into a
// menu under the current page's name.
export function Nav({
  logoRef,
  logoVisible = true,
}: {
  logoRef?: Ref<HTMLAnchorElement>;
  logoVisible?: boolean;
}) {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (hidden) setOpen(false);
  }, [hidden]);

  return (
    <>
      <nav
        aria-label="Main"
        data-hidden={hidden || undefined}
        className="pg-nav fixed inset-x-0 top-0 z-40 text-white mix-blend-difference"
      >
        <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center px-[clamp(16px,3.6vw,52px)] text-xs leading-none md:h-[60px]">
          <ul className="flex items-center gap-6">
            <li>
              <a
                ref={logoRef}
                href="/home/"
                aria-label="Pooja Gosika, home"
                className="block"
                style={{ opacity: logoVisible ? 1 : 0 }}
              >
                <Logo size={NAV_LOGO_SIZE} />
              </a>
            </li>
            {LEFT.map((link, i) => (
              <li
                key={link.href}
                className={`max-md:hidden ${i === 1 ? "ml-6" : ""}`}
              >
                <a className="pg-nav-word" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ul className="flex items-center gap-9 max-md:hidden">
            {CENTRE.map((link) => (
              <li key={link.href}>
                <a className="pg-nav-word" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="flex items-center gap-1 text-sm md:hidden"
            aria-expanded={open}
            aria-controls="pg-nav-menu"
            onClick={() => setOpen((o) => !o)}
          >
            home
            <svg
              viewBox="0 0 256 256"
              width="12"
              height="12"
              fill="currentColor"
              aria-hidden="true"
              className="transition-[rotate] duration-300"
              style={{ rotate: open ? "180deg" : "0deg" }}
            >
              <path d="M213.66 101.66l-80 80a8 8 0 0 1-11.32 0l-80-80a8 8 0 0 1 11.32-11.32L128 164.69l74.34-74.35a8 8 0 0 1 11.32 11.32Z" />
            </svg>
          </button>

          <ul className="flex items-center justify-end gap-6">
            <li>
              <a className="pg-nav-word" href={EMAIL.href}>
                {EMAIL.label}
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* The small-screen menu sits outside the blended nav: a black panel
          under a difference blend would vanish. */}
      <div
        id="pg-nav-menu"
        data-open={open || undefined}
        className="pg-nav-menu fixed inset-x-0 top-14 z-40 flex flex-col gap-3 bg-black px-4 pt-4 pb-8 md:hidden"
      >
        {ALL.map((link) => (
          <a
            key={link.href}
            href={link.href}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="text-[32px] leading-none tracking-tight text-white"
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
