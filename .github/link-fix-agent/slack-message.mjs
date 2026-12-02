#!/usr/bin/env node
// Builds the Slack message for a run: the counts and a link to the run's summary page.
//
// Usage: node slack-message.mjs <research.json> <run URL>

import fs from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * Builds the message from the findings. It holds only counts and the run link, so no text
 * from a web page reaches Slack. The new URLs and the evidence stay on the summary page.
 */
export function slackMessage(results, runUrl) {
  const count = (outcome) => results.filter((result) => result.outcome === outcome).length;
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  if (results.length === 0) return `Broken link research for this week: no broken links.\nRun: ${runUrl}`;
  return [
    `Broken link research for this week: ${plural(results.length, "URL", "URLs")}.`,
    `${count("moved")} moved, ${plural(count("false-positive"), "false positive", "false positives")},`,
    `${plural(count("needs-human"), "needs", "need")} a person.\nFindings: ${runUrl}`,
  ].join(" ");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [researchPath, runUrl] = process.argv.slice(2);
  process.stdout.write(slackMessage(JSON.parse(fs.readFileSync(researchPath, "utf8")), runUrl));
}
