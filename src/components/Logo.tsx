// The PG mark: two semicircles on one line. The upper one is the round top
// of the P, the lower one the round bottom of the G. In motion, each half
// turns 180° around the point where they meet and lands where the other
// was, so the loop has no seam. The lower half leads, so the two open apart
// mid-turn and close again.
export function Logo({
  size = 40,
  animated = true,
  className = "",
}: {
  size?: number;
  animated?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="currentColor"
      role="img"
      aria-label="Pooja Gosika"
      className={`pg-logo ${animated ? "pg-logo-animated" : ""} ${className}`}
    >
      <path className="pg-half pg-p" d="M8 50A21 21 0 0 1 50 50Z" />
      <path className="pg-half pg-g" d="M92 50A21 21 0 0 1 50 50Z" />
    </svg>
  );
}
