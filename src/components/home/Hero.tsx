import { BasedIn } from "@/components/home/BasedIn";
import { CtaButton } from "@/components/ui/CtaButton";
import { person } from "@/data/site";

// The hero, on the six-column grid: her name and where she is on the left,
// the one line that has to land (from her resume) on the right. Each block
// rises in once the intro has finished.
export function Hero() {
  return (
    <section className="pg-grid relative z-10 mx-auto pt-[clamp(120px,22vh,200px)] pb-[clamp(80px,14vh,140px)]">
      <div className="grid gap-y-12 md:grid-cols-6 md:gap-x-4">
        <div className="pg-reveal px-4 md:col-span-3">
          <div>
            <h1 className="text-[23px] leading-[28px] font-medium tracking-[-0.02em] md:text-[24px] md:leading-[29px]">
              {person.name}
            </h1>
            <p className="mt-1 text-[14px] leading-[22px] text-white/55">
              <BasedIn />
            </p>
          </div>
        </div>

        <div
          className="pg-reveal px-4 md:col-span-3"
          style={{ animationDelay: "0.12s" }}
        >
          <p className="text-[23px] leading-[28px] font-medium tracking-[-0.02em] md:text-[24px] md:leading-[29px]">
            1 engineer.
            <br />
            2 live products.
            <br />
            <span className="text-white/45">100+ PMs rely on them.</span>
          </p>
          <p className="mt-4 text-[14px] leading-[22px] text-white/55">
            Currently at{" "}
            <a
              href="https://upivot.in"
              target="_blank"
              rel="noopener"
              className="text-white/80 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              Upivot
            </a>
          </p>
          <div className="mt-8">
            <CtaButton href={`mailto:${person.email}`}>Get in touch</CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
