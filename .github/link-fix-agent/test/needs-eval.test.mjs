import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { answerChanges, readTriggers } from "../needs-eval.mjs";

const AGENT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO = path.join(AGENT, "..", "..");
const DIR = ".github/link-fix-agent";

// The prompt, the model, and the SDK change the answers, and only the eval measures that. Files that
// cannot change the answers, such as the README, the tests, and the Slack scripts, must not cost money.
test("answerChanges picks the prompt, the settings, and the SDK, and skips everything else", () => {
  const changed = [
    `${DIR}/README.md`,
    `${DIR}/prompts/research.md`,
    `${DIR}/test/research-links.test.mjs`,
    `${DIR}/research-settings.json`,
    `${DIR}/slack-message.mjs`,
    `${DIR}/package-lock.json`,
    ".github/workflows/link-fix-agent.yaml",
  ];
  assert.deepEqual(answerChanges(changed, readTriggers()), [
    `${DIR}/prompts/research.md`,
    `${DIR}/research-settings.json`,
    `${DIR}/package-lock.json`,
  ]);
});

// A trigger that ends in / covers a folder. Any other trigger is one file, so a file whose name only
// starts the same way does not match.
test("answerChanges matches a folder by prefix and a file exactly", () => {
  const triggers = [`${DIR}/prompts/`, `${DIR}/research-links.mjs`];
  assert.deepEqual(
    answerChanges([`${DIR}/prompts/new.md`, `${DIR}/prompts-old.md`, `${DIR}/research-links.mjs.bak`], triggers),
    [`${DIR}/prompts/new.md`]
  );
});

// A renamed prompt or settings file would silently stop triggering the eval, so every listed path
// must exist.
test("every path in eval-triggers.json exists in the repository", () => {
  for (const trigger of readTriggers()) {
    assert.ok(fs.existsSync(path.join(REPO, trigger)), `${trigger} does not exist`);
  }
});

// The workflow pipes the pull request's changed files into the script and runs the eval when it prints
// anything.
test("needs-eval.mjs prints the files that can change the answers, and nothing otherwise", () => {
  const run = (files) =>
    spawnSync(process.execPath, [path.join(AGENT, "needs-eval.mjs")], { input: files.join("\n"), encoding: "utf8" })
      .stdout;
  assert.equal(run([`${DIR}/README.md`, `${DIR}/prompts/research.md`]), `${DIR}/prompts/research.md\n`);
  assert.equal(run([`${DIR}/README.md`]), "");
});
