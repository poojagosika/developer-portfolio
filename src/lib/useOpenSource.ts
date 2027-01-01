"use client";

import { useEffect, useState } from "react";
import {
  loadOpenSource,
  openSourceOptions,
  type OpenSourceData,
} from "./openSource";

// The open source sections start from the data read when the site was built,
// then ask GitHub again in the visitor's browser so new merges show up
// without a redeploy. Both sections share one request, and the answer is
// kept for 10 minutes so reloading the page does not use up GitHub's limit.

const KEY = "open-source-live";
const FRESH_FOR = 10 * 60 * 1000;

let pending: Promise<OpenSourceData | null> | null = null;

function readSaved(): OpenSourceData | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (saved && Date.now() - saved.at < FRESH_FOR) return saved.data;
  } catch {}
  return null;
}

// The browser has no token, so it keeps the repo list read at build time and
// only refreshes the pull requests and star counts.
function load(repos: string[]) {
  if (!pending) {
    const saved = readSaved();
    pending = saved
      ? Promise.resolve(saved)
      : loadOpenSource(openSourceOptions(repos)).then((data) => {
          if (data) {
            try {
              sessionStorage.setItem(
                KEY,
                JSON.stringify({ at: Date.now(), data }),
              );
            } catch {}
          }
          return data;
        });
  }
  return pending;
}

export function useOpenSource(initial: OpenSourceData) {
  const [data, setData] = useState(initial);

  useEffect(() => {
    let cancelled = false;
    load(initial.repos).then((live) => {
      if (!cancelled && live) {
        setData({
          ...live,
          repos: initial.repos,
          stars: { ...initial.stars, ...live.stars },
        });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [initial.repos, initial.stars]);

  return data;
}
