import { getOpenSource } from "../lib/github";
import { OpenSourceView, ContributedView } from "./OpenSourceLive";

// Merged pull requests and open ones. Read from GitHub when the site is
// built, then refreshed in the visitor's browser.
export async function OpenSource() {
  return <OpenSourceView initial={await getOpenSource()} />;
}

// Logo grid of the projects GitHub lists under "contributed to".
export async function Contributed() {
  return <ContributedView initial={await getOpenSource()} />;
}
