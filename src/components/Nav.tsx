"use client";

import { useEffect, useState, type Ref } from "react";
import { Logo } from "@/components/Logo";
import { useClock } from "@/lib/useClock";

type Link = { label: string; href: string; external?: boolean };

// About her, as its own page (app/about).
const ABOUT: Link = { label: "about", href: "/about/" };
// Her React components, shown running (app/components).
const COMPONENTS: Link = { label: "components", href: "/components/" };
// Her resume, as a page in the site's own design (app/resume).
const RESUME: Link = { label: "resume", href: "/resume/" };
const ALL = [ABOUT, COMPONENTS, RESUME];

export const NAV_LOGO_SIZE = 24;

// A teacher's loose ring round a word: a wide oval drawn in one stroke that
// overshoots where it began. It draws itself on when the word is hovered.
export function Scribble() {
  return (
    <svg
      className="pg-scribble"
      viewBox="0 0 120 44"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="M14 27C7 18 22 7 52 5c30-2 58 3 62 15 4 13-24 21-55 21C29 41 6 34 7 23 8 13 31 8 50 8"
      />
    </svg>
  );
}

function Word({ link }: { link: Link }) {
  return (
    <a
      className="pg-nav-word"
      href={link.href}
      {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
    >
      {link.label}
      <Scribble />
    </a>
  );
}

// The nav: the PG mark and "about" on the left, her component library and
// resume in the middle, the visitor's local time on the right, in small lowercase. It
// is see-through at the top of the page; once you scroll it gets a blurred
// bar with a faint white tint, and its words turn black over light sections. It slides away while you scroll down and comes back as soon as
// you scroll up. Hovering a word rings it with a scribbled oval and dims the
// others. On small screens the words fold into a menu.
// On white pages (about, resume) pass `bar`: over light sections the words
// and mark turn black from the top of the page, not only once scrolled, so
// they never sit white on white.
export function Nav({
  logoRef,
  logoVisible = true,
  bar = false,
}: {
  logoRef?: Ref<HTMLAnchorElement>;
  logoVisible?: boolean;
  bar?: boolean;
}) {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const [open, setOpen] = useState(false);
  const time = useClock(undefined, { seconds: true });

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 80);
      setSolid(y > 80);
      // The section under the bar decides its colours: a section marked
      // data-nav-tone="light" gets a light bar, everything else a dark one.
      const under = document
        .elementsFromPoint(window.innerWidth / 2, 36)
        .find((el) => !el.closest(".pg-nav"));
      setTone(
        under?.closest("[data-nav-tone]")?.getAttribute("data-nav-tone") ===
          "light"
          ? "light"
          : "dark",
      );
      last = y;
    };
    onScroll();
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
        data-solid={solid || undefined}
        data-bar={bar || undefined}
        data-tone={tone}
        className="pg-nav fixed inset-x-0 top-0 z-40"
      >
        <div className="pg-nav-bar mx-auto grid h-14 max-w-[1448px] grid-cols-[1fr_auto_1fr] items-center text-xs leading-none md:h-[72px]">
          <ul className="flex items-center gap-8">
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
            <li className="max-md:hidden">
              <Word link={ABOUT} />
            </li>
          </ul>

          <ul className="flex items-center gap-10 max-md:hidden">
            <li>
              <Word link={COMPONENTS} />
            </li>
            <li>
              <Word link={RESUME} />
            </li>
          </ul>

          <button
            type="button"
            className="flex items-center gap-1 text-xs md:hidden"
            aria-expanded={open}
            aria-controls="pg-nav-menu"
            onClick={() => setOpen((o) => !o)}
          >
            menu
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

          <p
            className="justify-self-end tabular-nums"
            aria-label="Your local time"
          >
            <span className="opacity-50">your local time</span>{" "}
            <time suppressHydrationWarning>{time || "--:--:--"}</time>
          </p>
        </div>
      </nav>

      {/* The small-screen menu, a black panel under the bar. */}
      <div
        id="pg-nav-menu"
        data-open={open || undefined}
        className="pg-nav-menu pg-nav-bar fixed inset-x-0 top-14 z-40 flex flex-col gap-1 bg-black pt-3 pb-6 md:hidden"
      >
        {ALL.map((link) => (
          <a
            key={link.href}
            href={link.href}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
            className="py-1 text-[14px] leading-[20px] text-white"
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
