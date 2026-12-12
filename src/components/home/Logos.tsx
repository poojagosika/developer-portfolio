// Where her code runs, from her resume, as a slow ticker of the full colour
// logos between the hero and the work. Dark lettering is turned white for
// the black page (Accenture's own reversed logo does the same); the brand
// colours stay. The row is drawn twice, so it can slide one copy's width
// and start over without a seam. With reduced motion it stands still.

// Balanced by eye, from measurements of each logo drawn at the same
// height: its proportions (a long wordmark needs less height to read as
// large) and how much ink it puts down (Upivot's heavy capitals carry about
// twice the ink of Accenture's light lowercase, so it stands shorter). Each
// height is roughly 1/sqrt(width/height) x 1/density^0.3, rounded by eye.
// "dy" lifts or drops each logo so the centre of its ink, not of its box,
// sits on the row's centre line: Accenture's accent and CodeRoutine's faint
// brackets leave their weight low. Upivot and InterviewPrepUp share a colour,
// so they never sit side by side, even where the row loops.
const LOGOS = [
  {
    name: "Upivot",
    src: "/logos/upivot-wordmark.png",
    width: 587,
    height: 96,
    h: 10.5,
    dy: 0,
  },
  {
    name: "Accenture",
    src: "/logos/accenture.svg",
    width: 163,
    height: 43,
    h: 18,
    dy: -4,
  },
  {
    name: "InterviewPrepUp",
    src: "/logos/interviewprepup-wordmark.png",
    width: 813,
    height: 96,
    h: 12.5,
    dy: 0.5,
  },
  {
    name: "CodeRoutine",
    src: "/logos/coderoutine-mark.png",
    width: 215,
    height: 160,
    h: 30,
    dy: -6,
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
      className="pg-grid pg-reveal relative z-10 mx-auto pt-8 pb-5 md:pt-[clamp(28px,6svh,64px)] md:pb-[clamp(20px,4svh,48px)]"
    >
      <h2
        id="logos-title"
        className="text-center text-[12px] md:px-4 leading-[18px] text-white/45"
      >
        Previously at
      </h2>
      <div className="pg-ticker mt-2 md:mx-4">
        <div className="pg-ticker-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
