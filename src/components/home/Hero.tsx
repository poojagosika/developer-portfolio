import { BasedIn } from "@/components/home/BasedIn";
import { CtaButton } from "@/components/ui/CtaButton";
import { person } from "@/data/site";

// The hero, on the six-column grid: her name and where she is on the left,
// the one line that has to land (from her resume) on the right. Each block
// rises in once the intro has finished.
export function Hero() {
  return (
    <section className="pg-grid relative z-10 mx-auto pt-[72px] md:pt-[clamp(84px,14svh,180px)]">
      <div className="grid gap-y-6 md:grid-cols-6 md:gap-x-4 md:gap-y-12">
        <div className="pg-reveal md:col-span-3 md:px-4">
          <div>
            <h1 className="text-[18px] leading-[24px] tracking-[-0.01em]">
              {person.name}
            </h1>
            <p className="mt-2.5 text-[12px] leading-[20px] text-white/55">
              <BasedIn />
            </p>
          </div>
        </div>

        <div
          className="pg-reveal md:col-span-3 md:px-4"
          style={{ animationDelay: "0.12s" }}
        >
          {/* Her positioning, from the summary on her resume. */}
          <p className="text-[18px] leading-[24px] tracking-[-0.01em] text-pretty">
            Sole engineer at{" "}
            <a
              href="https://upivot.in"
              target="_blank"
              rel="noopener"
              className="underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              Upivot
            </a>
            , building directly with its ex-Amazon founder.{" "}
            <span className="text-white/45">
              I maintain the backend behind 2 live products that 100+ PMs use
              and helped grow revenue 12% last year.
            </span>
          </p>
          <div className="mt-6 md:mt-8">
            <CtaButton href={`mailto:${person.email}`}>Get in touch</CtaButton>
            {/* 12px at 60% white on black: a contrast of about 7:1, above
                the 4.5:1 that small text needs. */}
            <p className="mt-3 text-[12px] leading-[18px] text-white/60">
              Every message notifies me right away. I reply within 8 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
