import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { isSwapOnly, otherChanges } from "../check-link-fix-diff.mjs";
import { gitRepo } from "./git-repo.mjs";

const AGENT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OLD = "https://old.example/guide";
const NEW = "https://new.example/guide";
const NEW_URLS = new Map([[OLD, NEW]]);

test("isSwapOnly accepts a line with its moved URLs swapped, and a line that did not change", () => {
  assert.equal(isSwapOnly(`See the [guide](${OLD}).`, `See the [guide](${NEW}).`, NEW_URLS), true);
  assert.equal(isSwapOnly("No links here.", "No links here.", NEW_URLS), true);
});

// Each rejected line is a change that must not reach the pull request without a person seeing it.
test("isSwapOnly rejects a line that changed beyond a swap from the research", () => {
  for (const [before, after] of [
    [`See the [guide](${OLD}).`, `Read the [guide](${NEW}).`],
    [`See the [guide](${OLD}).`, `See the [guide](https://other.example/).`],
    [`See the [guide](https://kept.example/).`, `See the [guide](${NEW}).`],
    [`See the [guide](${OLD}).`, `See the [guide](${NEW}) and more.`],
  ]) {
    assert.equal(isSwapOnly(before, after, NEW_URLS), false, after);
  }
  // A new URL with a parenthesis ends the link early, so the line splits into different parts.
  const withParenthesis = `${NEW}_(v2)`;
  assert.equal(
    isSwapOnly(`[guide](${OLD}).`, `[guide](${withParenthesis}).`, new Map([[OLD, withParenthesis]])),
    false
  );
});

// The check passes only the swaps that swap-urls.mjs would make, so a swap from any other step cannot slip
// through: none for an old URL with a #fragment, and none to a new URL that fails SAFE_URL, such as one with a
// pipe, which does not split the line.
test("isSwapOnly rejects a swap of an old URL with a #fragment, and a swap to an unsafe new URL", () => {
  assert.equal(isSwapOnly(`See the [guide](${OLD}#a).`, `See the [guide](${NEW}).`, NEW_URLS), false);
  const withPipe = `${NEW}?view=a|b`;
  assert.equal(isSwapOnly(`[guide](${OLD})`, `[guide](${withPipe})`, new Map([[OLD, withPipe]])), false);
});

test("otherChanges lists added, deleted, and reshaped files, and each line beyond a swap", () => {
  const changes = [
    { file: "docs/ok.md", status: "M", before: `[a](${OLD})\nText\n`, after: `[a](${NEW})\nText\n` },
    { file: "docs/new.md", status: "A" },
    { file: "docs/gone.md", status: "D" },
    { file: "docs/longer.md", status: "M", before: "One\n", after: "One\nTwo\n" },
    { file: "docs/edited.md", status: "M", before: `[a](${OLD})\nText\n`, after: `[a](${NEW})\nNew text\n` },
  ];
  assert.deepEqual(otherChanges(changes, NEW_URLS), [
    "docs/new.md: git status A, but the swap only modifies files",
    "docs/gone.md: git status D, but the swap only modifies files",
    "docs/longer.md: lines were added or removed",
    "docs/edited.md:2: this line changed beyond a URL swap",
  ]);
});

// The research file sits in the checkout, untracked. Files that git does not track never reach the commit, so
// the check leaves them alone.
function checkDiff(dir) {
  const research = path.join(dir, "research.json");
  fs.writeFileSync(research, JSON.stringify([{ url: OLD, outcome: "moved", newUrl: NEW, evidence: "", pages: [] }]));
  return spawnSync(process.execPath, [path.join(AGENT, "check-link-fix-diff.mjs"), research, dir], {
    encoding: "utf8",
  });
}

test("check-link-fix-diff.mjs passes a checkout where only the swaps changed", (t) => {
  const dir = gitRepo(t, { "docs/a.md": `[a](${OLD})\n`, "docs/b.md": "Text\n" });
  fs.writeFileSync(path.join(dir, "docs/a.md"), `[a](${NEW})\n`);
  const run = checkDiff(dir);
  assert.equal(run.status, 0, run.stdout + run.stderr);
  assert.equal(run.stdout, "Every change in the 1 changed file is a URL swap from the research.\n");
});

test("check-link-fix-diff.mjs fails a checkout where another tracked file changed", (t) => {
  const dir = gitRepo(t, { "docs/a.md": `[a](${OLD})\n`, "package-lock.json": "{}\n" });
  fs.writeFileSync(path.join(dir, "docs/a.md"), `[a](${NEW})\n`);
  fs.writeFileSync(path.join(dir, "package-lock.json"), '{"changed": true}\n');
  const run = checkDiff(dir);
  assert.equal(run.status, 1);
  assert.equal(
    run.stdout,
    [
      "The docs changed beyond the URL swaps from the research, so no pull request opens:",
      "- package-lock.json:1: this line changed beyond a URL swap",
      "",
    ].join("\n")
  );
});
