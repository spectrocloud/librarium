import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { movedUrls, swapFiles, swapUrls, urlKey } from "../swap-urls.mjs";
import { gitRepo } from "./git-repo.mjs";

const AGENT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OLD = "https://old.example/guide";
const NEW = "https://new.example/guide";

test("urlKey drops the fragment and parses the URL as the link checker does", () => {
  assert.equal(urlKey("https://Old.example/guide#setup"), OLD);
  assert.equal(urlKey("https://old.example"), "https://old.example/");
  assert.equal(urlKey("https://a:b:c"), "https://a:b:c");
});

test("movedUrls maps each moved finding's urlKey to its new URL", () => {
  const results = [
    { url: "https://Old.example/guide", outcome: "moved", newUrl: NEW },
    { url: "https://gone.example/", outcome: "needs-human", newUrl: "" },
  ];
  assert.deepEqual(movedUrls(results), new Map([[OLD, NEW]]));
});

// research-links.mjs groups the report by urlKey, so this cannot happen without a bug. If it did, one Map entry
// would hold only the last new URL, while the pull request listed both.
test("movedUrls stops the run when two moved findings share a urlKey", () => {
  const results = [
    { url: "https://Example.com/a", outcome: "moved", newUrl: "https://new.example/a" },
    { url: "https://example.com/a", outcome: "moved", newUrl: "https://new.example/b" },
  ];
  assert.throws(() => movedUrls(results), {
    message: "Two moved findings share the URL https://example.com/a, so the swap cannot pick its new URL.",
  });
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
  assert.deepEqual(swapUrls(text, new Map([[OLD, NEW]])), { text, swapped: new Set(), left: new Set() });
});

// The researcher sees the URL without its #fragment, so it never learns which section the docs pointed to. Two
// links to different sections of the old page would otherwise both land on the one new URL. The moved-links
// report has such a link: docs.kubecost.com/architecture/pricing-sources-matrix#cloud-provider-on-demand-api.
test("swapUrls leaves an old URL with a #fragment for a person", () => {
  for (const newUrl of [NEW, `${NEW}#setup`]) {
    const text = `[a](${OLD}#install) and [b](${OLD})`;
    assert.deepEqual(swapUrls(text, new Map([[OLD, newUrl]])), {
      text: `[a](${OLD}#install) and [b](${newUrl})`,
      swapped: new Set([OLD]),
      left: new Set([OLD]),
    });
  }
});

// A parenthesis ends a Markdown link, a pipe ends a table cell, and a brace starts an MDX expression, so the swap
// never writes such a new URL. The research keeps it, and the pull request lists the link for a person.
test("swapUrls leaves an old URL whose new URL would break the page", () => {
  for (const newUrl of ["https://en.wikipedia.org/wiki/Bond_(finance)", `${NEW}?view=a|b`, `${NEW}#{section}`]) {
    const text = `[a](${OLD})`;
    assert.deepEqual(
      swapUrls(text, new Map([[OLD, newUrl]])),
      { text, swapped: new Set(), left: new Set([OLD]) },
      newUrl
    );
  }
});

// In "see https://old.example/guide." URL_PATTERN takes the full stop into the URL, so the URL does not match the
// link checker's. The swap must not miss it without a word, so it reports the URL as left.
test("swapUrls reports an old URL with punctuation right after it as left", () => {
  for (const text of [`See ${OLD}.`, `See ${OLD}, then`, `**${OLD}**`, `| ${OLD}| row |`, `${OLD}\\_`]) {
    assert.deepEqual(swapUrls(text, new Map([[OLD, NEW]])), { text, swapped: new Set(), left: new Set([OLD]) }, text);
  }
});

test("swapUrls reports no swap when the new URL is the text already there", () => {
  assert.deepEqual(swapUrls(`[a](${OLD})`, new Map([[OLD, OLD]])), {
    text: `[a](${OLD})`,
    swapped: new Set(),
    left: new Set(),
  });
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

// Each moved link ends up in fixes.json with the files that the swap changed and the pages where it left the
// old URL, so the pull request can list every link that still needs a person.
test("swap-urls.mjs swaps the moved URLs and saves each moved link with its changed files and left pages", (t) => {
  const PAREN = "https://en.wikipedia.org/wiki/Bond_(finance)";
  const dir = gitRepo(t, {
    "docs/a.md": `[a](${OLD})\n[b](https://gone.example/)\n[p](https://paren.example/)\n`,
    "docs/b.md": `See ${OLD}.\n`,
    "_partials/_b.mdx": `[a](${OLD})\n[a](${OLD}#part)\n`,
    "docs/deprecated/c.md": `[a](${OLD})\n`,
  });
  const research = path.join(dir, "research.json");
  const fixes = path.join(dir, "fixes.json");
  fs.writeFileSync(
    research,
    JSON.stringify([
      { url: OLD, outcome: "moved", newUrl: NEW, evidence: "Title", pages: ["docs/a.md", "docs/b.md"] },
      { url: "https://missing.example/", outcome: "moved", newUrl: NEW, evidence: "Title", pages: ["./docs/x.md"] },
      { url: "https://paren.example/", outcome: "moved", newUrl: PAREN, evidence: "Title", pages: ["./docs/a.md"] },
      { url: "https://gone.example/", outcome: "needs-human", newUrl: "", evidence: "404", pages: ["docs/a.md"] },
    ])
  );
  const run = spawnSync(process.execPath, [path.join(AGENT, "swap-urls.mjs"), research, dir, fixes], {
    encoding: "utf8",
  });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(
    fs.readFileSync(path.join(dir, "docs/a.md"), "utf8"),
    `[a](${NEW})\n[b](https://gone.example/)\n[p](https://paren.example/)\n`
  );
  assert.equal(fs.readFileSync(path.join(dir, "docs/b.md"), "utf8"), `See ${OLD}.\n`);
  assert.equal(fs.readFileSync(path.join(dir, "_partials/_b.mdx"), "utf8"), `[a](${NEW})\n[a](${OLD}#part)\n`);
  assert.equal(fs.readFileSync(path.join(dir, "docs/deprecated/c.md"), "utf8"), `[a](${OLD})\n`);
  assert.deepEqual(JSON.parse(fs.readFileSync(fixes, "utf8")), [
    {
      url: OLD,
      newUrl: NEW,
      evidence: "Title",
      files: ["_partials/_b.mdx", "docs/a.md"],
      left: ["_partials/_b.mdx", "docs/b.md"],
    },
    { url: "https://missing.example/", newUrl: NEW, evidence: "Title", files: [], left: ["docs/x.md"] },
    { url: "https://paren.example/", newUrl: PAREN, evidence: "Title", files: [], left: ["docs/a.md"] },
  ]);
  assert.equal(
    run.stdout,
    [
      `Swapped ${OLD} in 2 files.`,
      `Left ${OLD} for a person on _partials/_b.mdx, docs/b.md.`,
      "Left https://missing.example/ for a person on docs/x.md.",
      "Left https://paren.example/ for a person on docs/a.md.",
      `Saved the swaps for 3 moved links to ${fixes}.`,
      "",
    ].join("\n")
  );
});
