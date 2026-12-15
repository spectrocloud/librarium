#!/usr/bin/env node
// Checks the docs checkout right before the fix is committed. Every changed line must be the old line with
// moved URLs swapped for the new URLs from the research, and nothing else may change. The check reads the
// checkout as it is, so it also catches a tracked file that an earlier step changed, such as the link report
// build, which the commit would otherwise take along.
//
// Usage: node check-link-fix-diff.mjs <research.json> <docs checkout>
// Exit 0: every change is a swap from the research. Exit 1: otherwise, with one line for each other change.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { SAFE_URL, URL_PATTERN, urlKey } from "./swap-urls.mjs";

// URL_PATTERN as one capturing group, so that split() keeps each URL at an odd index.
const URL_SPLIT = new RegExp(`(${URL_PATTERN.source})`);

/**
 * True when `after` is `before` with zero or more of its URLs swapped for their new URLs in `newUrls`, a Map
 * from old URL to new URL, and with no other change. A swap passes only where swapUrls would make it: the old
 * URL has no #fragment, and the new URL passes SAFE_URL. A new URL that holds a character that ends a URL
 * splits into more parts, so it fails too.
 */
export function isSwapOnly(before, after, newUrls) {
  const oldParts = before.split(URL_SPLIT);
  const newParts = after.split(URL_SPLIT);
  if (oldParts.length !== newParts.length) return false;
  const isAllowedSwap = (oldUrl, newUrl) =>
    !oldUrl.includes("#") && SAFE_URL.test(newUrl) && newUrls.get(urlKey(oldUrl)) === newUrl;
  return oldParts.every((part, i) => part === newParts[i] || (i % 2 === 1 && isAllowedSwap(part, newParts[i])));
}

/**
 * Returns one line for each change that is not a swap from `newUrls`. Each change has the file, its git
 * status, and, for a modified file, its text before and after. The swap only modifies files and never adds or
 * removes a line, so any other change fails.
 */
export function otherChanges(changes, newUrls) {
  return changes.flatMap(({ file, status, before, after }) => {
    if (status !== "M") return [`${file}: git status ${status}, but the swap only modifies files`];
    const oldLines = before.split("\n");
    const newLines = after.split("\n");
    if (oldLines.length !== newLines.length) return [`${file}: lines were added or removed`];
    return oldLines.flatMap((line, i) =>
      isSwapOnly(line, newLines[i], newUrls) ? [] : [`${file}:${i + 1}: this line changed beyond a URL swap`]
    );
  });
}

/** Reads the changes to tracked files in the checkout at `docsDir`, against its HEAD commit. */
function readChanges(docsDir) {
  const git = (...args) => execFileSync("git", ["-C", docsDir, ...args], { encoding: "utf8", maxBuffer: 1 << 28 });
  const fields = git("diff", "--name-status", "--no-renames", "-z", "HEAD").split("\0").filter(Boolean);
  const changes = [];
  for (let i = 0; i < fields.length; i += 2) {
    const [status, file] = [fields[i], fields[i + 1]];
    changes.push(
      status === "M"
        ? {
            file,
            status,
            before: git("show", `HEAD:${file}`),
            after: fs.readFileSync(path.join(docsDir, file), "utf8"),
          }
        : { file, status }
    );
  }
  return changes;
}

/** Checks the checkout at `docsDir` against the moved findings in the research, and returns the exit code. */
export function main([researchPath, docsDir]) {
  const moved = JSON.parse(fs.readFileSync(researchPath, "utf8")).filter(({ outcome }) => outcome === "moved");
  const newUrls = new Map(moved.map(({ url, newUrl }) => [urlKey(url), newUrl]));
  const changes = readChanges(docsDir);
  const problems = otherChanges(changes, newUrls);
  if (problems.length) {
    console.log(`The docs changed beyond the URL swaps from the research, so no pull request opens:`);
    for (const problem of problems) console.log(`- ${problem}`);
    return 1;
  }
  const files = `${changes.length} changed ${changes.length === 1 ? "file" : "files"}`;
  console.log(`Every change in the ${files} is a URL swap from the research.`);
  return 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
