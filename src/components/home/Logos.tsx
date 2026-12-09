// Where her code runs, from her resume: a row of marks with their names,
// between the hero and the work. The marks are drawn here in one colour so
// the row reads as one set: Upivot's chevron in its square, the same chevron
// in InterviewPrepUp's circle, Accenture's accent, CodeRoutine's brackets.

const chevron = "M9.5 6.5 15 12l-5.5 5.5";

const MARKS: { name: string; mark: React.ReactNode }[] = [
  {
    name: "Upivot",
    mark: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" />
        <path
          d={chevron}
          fill="none"
          stroke="#000"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    name: "InterviewPrepUp",
    mark: (
      <>
        <circle cx="12" cy="12" r="10.5" fill="currentColor" />
        <path
          d={chevron}
          fill="none"
          stroke="#000"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    name: "Accenture",
    mark: (
      <path
        d="M6 5.5 18 12 6 18.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinejoin="miter"
      />
    ),
  },
  {
    name: "CodeRoutine",
    mark: (
      <path
        d="M8 7 3 12l5 5M16 7l5 5-5 5M13.8 5l-3.6 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

export function Logos() {
  return (
    <section
      aria-labelledby="logos-title"
      className="pg-grid pg-reveal relative z-10 mx-auto pt-[clamp(48px,9vh,96px)] pb-[clamp(32px,6vh,64px)] text-center"
    >
      <h2
        id="logos-title"
        className="text-[12px] leading-[16px] tracking-[0.06em] text-white/45 uppercase"
      >
        Where my code runs in production
      </h2>
      <ul className="mt-9 grid grid-cols-2 gap-y-9 sm:flex sm:justify-center sm:gap-x-[clamp(48px,7vw,104px)]">
        {MARKS.map(({ name, mark }) => (
          <li key={name} className="flex flex-col items-center gap-3">
            <svg
              viewBox="0 0 24 24"
              width="36"
              height="36"
              aria-hidden="true"
              className="text-white"
            >
              {mark}
            </svg>
            <span className="text-[11px] leading-[14px] tracking-[0.04em] text-white/60 uppercase">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
