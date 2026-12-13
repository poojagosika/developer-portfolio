import { openSource, person } from "../data/site";

// ---------------------------------------------------------------------------
// Open source pull requests and star counts, from the GitHub REST API.
// Read when the site is built, and again in the visitor's browser so the list
// stays current between deploys. Without a token GitHub allows 10 searches a
// minute per IP; GITHUB_TOKEN raises that to 30 at build time. The token is a
// server-only variable, so it is never sent to the browser.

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
  // Only on the server: the browser asks GitHub without a token.
  const token =
    typeof window === "undefined" ? process.env.GITHUB_TOKEN : undefined;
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

export async function loadOpenSource(options: {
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

// What to look up: the user, who to leave out and the display names.
export function openSourceOptions() {
  return {
    user: person.githubUser,
    skip: openSource.skip,
    names: openSource.names,
    repos: openSource.repos.map((item) => item.repo),
    timeZone: person.home.timeZone,
  };
}

// The copy saved in site.ts, for when GitHub cannot be reached.
export function savedOpenSource(): OpenSourceData {
  return {
    merged: openSource.merged,
    openCount: openSource.openCount,
    inReview: openSource.inReview,
    stars: Object.fromEntries(
      openSource.repos.map((item) => [item.repo.toLowerCase(), item.stars]),
    ),
  };
}
