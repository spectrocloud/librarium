#!/usr/bin/env node
// Writes the research findings as the job summary: what the report is, what to do, and one
// section per broken URL.
//
// Usage: node job-summary.mjs <research.json> <README URL> >> "$GITHUB_STEP_SUMMARY"

import fs from "node:fs";
import { fileURLToPath } from "node:url";

const LABELS = { "needs-human": "Needs a person", moved: "Moved", "false-positive": "False positive" };

/**
 * Totals the research cost that Claude Code reported for each researcher. A researcher that
 * stopped early, for example at the 10-minute limit, reports no cost, so the line says how many.
 */
export function costLine(results) {
  const known = results.map((result) => result.costUsd).filter(Number.isFinite);
  const total = known.reduce((sum, cost) => sum + cost, 0);
  const missing = results.length - known.length;
  const researchers = `${results.length} ${results.length === 1 ? "researcher" : "researchers"}`;
  return (
    `Research cost, as Claude Code reports it: $${total.toFixed(2)} for ${researchers}.` +
    (missing ? ` ${missing} stopped before reporting a cost.` : "")
  );
}

/**
 * Writes the agent's evidence as a plain-text block. The evidence comes from agents that read untrusted
 * web pages, so links, mentions, and formatting in it must not render. Backticks become quotes, so the
 * text cannot close the block.
 */
export function evidenceBlock(evidence) {
  return ["The agent's evidence:", "", "```text", evidence.replaceAll("`", "'"), "```"].join("\n");
}

/** Writes one broken URL's section. */
function section({ url, outcome, newUrl, evidence, pages }) {
  return [
    `### ${LABELS[outcome]}: ${url}`,
    ...(newUrl ? [`New URL: <${new URL(newUrl).href}>`, ""] : []),
    `Used on: ${pages.map((page) => `\`${page}\``).join(", ")}`,
    "",
    evidenceBlock(evidence),
  ].join("\n");
}

/**
 * Builds the summary. A reader's time goes first to what needs action: links that need a person,
 * then moved links. False positives need nothing, so they sit in a collapsed block. The evidence
 * comes from agents that read untrusted web pages, so it sits in a plain-text block, where links
 * and formatting do not render.
 */
export function jobSummary(results, readmeUrl) {
  const pick = (outcome) => results.filter((result) => result.outcome === outcome);
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const [needsHuman, moved, falsePositives] = [pick("needs-human"), pick("moved"), pick("false-positive")];
  const toFix = needsHuman.length + moved.length;
  const action = toFix
    ? [
        `**Action needed:** fix ${plural(toFix, "link", "links")}.`,
        "",
        ...(needsHuman.length
          ? [`- ${plural(needsHuman.length, "needs", "need")} a person to research the link.`]
          : []),
        ...(moved.length
          ? [
              `- ${moved.length} moved. The Pull Request section at the end of this summary lists the swaps, and ` +
                "any moved link that the script could not swap.",
            ]
          : []),
      ]
    : ["**Action needed:** none. Every flagged link works for a person."];
  const sections = [
    "## Broken Link Research",
    "Every Monday, a link check flags external links in the docs that might be broken. An AI agent looked into " +
      "each one, and its findings follow. A script swaps each moved link in a pull request, shown at the end " +
      "of this summary. Nothing in the docs changes until someone on the docs team merges it or makes the " +
      "edits.",
    action.join("\n"),
    `The agent can be wrong, so check each finding before you edit. [How to read this report](${readmeUrl})`,
    costLine(results),
    ...[...needsHuman, ...moved].map(section),
  ];
  if (falsePositives.length) {
    sections.push(
      [
        `<details><summary>${plural(falsePositives.length, "false positive", "false positives")}, no edit needed</summary>`,
        "",
        falsePositives.map(section).join("\n\n"),
        "",
        "</details>",
      ].join("\n")
    );
  }
  return `${sections.join("\n\n")}\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [researchPath, readmeUrl] = process.argv.slice(2);
  process.stdout.write(jobSummary(JSON.parse(fs.readFileSync(researchPath, "utf8")), readmeUrl));
}
