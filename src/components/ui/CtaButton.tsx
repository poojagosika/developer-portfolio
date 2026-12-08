import type { ReactNode } from "react";

// A call to action: the label in one block, an arrow in a square beside it.
// On hover, as on td-noise.framer.website: the label rolls down (a second
// copy drops in from above as the first drops out below), the arrow rolls up
// the other way, and the gap between the blocks closes, their inner corners
// squaring off, so the two read as one bar.
export function CtaButton({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className="pg-cta inline-flex items-stretch font-mono text-[13px] tracking-[0.12em] uppercase"
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
    >
      <span className="pg-cta-block pg-cta-start h-10 overflow-hidden bg-white px-5 text-black">
        <span className="pg-cta-label flex flex-col">
          <span className="flex h-10 items-center" aria-hidden="true">
            {children}
          </span>
          <span className="flex h-10 items-center">{children}</span>
        </span>
      </span>
      <span
        aria-hidden="true"
        className="pg-cta-block pg-cta-end h-10 w-10 overflow-hidden bg-white text-black"
      >
        <span className="pg-cta-arrow flex flex-col">
          <span className="grid h-10 place-items-center">
            <Arrow />
          </span>
          <span className="grid h-10 place-items-center">
            <Arrow />
          </span>
        </span>
      </span>
    </a>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}
