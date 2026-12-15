#!/usr/bin/env node
// Swaps each moved URL in the docs for the new URL that its researcher found. A script, not an agent, makes
// every edit, so the same research always makes the same changes.
//
// Usage: node swap-urls.mjs <research.json> <docs checkout> <fixes.json>
// swap-settings.json lists the files that the swap may change, as git pathspecs.
// Writes each moved finding to fixes.json, with the files that the swap changed and the pages where it left
// the old URL for a person.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SETTINGS = path.join(path.dirname(fileURLToPath(import.meta.url)), "swap-settings.json");

// A URL in Markdown or MDX ends at whitespace, a closing parenthesis or bracket, a quote, an angle bracket, or
// a backtick.
export const URL_PATTERN = /https?:\/\/[^\s)\]"'<>`]+/g;

// The swap writes each new URL into Markdown and MDX pages, so a new URL may hold only characters that end no
// link and start no formatting or code there: no parentheses, brackets, braces, quotes, pipes, asterisks,
// backticks, or spaces.
export const SAFE_URL = /^https?:\/\/[\w\-.~:/?#@!$&+,;=%]+$/;

// Punctuation that can follow a URL with no space, such as the full stop at the end of a sentence or the ** of
// bold text. URL_PATTERN takes it into the URL, so the URL no longer matches the link checker's.
const TRAILING_PUNCTUATION = /[.,;:!?*_\\|]+$/;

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
 * Maps the urlKey of each moved finding in the research to its new URL. research-links.mjs groups the report
 * by urlKey, so two moved findings with one key mean a bug, and the run stops. One Map entry would otherwise
 * hold only the last of their new URLs.
 */
export function movedUrls(results) {
  const newUrls = new Map();
  for (const { url, newUrl, outcome } of results) {
    if (outcome !== "moved") continue;
    const key = urlKey(url);
    if (newUrls.has(key))
      throw new Error(`Two moved findings share the URL ${key}, so the swap cannot pick its new URL.`);
    newUrls.set(key, newUrl);
  }
  return newUrls;
}

/**
 * Swaps every whole URL in `text` whose urlKey is a key of `newUrls`, a Map from old URL to new URL. Returns
 * the text, the old URLs that it swapped, and the old URLs that it found but left for a person. A longer URL
 * that starts with an old one stays as it is. The swap leaves an old URL as it is when:
 * - it has a #fragment, because the researcher never saw which section of the old page it pointed to;
 * - its new URL fails SAFE_URL, because the new URL would break the page;
 * - punctuation follows it with no space, because URL_PATTERN then takes the punctuation into the URL.
 */
export function swapUrls(text, newUrls) {
  const swapped = new Set();
  const left = new Set();
  const swappedText = text.replace(URL_PATTERN, (found) => {
    const key = urlKey(found);
    const newUrl = newUrls.get(key);
    if (newUrl === undefined) {
      const trimmedKey = urlKey(found.replace(TRAILING_PUNCTUATION, ""));
      if (newUrls.has(trimmedKey)) left.add(trimmedKey);
      return found;
    }
    if (newUrl === found) return found;
    if (found.includes("#") || !SAFE_URL.test(newUrl)) {
      left.add(key);
      return found;
    }
    swapped.add(key);
    return newUrl;
  });
  return { text: swappedText, swapped, left };
}

/** Lists the files in `docsDir` that git tracks and that the pathspecs in swap-settings.json match. */
export function swapFiles(docsDir, settingsFile = SETTINGS) {
  const { files } = JSON.parse(fs.readFileSync(settingsFile, "utf8"));
  return execFileSync("git", ["-C", docsDir, "ls-files", "-z", "--", ...files], { encoding: "utf8" })
    .split("\0")
    .filter(Boolean);
}

/**
 * Swaps the moved URLs from the research in the docs at `docsDir`. Saves each moved finding with the files
 * that the swap changed, and with the pages where it left the old URL: the pages where swapUrls left it, and
 * the report's pages for the URL that the swap did not change.
 */
export function main([researchPath, docsDir, fixesPath]) {
  const results = JSON.parse(fs.readFileSync(researchPath, "utf8"));
  const newUrls = movedUrls(results);
  const moved = results.filter(({ outcome }) => outcome === "moved");
  const changedFiles = new Map(moved.map(({ url }) => [urlKey(url), []]));
  const leftPages = new Map(moved.map(({ url }) => [urlKey(url), new Set()]));
  for (const file of swapFiles(docsDir)) {
    const fullPath = path.join(docsDir, file);
    const { text, swapped, left } = swapUrls(fs.readFileSync(fullPath, "utf8"), newUrls);
    if (swapped.size) fs.writeFileSync(fullPath, text);
    for (const oldUrl of swapped) changedFiles.get(oldUrl).push(file);
    for (const oldUrl of left) leftPages.get(oldUrl).add(file);
  }
  const fixes = moved.map(({ url, newUrl, evidence, pages }) => {
    const files = changedFiles.get(urlKey(url));
    // The developer portal check writes its pages as ./docs/..., so each page is normalized before the compare.
    const unchanged = pages.map((page) => path.posix.normalize(page)).filter((page) => !files.includes(page));
    const left = [...new Set([...leftPages.get(urlKey(url)), ...unchanged])].sort();
    if (files.length) console.log(`Swapped ${url} in ${files.length} ${files.length === 1 ? "file" : "files"}.`);
    if (left.length) console.log(`Left ${url} for a person on ${left.join(", ")}.`);
    return { url, newUrl, evidence, files, left };
  });
  fs.writeFileSync(fixesPath, `${JSON.stringify(fixes, null, 2)}\n`);
  console.log(`Saved the swaps for ${fixes.length} moved ${fixes.length === 1 ? "link" : "links"} to ${fixesPath}.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
