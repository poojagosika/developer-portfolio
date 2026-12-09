import { BasedIn } from "@/components/home/BasedIn";
import { CtaButton } from "@/components/ui/CtaButton";
import { person } from "@/data/site";

// The hero, on the six-column grid: her name and where she is on the left,
// the one line that has to land (from her resume) on the right. Each block
// rises in once the intro has finished.
export function Hero() {
  return (
    <section className="pg-grid relative z-10 mx-auto pt-[clamp(120px,22vh,200px)] pb-12">
      <div className="grid gap-y-12 md:grid-cols-6 md:gap-x-4">
        <div className="pg-reveal px-4 md:col-span-3">
          <div>
            <h1 className="text-[18px] leading-[24px] tracking-[-0.01em]">
              {person.name}
            </h1>
            <p className="mt-2.5 text-[13px] leading-[20px] text-white/55">
              <BasedIn />
            </p>
          </div>
        </div>

        <div
          className="pg-reveal px-4 md:col-span-3"
          style={{ animationDelay: "0.12s" }}
        >
          <p className="text-[18px] leading-[24px] tracking-[-0.01em]">
            Whole stack. One engineer.
            <br />
            Two live products, 12% revenue growth.
            <br />
            <span className="text-white/45">
              Bugs fixed before anyone reports them.
            </span>
          </p>
          <p className="mt-4 text-[13px] leading-[20px] text-white/55">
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
