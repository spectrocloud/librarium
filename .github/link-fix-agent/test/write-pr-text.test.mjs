import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { prBody } from "../write-pr-text.mjs";

const AGENT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const RUN = "https://github.com/spectrocloud/librarium/actions/runs/1";
const RESULTS = [
  { url: "https://old.example/a", pages: ["docs/a.md"], outcome: "moved", newUrl: "https://new.example/a" },
  { url: "https://gone.example/", pages: ["docs/b.md", "_partials/_c.mdx"], outcome: "needs-human", newUrl: "" },
  { url: "https://portal.example/", pages: ["docs/d.md"], outcome: "false-positive", newUrl: "" },
];
const FIXES = [
  {
    url: "https://old.example/a",
    newUrl: "https://new.example/a",
    evidence: "Redirects to the new page, title `A`. Thanks @someone.",
    files: ["docs/a.md", "_partials/_a.mdx"],
    left: ["docs/e.md"],
  },
  {
    url: "https://old.example/b",
    newUrl: "https://en.wikipedia.org/wiki/Bond_(finance)",
    evidence: "Title",
    files: [],
    left: ["docs/f.md"],
  },
];

// Pins the body that a reviewer reads. It says which part an agent did and which part a script did, and it
// lists only what the reviewer needs: each fix with its evidence, the links that need a person, and the changed
// pages. A moved link that the swap left on a page needs a person too, with its new URL, so no moved link is lost
// between the job summary and the pull request. The evidence sits in a plain-text block, so a mention or a link in web text does not render or notify
// anyone, and backticks become quotes, so the text cannot close the block.
test("prBody lists each fix with its evidence, the links that need a person, and the changed pages", () => {
  assert.equal(
    prBody(RESULTS, FIXES, RUN),
    [
      "## 📝 Describe the Change",
      "",
      "This pull request fixes the moved links from the weekly check of the docs' external links. An AI agent " +
        "researched each broken link and found the new URL. A script then swapped the old URLs for the new ones. " +
        `No agent edited the docs. The [run summary](${RUN}) has every finding.`,
      "",
      "The agent can be wrong. Before you approve, open each new URL and check that it covers the same topic as " +
        "the old one.",
      "",
      "## Moved Links",
      "",
      "### https://old.example/a",
      "New URL: <https://new.example/a>",
      "",
      "Changed in 2 files.",
      "",
      "The agent's evidence:",
      "",
      "```text",
      "Redirects to the new page, title 'A'. Thanks @someone.",
      "```",
      "",
      "## Needs a Person",
      "",
      "This pull request leaves these links as they are. Fix each one by hand.",
      "",
      "- https://old.example/a moved to <https://new.example/a>. The swap left it on `docs/e.md`.",
      "- https://old.example/b moved to <https://en.wikipedia.org/wiki/Bond_(finance)>. The swap left it on " +
        "`docs/f.md`. The new URL has a character that would break the page.",
      "- https://gone.example/ has no new URL. Used on `docs/b.md`, `_partials/_c.mdx`.",
      "",
      "---",
      "",
      "## 💻 Changed Pages",
      "",
      "- `_partials/_a.mdx`",
      "- `docs/a.md`",
      "",
      "---",
      "",
      "## 🎫 Jira Tickets",
      "",
      "None. The weekly link check found these links.",
    ].join("\n")
  );
});

test("prBody leaves out the Needs a Person section when every link has a fix or works", () => {
  assert.doesNotMatch(
    prBody(
      RESULTS.filter(({ outcome }) => outcome !== "needs-human"),
      [{ ...FIXES[0], left: [] }],
      RUN
    ),
    /Needs a Person/
  );
});

test("write-pr-text.mjs writes the body for the saved research and fixes", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "link-fix-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const [research, fixes] = [path.join(dir, "research.json"), path.join(dir, "fixes.json")];
  fs.writeFileSync(research, JSON.stringify(RESULTS));
  fs.writeFileSync(fixes, JSON.stringify(FIXES));
  const run = spawnSync(process.execPath, [path.join(AGENT, "write-pr-text.mjs"), research, fixes, RUN], {
    encoding: "utf8",
  });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout, `${prBody(RESULTS, FIXES, RUN)}\n`);
});
