import { cache } from "react";
import { openSource, person } from "../data/site";

// Reads the public contribution calendar from a GitHub profile. GitHub has no
// open API for it, so this reads the same HTML the profile page loads.
// It runs when the site is built, so the grid is as fresh as the last deploy.

export type ContributionDay = {
  date: string; // "2026-11-19"
  level: number; // 0 (none) to 4 (most), as GitHub shades it
  count: number;
};

export type Contributions = {
  total: number;
  days: ContributionDay[];
};

export async function getContributions(
  user: string,
): Promise<Contributions | null> {
  try {
    const response = await fetch(
      `https://github.com/users/${user}/contributions`,
      {
        headers: { "User-Agent": "Mozilla/5.0 (portfolio site)" },
      },
    );
    if (!response.ok) return null;
    const html = await response.text();

    // Each day's tooltip says how many contributions it had.
    const counts = new Map<string, number>();
    for (const match of html.matchAll(
      /<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)</g,
    )) {
      const number = match[2].match(/^\s*([\d,]+)\s+contribution/);
      counts.set(match[1], number ? Number(number[1].replace(/,/g, "")) : 0);
    }

    const days: ContributionDay[] = [];
    for (const match of html.matchAll(/<td[^>]*\sdata-date="[^"]*"[^>]*>/g)) {
      const cell = match[0];
      const date = cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
      const level = cell.match(/data-level="(\d)"/)?.[1];
      const id = cell.match(/\sid="([^"]+)"/)?.[1];
      if (!date || level === undefined) continue;
      days.push({
        date,
        level: Number(level),
        count: id ? (counts.get(id) ?? 0) : 0,
      });
    }
    if (days.length < 300) return null;
    days.sort((a, b) => a.date.localeCompare(b.date));

    const heading = html.match(
      /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/,
    );
    const total = heading
      ? Number(heading[1].replace(/,/g, ""))
      : days.reduce((sum, day) => sum + day.count, 0);

    return { total, days };
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Open source pull requests and star counts, from the GitHub REST API.
// Also read when the site is built. Without a token GitHub allows 10 searches
// a minute per IP; set GITHUB_TOKEN on the build host to raise that to 30.

export type MergedFix = {
  project: string;
  repo: string;
  title: string;
  date: string; // "Nov 19, 2026"
  url: string;
};

export type OpenSourceData = {
  merged: MergedFix[];
  openCount: number;
  inReview: string[];
  stars: Record<string, string>; // "firecrawl/firecrawl" -> "213k"
};

type SearchIssue = {
  title: string;
  html_url: string;
  repository_url: string;
  pull_request?: { merged_at: string | null };
};

const API = "https://api.github.com";

function headers() {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-site",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API}${path}`, { headers: headers() });
  if (!response.ok) {
    throw new Error(`GitHub ${response.status} for ${path}`);
  }
  return response.json() as Promise<T>;
}

// Every pull request matching a search, all pages (GitHub stops at 1000).
async function searchPulls(query: string): Promise<SearchIssue[]> {
  const items: SearchIssue[] = [];
  for (let page = 1; page <= 10; page++) {
    const q = encodeURIComponent(query);
    const data = await getJson<{ total_count: number; items: SearchIssue[] }>(
      `/search/issues?q=${q}&per_page=100&page=${page}`,
    );
    items.push(...data.items);
    if (items.length >= data.total_count || data.items.length < 100) break;
  }
  return items;
}

function repoOf(issue: SearchIssue) {
  return issue.repository_url.replace(`${API}/repos/`, "");
}

function projectName(repo: string, names: Record<string, string>) {
  const [owner, name] = repo.split("/");
  return names[repo] ?? names[owner] ?? name;
}

// "fix(pricing): price Claude Opus 4.1" -> "Price Claude Opus 4.1"
function cleanTitle(title: string) {
  const text = title.replace(/^\w+(\([^)]*\))?!?:\s*/, "").trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// 212502 -> "213k", 61632 -> "61.6k", 808 -> "808"
function formatStars(count: number) {
  if (count < 1000) return String(count);
  const thousands = count / 1000;
  const digits = thousands >= 100 ? 0 : 1;
  return `${Number(thousands.toFixed(digits))}k`;
}

async function getStars(repos: string[]) {
  const stars: Record<string, string> = {};
  // One search returns many repos; keep each query short.
  for (let i = 0; i < repos.length; i += 20) {
    const q = encodeURIComponent(
      repos
        .slice(i, i + 20)
        .map((repo) => `repo:${repo}`)
        .join(" "),
    );
    const data = await getJson<{
      items: { full_name: string; stargazers_count: number }[];
    }>(`/search/repositories?q=${q}&per_page=100`);
    for (const item of data.items) {
      stars[item.full_name.toLowerCase()] = formatStars(item.stargazers_count);
    }
  }
  return stars;
}

async function loadOpenSource(options: {
  user: string;
  skip: string[];
  names: Record<string, string>;
  repos: string[];
  timeZone: string;
}): Promise<OpenSourceData | null> {
  const { user, names, timeZone } = options;
  const skip = options.skip
    .map((item) => (item.includes("/") ? `-repo:${item}` : `-user:${item}`))
    .join(" ");
  const base = `is:pr author:${user} ${skip}`;

  try {
    const [mergedPulls, openPulls, stars] = await Promise.all([
      searchPulls(`${base} is:merged`),
      searchPulls(`${base} is:open`),
      getStars(options.repos),
    ]);

    const date = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone,
    });
    const merged = mergedPulls
      .filter((pull) => pull.pull_request?.merged_at)
      .sort((a, b) =>
        b.pull_request!.merged_at!.localeCompare(a.pull_request!.merged_at!),
      )
      .map((pull) => {
        const repo = repoOf(pull);
        return {
          project: projectName(repo, names),
          repo,
          title: cleanTitle(pull.title),
          date: date.format(new Date(pull.pull_request!.merged_at!)),
          url: pull.html_url,
        };
      });

    const inReview = [
      ...new Set(openPulls.map((pull) => projectName(repoOf(pull), names))),
    ];

    return { merged, openCount: openPulls.length, inReview, stars };
  } catch (error) {
    console.warn(
      `Open source data not read from GitHub, using the saved copy. ${error}`,
    );
    return null;
  }
}

// Cached so the sections that need it share one set of requests per build.
// Falls back to the copy saved in site.ts when GitHub cannot be reached.
export const getOpenSource = cache(async (): Promise<OpenSourceData> => {
  const live = await loadOpenSource({
    user: person.githubUser,
    skip: openSource.skip,
    names: openSource.names,
    repos: openSource.repos.map((item) => item.repo),
    timeZone: person.home.timeZone,
  });
  if (live) return live;
  return {
    merged: openSource.merged,
    openCount: openSource.openCount,
    inReview: openSource.inReview,
    stars: Object.fromEntries(
      openSource.repos.map((item) => [item.repo.toLowerCase(), item.stars]),
    ),
  };
});
