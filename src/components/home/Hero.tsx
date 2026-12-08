import { Typewriter } from "@/components/home/Typewriter";
import { CtaButton } from "@/components/ui/CtaButton";
import { person } from "@/data/site";
import { telugu } from "@/app/home/fonts";

// What the line under her name cycles through.
const ROLES = [
  "full-stack engineer",
  "lead engineer at upivot",
  "builds ai products end to end",
  "1 engineer, 2 live products",
  "fixes bugs before users find them",
];

// The hero, on the six-column grid: her name and a typing line on the left,
// a three-line statement on the right, then her two live products in one
// large frame. Each block rises in once the intro has finished.
export function Hero() {
  return (
    <section className="pg-grid relative z-10 mx-auto pt-[clamp(120px,22vh,200px)]">
      <div className="grid gap-y-12 md:grid-cols-6 md:gap-x-4">
        <div className="pg-reveal flex flex-col justify-between gap-12 px-4 md:col-span-3">
          <div>
            <h1 className="text-[23px] leading-[28px] font-medium tracking-[-0.02em] md:text-[24px] md:leading-[29px]">
              {person.name}
            </h1>
            <p className="mt-1 h-5 font-mono text-[13px] tracking-[0.04em] text-white/55 uppercase">
              <Typewriter phrases={ROLES} />
            </p>
          </div>
          <p className="font-mono text-[13px] tracking-[0.04em] text-white/55 uppercase max-md:hidden">
            based in{" "}
            <span
              className={`${telugu.className} text-[15px] tracking-normal normal-case`}
            >
              హైదరాబాద్
            </span>
          </p>
        </div>

        <div
          className="pg-reveal px-4 md:col-span-3"
          style={{ animationDelay: "0.12s" }}
        >
          <p className="text-[23px] leading-[28px] font-medium tracking-[-0.02em] whitespace-nowrap md:text-[24px] md:leading-[29px]">
            One engineer, two products.
            <br />
            Frontend, backend, AI &amp; cloud.
            <br />
            Built to be relied on.
          </p>
          <p className="mt-4 font-mono text-[13px] tracking-[0.04em] text-white/55 uppercase">
            currently at{" "}
            <a
              href="https://upivot.in"
              target="_blank"
              rel="noopener"
              className="text-white/80 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              upivot
            </a>
          </p>
          <div className="mt-8">
            <CtaButton href={`mailto:${person.email}`}>get in touch</CtaButton>
          </div>
          <p className="mt-6 font-mono text-[13px] tracking-[0.04em] text-white/55 uppercase md:hidden">
            based in{" "}
            <span
              className={`${telugu.className} text-[15px] tracking-normal normal-case`}
            >
              హైదరాబాద్
            </span>
          </p>
        </div>
      </div>

      <figure
        className="pg-reveal mt-[clamp(80px,14vh,160px)] rounded-[28px] bg-white/[0.04] p-3 md:p-4"
        style={{ animationDelay: "0.24s" }}
      >
        <div className="grid gap-3 overflow-hidden rounded-[20px] bg-[#111] p-3 sm:grid-cols-2 md:gap-4 md:p-6">
          <img
            src="/work/upivot.png"
            alt="Upivot, the platform behind a PM career program"
            className="aspect-[1200/630] w-full rounded-xl object-cover"
          />
          <img
            src="/work/interviewprepup.png"
            alt="InterviewPrepUp, an AI interviewer for PM roles"
            className="aspect-[1200/630] w-full rounded-xl object-cover"
          />
        </div>
      </figure>
      <figcaption
        className="pg-reveal grid gap-y-4 px-4 pt-8 pb-24 md:grid-cols-6 md:gap-x-4"
        style={{ animationDelay: "0.3s" }}
      >
        <div className="md:col-span-3">
          <p className="font-mono text-[13px] tracking-[0.04em] text-white/55 uppercase">
            upivot · interviewprepup
          </p>
          <p className="mt-3 text-[23px] leading-[28px] font-medium tracking-[-0.02em] md:text-[24px] md:leading-[29px]">
            Building the whole platform,
            <br />
            as the only engineer
          </p>
        </div>
        <p className="text-[17px] leading-[28px] text-white/60 md:col-span-3">
          The backend behind a PM career program used by 100+ product managers,
          and an AI interviewer built on 3,000+ real MAANG interviews.
        </p>
      </figcaption>
    </section>
  );
}
