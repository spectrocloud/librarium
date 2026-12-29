#!/usr/bin/env node
// Decides whether a pull request runs the moved-links eval, the paid test with real researchers on the
// live web. Unit tests cannot show how a change to the prompt, the model, or the Claude Agent SDK changes
// the answers, so a pull request that changes a file in eval-triggers.json runs the eval.
//
// Usage: git diff --name-only <base> <head> | node needs-eval.mjs
// Prints each changed file that can change the answers, one per line, and nothing when none can.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TRIGGERS = path.join(path.dirname(fileURLToPath(import.meta.url)), "eval-triggers.json");

/** Reads the paths that can change the answers. A path that ends in / covers every file under it. */
export function readTriggers(file = TRIGGERS) {
  return JSON.parse(fs.readFileSync(file, "utf8")).paths;
}

/** Returns the changed files that can change the answers, in the order given. */
export function answerChanges(changedFiles, triggers) {
  return changedFiles.filter((file) =>
    triggers.some((trigger) => (trigger.endsWith("/") ? file.startsWith(trigger) : file === trigger))
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const changed = fs.readFileSync(0, "utf8").split("\n").filter(Boolean);
  process.stdout.write(
    answerChanges(changed, readTriggers())
      .map((file) => `${file}\n`)
      .join("")
  );
}
