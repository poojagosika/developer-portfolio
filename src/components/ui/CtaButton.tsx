import type { ReactNode } from "react";

// A call to action: an uppercase label in a rounded block, with the arrow in
// its own square beside it. On hover the arrow slides out to the right and a
// new one slides in from the left.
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
      className="pg-cta group inline-flex items-stretch gap-0.5 font-mono text-[13px] tracking-[0.12em] uppercase"
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
    >
      <span className="pg-cta-label flex h-10 items-center rounded-lg bg-white px-5 text-black">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="pg-cta-arrow relative grid h-10 w-10 place-items-center overflow-hidden rounded-lg bg-white text-black"
      >
        <Arrow className="pg-cta-arrow-out" />
        <Arrow className="pg-cta-arrow-in absolute" />
      </span>
    </a>
  );
}

function Arrow({ className }: { className: string }) {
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
      className={className}
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}
