import assert from "node:assert/strict";
import { test } from "node:test";

import { costLine, jobSummary } from "../job-summary.mjs";

const README =
  "https://github.com/spectrocloud/librarium/blob/abc/.github/link-fix-agent/README.md#read-the-weekly-report";

// Pins the layout that a person reads to make the edits: what the report is and what to do first, then the
// links that need action, with false positives collapsed. Backticks in the evidence become quotes, so planted
// text cannot close the plain-text block and render as markdown.
test("jobSummary opens with what to do, then lists the links that need action, with false positives collapsed", () => {
  const results = [
    {
      url: "https://portal.example/",
      pages: ["docs/z.md"],
      outcome: "false-positive",
      newUrl: "",
      evidence: "Sign-in.",
      costUsd: 0.05,
    },
    {
      url: "https://old.example/page",
      pages: ["docs/x.md", "_partials/_y.mdx"],
      outcome: "moved",
      newUrl: "https://new.example/page",
      evidence: "Redirects (301) to the new page, title `Page`.",
      costUsd: 0.12,
    },
  ];
  assert.equal(
    jobSummary(results, README),
    [
      "## Broken Link Research",
      "",
      "Every Monday, a link check flags external links in the docs that might be broken. An AI agent looked into " +
        "each one, and its findings follow. A script swaps each moved link in a pull request, shown at the end " +
        "of this summary. Nothing in the docs changes until someone on the docs team merges it or makes the " +
        "edits.",
      "",
      "**Action needed:** fix 1 link.",
      "",
      "- 1 moved. The Pull Request section at the end of this summary lists the swaps, and any moved link that " +
        "the script could not swap.",
      "",
      `The agent can be wrong, so check each finding before you edit. [How to read this report](${README})`,
      "",
      "Research cost, as Claude Code reports it: $0.17 for 2 researchers.",
      "",
      "### Moved: https://old.example/page",
      "New URL: <https://new.example/page>",
      "",
      "Used on: `docs/x.md`, `_partials/_y.mdx`",
      "",
      "The agent's evidence:",
      "",
      "```text",
      "Redirects (301) to the new page, title 'Page'.",
      "```",
      "",
      "<details><summary>1 false positive, no edit needed</summary>",
      "",
      "### False positive: https://portal.example/",
      "Used on: `docs/z.md`",
      "",
      "The agent's evidence:",
      "",
      "```text",
      "Sign-in.",
      "```",
      "",
      "</details>",
      "",
    ].join("\n")
  );
});

// The action line is the first thing a reader acts on. A week of only false positives must say plainly that
// nothing needs an edit, and links that need a person come before everything else.
test("jobSummary says no action is needed when every link is a false positive", () => {
  const falsePositive = {
    url: "https://a.example/",
    pages: ["docs/a.md"],
    outcome: "false-positive",
    newUrl: "",
    evidence: "",
  };
  const needsHuman = {
    url: "https://b.example/",
    pages: ["docs/b.md"],
    outcome: "needs-human",
    newUrl: "",
    evidence: "",
  };
  const lines = (summary) => summary.split("\n");
  assert.ok(
    lines(jobSummary([falsePositive, falsePositive], README)).includes(
      "**Action needed:** none. Every flagged link works for a person."
    )
  );
  const mixed = lines(jobSummary([falsePositive, needsHuman, needsHuman], README));
  assert.ok(mixed.includes("**Action needed:** fix 2 links."));
  assert.ok(mixed.includes("- 2 need a person to research the link."));
  assert.ok(
    mixed.indexOf("### Needs a person: https://b.example/") <
      mixed.indexOf("<details><summary>1 false positive, no edit needed</summary>")
  );
});

// This newUrl passes isValidAnswer, so the summary must defuse it. Markdown planted in it, such as a fake
// "Sign in" link, must render as one harmless URL, not as a clickable phishing link.
test("jobSummary writes the new URL as one autolink, so markdown in it does not render", () => {
  const summary = jobSummary(
    [
      {
        url: "https://old.example/page",
        pages: ["docs/x.md"],
        outcome: "moved",
        newUrl: "https://new.example/page\n\n**Act:** [Sign in](https://phish.example/) <b>",
        evidence: "",
      },
    ],
    README
  );
  assert.equal(
    summary.split("\n").find((line) => line.startsWith("New URL:")),
    "New URL: <https://new.example/page**Act:**%20[Sign%20in](https://phish.example/)%20%3Cb%3E>"
  );
});

// The cost line totals what each researcher reported. A researcher cut off at the time limit reports no cost,
// so the line says how many are missing rather than show a total that looks complete.
test("costLine totals the reported costs and counts the researchers that reported none", () => {
  assert.equal(
    costLine([{ costUsd: 0.1 }, { costUsd: 0.234 }]),
    "Research cost, as Claude Code reports it: $0.33 for 2 researchers."
  );
  assert.equal(
    costLine([{ costUsd: 0.1 }, { costUsd: null }]),
    "Research cost, as Claude Code reports it: $0.10 for 2 researchers. 1 stopped before reporting a cost."
  );
});
