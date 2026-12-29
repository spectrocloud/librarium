#!/usr/bin/env node
// Builds the Slack message for a run: the counts and a link to the run's summary page.
//
// Usage: node slack-message.mjs <research.json> <run URL> [GitHub event name]

import fs from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * Builds the message from the findings. It holds only counts and the run link, so no text
 * from a web page reaches Slack. The new URLs and the evidence stay on the summary page.
 * A run started by hand says so, so the team can tell it from the Monday report, which lists
 * the same links again when nobody has fixed them yet.
 */
export function slackMessage(results, runUrl, { manual = false } = {}) {
  const heading = manual ? "Broken link research, run by hand" : "Broken link research for this week";
  const count = (outcome) => results.filter((result) => result.outcome === outcome).length;
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  if (results.length === 0) return `${heading}: no broken links.\nRun: ${runUrl}`;
  return [
    `${heading}: ${plural(results.length, "URL", "URLs")}.`,
    `${count("moved")} moved, ${plural(count("false-positive"), "false positive", "false positives")},`,
    `${plural(count("needs-human"), "needs", "need")} a person.\nFindings: ${runUrl}`,
  ].join(" ");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [researchPath, runUrl, event] = process.argv.slice(2);
  const results = JSON.parse(fs.readFileSync(researchPath, "utf8"));
  process.stdout.write(slackMessage(results, runUrl, { manual: event === "workflow_dispatch" }));
}
