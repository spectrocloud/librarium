import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { swapFiles, swapUrls, urlKey } from "../swap-urls.mjs";
import { gitRepo } from "./git-repo.mjs";

const AGENT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OLD = "https://old.example/guide";
const NEW = "https://new.example/guide";

test("urlKey drops the fragment and parses the URL as the link checker does", () => {
  assert.equal(urlKey("https://Old.example/guide#setup"), OLD);
  assert.equal(urlKey("https://old.example"), "https://old.example/");
  assert.equal(urlKey("https://a:b:c"), "https://a:b:c");
});

// The swap writes into Markdown and MDX, so it must find each URL where a link ends it, and only whole URLs.
test("swapUrls swaps the whole URL in links, attributes, and plain text", () => {
  const newUrls = new Map([[OLD, NEW]]);
  const text = [
    `Read the [guide](${OLD}).`,
    `<a href="${OLD}">guide</a>`,
    `See ${OLD} for more.`,
    `[ref]: ${OLD}`,
  ].join("\n");
  const { text: swapped, swapped: oldUrls } = swapUrls(text, newUrls);
  assert.equal(swapped, text.replaceAll(OLD, NEW));
  assert.deepEqual([...oldUrls], [OLD]);
});

// The moved-links report has https://www.ibm.com/docs/en/kubecost and a longer URL that starts with it. A swap of
// the shorter one must leave the longer one alone.
test("swapUrls leaves a longer URL that starts with the old one as it is", () => {
  const text = `[a](${OLD}/install) and [b](${OLD}?topic=x)`;
  assert.deepEqual(swapUrls(text, new Map([[OLD, NEW]])), { text, swapped: new Set() });
});

// The old section may not exist on the new page, so the old anchor goes. The new URL keeps its own anchor.
test("swapUrls replaces the old anchor with the new URL as the researcher gave it", () => {
  assert.equal(swapUrls(`[a](${OLD}#install)`, new Map([[OLD, NEW]])).text, `[a](${NEW})`);
  assert.equal(swapUrls(`[a](${OLD}#install)`, new Map([[OLD, `${NEW}#setup`]])).text, `[a](${NEW}#setup)`);
});

test("swapUrls reports no swap when the new URL is the text already there", () => {
  assert.deepEqual(swapUrls(`[a](${OLD})`, new Map([[OLD, OLD]])).swapped, new Set());
});

// swap-settings.json is the policy for which files the swap may change. docs/deprecated/ stays as it is, because
// the weekly link check skips it, and so did the hand fix of the moved-links report.
test("swapFiles lists the Markdown and MDX files under docs/ and _partials/, except docs/deprecated/", (t) => {
  const dir = gitRepo(t, {
    "docs/a.md": "",
    "docs/deep/b.mdx": "",
    "_partials/_c.mdx": "",
    "docs/deprecated/d.md": "",
    "docs/e.json": "",
    "scripts/f.md": "",
  });
  assert.deepEqual(swapFiles(dir).sort(), ["_partials/_c.mdx", "docs/a.md", "docs/deep/b.mdx"]);
});

test("swap-urls.mjs swaps the moved URLs and saves each fix with the files that it changed", (t) => {
  const dir = gitRepo(t, {
    "docs/a.md": `[a](${OLD})\n[b](https://gone.example/)\n`,
    "_partials/_b.mdx": `[a](${OLD}#part)\n`,
    "docs/deprecated/c.md": `[a](${OLD})\n`,
  });
  const research = path.join(dir, "research.json");
  const fixes = path.join(dir, "fixes.json");
  fs.writeFileSync(
    research,
    JSON.stringify([
      { url: OLD, outcome: "moved", newUrl: NEW, evidence: "Title", pages: ["docs/a.md"] },
      { url: "https://missing.example/", outcome: "moved", newUrl: NEW, evidence: "Title", pages: ["docs/x.md"] },
      { url: "https://gone.example/", outcome: "needs-human", newUrl: "", evidence: "404", pages: ["docs/a.md"] },
    ])
  );
  const run = spawnSync(process.execPath, [path.join(AGENT, "swap-urls.mjs"), research, dir, fixes], {
    encoding: "utf8",
  });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(fs.readFileSync(path.join(dir, "docs/a.md"), "utf8"), `[a](${NEW})\n[b](https://gone.example/)\n`);
  assert.equal(fs.readFileSync(path.join(dir, "_partials/_b.mdx"), "utf8"), `[a](${NEW})\n`);
  assert.equal(fs.readFileSync(path.join(dir, "docs/deprecated/c.md"), "utf8"), `[a](${OLD})\n`);
  assert.deepEqual(JSON.parse(fs.readFileSync(fixes, "utf8")), [
    { url: OLD, newUrl: NEW, evidence: "Title", files: ["_partials/_b.mdx", "docs/a.md"] },
  ]);
  assert.equal(
    run.stdout,
    [
      `Swapped ${OLD} in 2 files.`,
      "Found https://missing.example/ in no file that the swap may change, so nothing changed for it.",
      `Saved 1 fix to ${fixes}.`,
      "",
    ].join("\n")
  );
});
