#!/usr/bin/env node
// Compares the swaps with a hand fix: the commit in which a person fixed the links of a recorded report by
// hand. The docs checkout holds the docs from before that commit, with the swaps made.
//
// Usage: node check-hand-fix.mjs <docs checkout> <hand fix commit>
// Exit 0: each file that the hand fix changed matches it line for line. Exit 1: otherwise, with the lines
// that differ. Files that only the swaps changed are listed, not graded, because a moved link that the person
// left as it was can change them.

import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

/**
 * Returns the files that the hand fix `commit` changed, the ones among them that the checkout at `docsDir`
 * does not match, and the files that changed in the checkout but not in the hand fix.
 */
export function compareWithHandFix(docsDir, commit) {
  const files = (...args) =>
    execFileSync("git", ["-C", docsDir, ...args], { encoding: "utf8" })
      .split("\0")
      .filter(Boolean);
  const handFixed = files("diff", "--name-only", "-z", `${commit}^`, commit);
  // A hand fix changes at least one file, and an empty list would compare the whole checkout instead.
  if (!handFixed.length) throw new Error(`The hand fix ${commit} changed no file.`);
  const differ = files("diff", "--name-only", "-z", commit, "--", ...handFixed);
  const others = files("diff", "--name-only", "-z").filter((file) => !handFixed.includes(file));
  return { handFixed, differ, others };
}

/** Compares the checkout at `docsDir` with the hand fix `commit`, and returns the exit code. */
export function main([docsDir, commit]) {
  const { handFixed, differ, others } = compareWithHandFix(docsDir, commit);
  if (differ.length) {
    console.log(`The swaps differ from the hand fix in ${commit} in these lines:`);
    console.log(
      execFileSync("git", ["-C", docsDir, "diff", "--no-color", "-U0", commit, "--", ...differ], { encoding: "utf8" })
    );
    return 1;
  }
  console.log(`The swaps match the hand fix line for line in all ${handFixed.length} files that it changed.`);
  if (others.length) {
    console.log("The swaps also changed these files, which the hand fix left as they were:");
    for (const file of others) console.log(`  ${file}`);
  }
  return 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
