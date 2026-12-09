// Where her code runs, from her resume, as a slow ticker of the full colour
// logos between the hero and the work. Dark lettering is turned white for
// the black page (Accenture's own reversed logo does the same); the brand
// colours stay. The row is drawn twice, so it can slide one copy's width
// and start over without a seam. With reduced motion it stands still.

// Sized by their lettering, not their boxes, so they read the same size:
// capitals about 12px tall (Upivot's heavy capitals a touch less), Accenture's
// lowercase to match. "dy" moves each one so the middle of its lettering sits
// on the row's centre line: InterviewPrepUp's "p" hangs below its letters,
// and Accenture's accent stands above its own. Upivot and InterviewPrepUp
// share a colour, so they never sit side by side, even where the row loops.
const LOGOS = [
  {
    name: "Upivot",
    src: "/logos/upivot-wordmark.png",
    width: 587,
    height: 96,
    h: 11,
    dy: 0,
  },
  {
    name: "Accenture",
    src: "/logos/accenture.svg",
    width: 163,
    height: 43,
    h: 19,
    dy: -5,
  },
  {
    name: "InterviewPrepUp",
    src: "/logos/interviewprepup-wordmark.png",
    width: 813,
    height: 96,
    h: 16,
    dy: 2,
  },
  {
    name: "CodeRoutine",
    src: "/logos/coderoutine-mark.png",
    width: 215,
    height: 160,
    h: 32,
    dy: 0,
  },
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="pg-ticker-row" aria-hidden={hidden || undefined}>
      {[0, 1].flatMap((copy) =>
        LOGOS.map((logo) => (
          <li
            key={`${copy}-${logo.name}`}
            className="flex shrink-0 items-center"
          >
            <img
              src={logo.src}
              alt={hidden || copy ? "" : logo.name}
              width={Math.round((logo.width * logo.h) / logo.height)}
              height={logo.h}
              style={{ height: logo.h, translate: `0 ${logo.dy}px` }}
              className="w-auto"
            />
          </li>
        )),
      )}
    </ul>
  );
}

export function Logos() {
  return (
    <section
      aria-labelledby="logos-title"
      className="pg-grid pg-reveal relative z-10 mx-auto pt-[clamp(48px,9vh,96px)] pb-[clamp(32px,6vh,64px)]"
    >
      <h2
        id="logos-title"
        className="px-4 text-center text-[13px] leading-[20px] text-white/45"
      >
        Where I&rsquo;ve shipped
      </h2>
      <div className="pg-ticker mt-6">
        <div className="pg-ticker-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
