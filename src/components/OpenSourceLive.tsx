"use client";

import { useState } from "react";
import type { OpenSourceData } from "../lib/openSource";
import { useOpenSource } from "../lib/useOpenSource";
import { openSource, person } from "../data/site";
import { FixList } from "./FixList";
import { ArrowUpRight, ChevronDown, Star } from "./ui/Icons";

// Repos shown at first and added by each "Load more".
const PAGE = 15;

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
  const [shown, setShown] = useState(PAGE);
  if (data.repos.length === 0) return null;
  const left = data.repos.length - shown;

  return (
    <section>
      <h2 className="label">Projects I&apos;ve contributed to</h2>
      <ul
        id="contributed-repos"
        className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4"
      >
        {data.repos.slice(0, shown).map((repo) => {
          const [owner, name] = repo.split("/");
          const stars = data.stars[repo.toLowerCase()];
          return (
            <li key={repo}>
              <a
                href={`https://github.com/${repo}`}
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
                  {stars ? (
                    <span className="text-foreground/50 flex items-center gap-1 font-mono text-[11px] leading-tight">
                      <Star className="size-2.5" /> {stars}
                    </span>
                  ) : null}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      {left > 0 ? (
        <button
          type="button"
          aria-controls="contributed-repos"
          onClick={() => setShown((count) => count + PAGE)}
          className="text-foreground/60 hover:text-primary mt-5 flex cursor-pointer items-center gap-1 text-sm transition-colors duration-150"
        >
          Load more ({left})
          <ChevronDown className="size-4" />
        </button>
      ) : null}
    </section>
  );
}
