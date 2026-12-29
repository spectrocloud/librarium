#!/usr/bin/env node
// Writes the body of the pull request that holds the URL swaps: each fix with its evidence, a short list of
// the links that need a person, and the changed pages.
//
// Usage: node write-pr-text.mjs <research.json> <fixes.json> <run URL> > pr-body.md

import fs from "node:fs";
import { fileURLToPath } from "node:url";

import { evidenceBlock } from "./job-summary.mjs";
import { SAFE_URL } from "./swap-urls.mjs";

const code = (text) => `\`${text}\``;

/** Writes one fix: the old URL, the new URL, how many files changed, and the agent's evidence. */
function fixSection({ url, newUrl, evidence, files }) {
  const changed = `Changed in ${files.length} ${files.length === 1 ? "file" : "files"}.`;
  return [`### ${url}`, `New URL: <${newUrl}>`, "", changed, "", evidenceBlock(evidence)].join("\n");
}

/** Writes one moved link that the swap left on some pages, with its new URL and those pages. */
function leftLine({ url, newUrl, left }) {
  const unsafe = SAFE_URL.test(newUrl) ? "" : " The new URL has a character that would break the page.";
  return `- ${url} moved to <${newUrl}>. The swap left it on ${left.map(code).join(", ")}.${unsafe}`;
}

/** Writes one link that the researcher found no new URL for, with the pages that use it. */
function needsPersonLine({ url, pages }) {
  return `- ${url} has no new URL. Used on ${pages.map(code).join(", ")}.`;
}

/**
 * Builds the body from the research, the fixes that swap-urls.mjs made, and the link to the run. The body
 * says which part an agent did and which part a script did, and gives the reviewer only what they need to
 * decide. The false positives stay on the run's summary page.
 */
export function prBody(results, fixes, runUrl) {
  const swaps = fixes.filter(({ files }) => files.length);
  const left = fixes.filter(({ left }) => left.length);
  const needsPerson = results.filter(({ outcome }) => outcome === "needs-human");
  const changedFiles = [...new Set(swaps.flatMap(({ files }) => files))].sort();
  return [
    "## 📝 Describe the Change",
    "This pull request fixes the moved links from the weekly check of the docs' external links. An AI agent " +
      "researched each broken link and found the new URL. A script then swapped the old URLs for the new ones. " +
      `No agent edited the docs. The [run summary](${runUrl}) has every finding.`,
    "The agent can be wrong. Before you approve, open each new URL and check that it covers the same topic as " +
      "the old one.",
    "## Moved Links",
    ...swaps.map(fixSection),
    ...(left.length || needsPerson.length
      ? [
          "## Needs a Person",
          "This pull request leaves these links as they are. Fix each one by hand.",
          [...left.map(leftLine), ...needsPerson.map(needsPersonLine)].join("\n"),
        ]
      : []),
    "---",
    "## 💻 Changed Pages",
    changedFiles.map((file) => `- ${code(file)}`).join("\n"),
    "---",
    "## 🎫 Jira Tickets",
    "None. The weekly link check found these links.",
  ].join("\n\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [researchPath, fixesPath, runUrl] = process.argv.slice(2);
  const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
  process.stdout.write(`${prBody(read(researchPath), read(fixesPath), runUrl)}\n`);
}
