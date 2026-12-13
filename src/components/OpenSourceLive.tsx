"use client";

import type { OpenSourceData } from "../lib/openSource";
import { useOpenSource } from "../lib/useOpenSource";
import { openSource, person } from "../data/site";
import { FixList } from "./FixList";
import { ArrowUpRight, Star } from "./ui/Icons";

// Merged pull requests and open ones; the server part passes in the data read
// at build time and the hook swaps in fresh numbers from GitHub.
export function OpenSourceView({ initial }: { initial: OpenSourceData }) {
  const data = useOpenSource(initial);

  return (
    <section id="open-source">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="label">{data.merged.length} merged open-source fixes</h2>
        <a
          href={person.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground/50 hover:text-primary flex items-center gap-0.5 text-xs transition-colors duration-150"
        >
          GitHub <ArrowUpRight className="size-3" />
        </a>
      </div>
      <p className="text-foreground/70 mt-4 text-pretty">{openSource.intro}</p>

      <FixList merged={data.merged} />

      {data.openCount > 0 ? (
        <p className="text-foreground/50 mt-5 font-mono text-xs leading-relaxed">
          {data.openCount} more in review across {data.inReview.length}{" "}
          {data.inReview.length === 1 ? "project" : "projects"}:{" "}
          {data.inReview.join(", ")}
        </p>
      ) : null}
    </section>
  );
}

// Logo grid of the projects GitHub lists under "contributed to".
export function ContributedView({ initial }: { initial: OpenSourceData }) {
  const data = useOpenSource(initial);

  return (
    <section>
      <h2 className="label">Projects I&apos;ve contributed to</h2>
      <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-3">
        {openSource.repos.map((item) => {
          const [owner, name] = item.repo.split("/");
          const stars = data.stars[item.repo.toLowerCase()] ?? item.stars;
          return (
            <li key={item.repo}>
              <a
                href={`https://github.com/${item.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://github.com/${owner}.png?size=64`}
                  alt=""
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  className="bg-chip outline-line size-8 shrink-0 rounded-md shadow-sm outline outline-1 -outline-offset-1 transition-transform duration-200 ease-out group-hover:scale-105"
                />
                <span className="flex min-w-0 flex-col">
                  <span className="text-foreground/80 group-hover:text-primary truncate text-sm font-medium transition-colors duration-150">
                    {name}
                  </span>
                  <span className="text-foreground/50 flex items-center gap-1 font-mono text-[11px] leading-tight">
                    <Star className="size-2.5" /> {stars}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
