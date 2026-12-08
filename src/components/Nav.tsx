"use client";

import { useEffect, useState, type Ref } from "react";
import { Logo } from "@/components/Logo";
import { useClock } from "@/lib/useClock";

type Link = { label: string; href: string; external?: boolean };

const ABOUT: Link = { label: "about", href: "#about" };
// Her React component library, ui.deliverwebsite.com.
const COMPONENTS: Link = { label: "components", href: "#components" };
const RESUME: Link = {
  label: "resume",
  href: "/Pooja_Gosika_Resume.pdf",
  external: true,
};
const ALL = [ABOUT, COMPONENTS, RESUME];

export const NAV_LOGO_SIZE = 24;

// A teacher's loose ring round a word: a wide oval drawn in one stroke that
// overshoots where it began. It draws itself on when the word is hovered.
function Scribble() {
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
// is white with a difference blend, so it inverts over whatever scrolls
// under it. It slides away while you scroll down and comes back as soon as
// you scroll up. Hovering a word rings it with a scribbled oval and dims the
// others. On small screens the words fold into a menu.
export function Nav({
  logoRef,
  logoVisible = true,
}: {
  logoRef?: Ref<HTMLAnchorElement>;
  logoVisible?: boolean;
}) {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const time = useClock(undefined, { seconds: true });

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
            className="flex items-center gap-1 text-sm md:hidden"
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
            <span className="opacity-50">local time</span>{" "}
            <time suppressHydrationWarning>{time || "--:--:--"}</time>
          </p>
        </div>
      </nav>

      {/* The small-screen menu sits outside the blended nav: a black panel
          under a difference blend would vanish. */}
      <div
        id="pg-nav-menu"
        data-open={open || undefined}
        className="pg-nav-menu pg-nav-bar fixed inset-x-0 top-14 z-40 flex flex-col gap-3 bg-black pt-4 pb-8 md:hidden"
      >
        {ALL.map((link) => (
          <a
            key={link.href}
            href={link.href}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
            className="text-[32px] leading-none tracking-tight text-white"
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
