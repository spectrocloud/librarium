#!/usr/bin/env node
// Grades an eval. Compares the research with the eval's answer key, which lists
// the new URLs that a person chose when they fixed the same report by hand.
//
// Usage: node check-answer-key.mjs <answer-key.json> <research.json>
// The answer key maps each old URL to its new URL.
// Exit 0: every old URL was researched as moved to its new URL. Exit 1: otherwise.

import fs from "node:fs";
import { fileURLToPath } from "node:url";

/** Returns one line for each old URL whose research does not match the answer key. */
export function mismatches(answerKey, results) {
  const normalize = (url) => new URL(url).href;
  return Object.entries(answerKey).flatMap(([oldUrl, newUrl]) => {
    const result = results.find((r) => normalize(r.url) === normalize(oldUrl));
    if (!result) return [`${oldUrl}: not researched`];
    if (result.outcome !== "moved" || normalize(result.newUrl) !== normalize(newUrl)) {
      return [`${oldUrl}: expected ${newUrl}, got ${result.outcome} ${result.newUrl}`.trim()];
    }
    return [];
  });
}

function main([answerKeyPath, researchPath]) {
  const answerKey = JSON.parse(fs.readFileSync(answerKeyPath, "utf8"));
  const found = mismatches(answerKey, JSON.parse(fs.readFileSync(researchPath, "utf8")));
  const total = Object.keys(answerKey).length;
  console.log(`Answer key: ${total - found.length} of ${total} new URLs match.`);
  for (const line of found) console.log(`- ${line}`);
  return found.length ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
