// The PG mark: two semicircles. At rest the upper left one stands upright,
// the curve of the P, and the lower right one lies flat, the bottom curve of
// the G.
//
// In motion the two start as one circle, break along the middle, slide apart
// onto one line, then swirl clockwise: the lower half travels round to the
// top left and turns upright into the P, the upper half travels round to the
// bottom right and becomes the G. After a hold they swirl back into the
// circle. Timing lives in globals.css (.pg-*).
export function Logo({
  size = 40,
  animated = true,
  className = "",
}: {
  size?: number;
  animated?: boolean;
  className?: string;
}) {
  // One semicircle of radius 20, flat edge on the x axis, centred on the
  // origin, dome up. Each half places it with its own transform.
  const half = "M-20 0A20 20 0 0 1 20 0Z";
  return (
    <svg
      viewBox="-32 -32 64 64"
      width={size}
      height={size}
      fill="currentColor"
      role="img"
      aria-label="Pooja Gosika"
      overflow="visible"
      className={`pg-logo ${animated ? "pg-logo-animated" : ""} ${className}`}
    >
      <path className="pg-half pg-g" d={half} />
      <path className="pg-half pg-p" d={half} />
    </svg>
  );
}
