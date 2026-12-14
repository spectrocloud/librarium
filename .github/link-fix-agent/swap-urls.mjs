#!/usr/bin/env node
// Swaps each moved URL in the docs for the new URL that its researcher found. A script, not an agent, makes
// every edit, so the same research always makes the same changes.
//
// Usage: node swap-urls.mjs <research.json> <docs checkout> <fixes.json>
// swap-settings.json lists the files that the swap may change, as git pathspecs.
// Writes each moved finding that changed at least one file to fixes.json, with the files that it changed.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SETTINGS = path.join(path.dirname(fileURLToPath(import.meta.url)), "swap-settings.json");

// A URL in Markdown or MDX ends at whitespace, a closing parenthesis or bracket, a quote, an angle bracket, or
// a backtick.
export const URL_PATTERN = /https?:\/\/[^\s)\]"'<>`]+/g;

/**
 * Returns the URL as the link checker reports it: parsed, and without its #fragment. Text that does not parse
 * stays as it is, so it can match only itself.
 */
export function urlKey(text) {
  try {
    const url = new URL(text);
    url.hash = "";
    return url.href;
  } catch {
    return text;
  }
}

/**
 * Swaps every whole URL in `text` whose urlKey is a key of `newUrls`, a Map from old URL to new URL, and
 * returns the text and the old URLs that it swapped. A longer URL that starts with an old one stays as it is.
 * The old #fragment goes too, because the new page may not have that section. The researcher adds an anchor
 * to the new URL when one section of the new page holds the content.
 */
export function swapUrls(text, newUrls) {
  const swapped = new Set();
  const swappedText = text.replace(URL_PATTERN, (found) => {
    const newUrl = newUrls.get(urlKey(found));
    if (newUrl === undefined || newUrl === found) return found;
    swapped.add(urlKey(found));
    return newUrl;
  });
  return { text: swappedText, swapped };
}

/** Lists the files in `docsDir` that git tracks and that the pathspecs in swap-settings.json match. */
export function swapFiles(docsDir, settingsFile = SETTINGS) {
  const { files } = JSON.parse(fs.readFileSync(settingsFile, "utf8"));
  return execFileSync("git", ["-C", docsDir, "ls-files", "-z", "--", ...files], { encoding: "utf8" })
    .split("\0")
    .filter(Boolean);
}

/** Swaps the moved URLs from the research in the docs at `docsDir`, and saves the fixes that changed a file. */
export function main([researchPath, docsDir, fixesPath]) {
  const moved = JSON.parse(fs.readFileSync(researchPath, "utf8")).filter(({ outcome }) => outcome === "moved");
  const newUrls = new Map(moved.map(({ url, newUrl }) => [urlKey(url), newUrl]));
  const changedFiles = new Map(moved.map(({ url }) => [urlKey(url), []]));
  for (const file of swapFiles(docsDir)) {
    const fullPath = path.join(docsDir, file);
    const { text, swapped } = swapUrls(fs.readFileSync(fullPath, "utf8"), newUrls);
    if (!swapped.size) continue;
    fs.writeFileSync(fullPath, text);
    for (const oldUrl of swapped) changedFiles.get(oldUrl).push(file);
  }
  const fixes = [];
  for (const { url, newUrl, evidence } of moved) {
    const files = changedFiles.get(urlKey(url));
    if (files.length) {
      console.log(`Swapped ${url} in ${files.length} ${files.length === 1 ? "file" : "files"}.`);
      fixes.push({ url, newUrl, evidence, files });
    } else {
      console.log(`Found ${url} in no file that the swap may change, so nothing changed for it.`);
    }
  }
  fs.writeFileSync(fixesPath, `${JSON.stringify(fixes, null, 2)}\n`);
  console.log(`Saved ${fixes.length} ${fixes.length === 1 ? "fix" : "fixes"} to ${fixesPath}.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
