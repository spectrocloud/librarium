import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { compareWithHandFix } from "../check-hand-fix.mjs";
import { git, gitRepo } from "./git-repo.mjs";

const AGENT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OLD = "https://old.example/guide";
const NEW = "https://new.example/guide";

// A repository like the eval's: the docs, then a hand fix of docs/a.md and docs/b.md on top. The checkout goes
// back to the docs from before the hand fix, as the eval's does. Returns the folder and the hand fix commit.
function beforeHandFix(t) {
  const dir = gitRepo(t, { "docs/a.md": `[a](${OLD})\n`, "docs/b.md": `[b](${OLD})\n`, "docs/c.md": `[c](${OLD})\n` });
  fs.writeFileSync(path.join(dir, "docs/a.md"), `[a](${NEW})\n`);
  fs.writeFileSync(path.join(dir, "docs/b.md"), `[b](${NEW})\n`);
  git(dir, "commit", "-qam", "hand fix");
  const handFix = git(dir, "rev-parse", "HEAD").trim();
  git(dir, "checkout", "-q", "--detach", `${handFix}^`);
  return { dir, handFix };
}

const checkHandFix = (dir, handFix) =>
  spawnSync(process.execPath, [path.join(AGENT, "check-hand-fix.mjs"), dir, handFix], { encoding: "utf8" });

// A moved link that the person left as it was can change other files, so those are listed but not graded.
test("check-hand-fix.mjs passes when each hand-fixed file matches, and lists the other changed files", (t) => {
  const { dir, handFix } = beforeHandFix(t);
  fs.writeFileSync(path.join(dir, "docs/a.md"), `[a](${NEW})\n`);
  fs.writeFileSync(path.join(dir, "docs/b.md"), `[b](${NEW})\n`);
  fs.writeFileSync(path.join(dir, "docs/c.md"), `[c](${NEW})\n`);
  assert.deepEqual(compareWithHandFix(dir, handFix), {
    handFixed: ["docs/a.md", "docs/b.md"],
    differ: [],
    others: ["docs/c.md"],
  });
  const run = checkHandFix(dir, handFix);
  assert.equal(run.status, 0, run.stdout + run.stderr);
  assert.equal(
    run.stdout,
    [
      "The swaps match the hand fix line for line in all 2 files that it changed.",
      "The swaps also changed these files, which the hand fix left as they were:",
      "  docs/c.md",
      "",
    ].join("\n")
  );
});

test("check-hand-fix.mjs fails when a hand-fixed file differs, and shows the lines", (t) => {
  const { dir, handFix } = beforeHandFix(t);
  fs.writeFileSync(path.join(dir, "docs/a.md"), `[a](${NEW})\n`);
  const run = checkHandFix(dir, handFix);
  assert.equal(run.status, 1);
  assert.match(run.stdout, new RegExp(`^The swaps differ from the hand fix in ${handFix} in these lines:\n`));
  assert.match(run.stdout, /\n-\[b\]\(https:\/\/new\.example\/guide\)\n\+\[b\]\(https:\/\/old\.example\/guide\)\n/);
  assert.doesNotMatch(run.stdout, /docs\/a\.md/);
});
