import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { jobSummary } from "../job-summary.mjs";

// Each script's command line, as the workflow runs it. The scripts run as local Node processes on files in
// a temporary folder, so these tests need no API key and no network.
const AGENT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const RUN = "https://github.com/spectrocloud/librarium/actions/runs/1";
const RESULTS = [
  {
    url: "https://old.example/a",
    statuses: [404],
    pages: ["docs/x.md"],
    outcome: "moved",
    newUrl: "https://new.example/a",
    evidence: "Title",
    costUsd: 0.04,
  },
];

// Writes each file to a new temporary folder and returns their paths in the same order.
function writeFiles(t, ...contents) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "link-fix-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return contents.map((content, i) => {
    const file = path.join(dir, `${i}.json`);
    fs.writeFileSync(file, JSON.stringify(content));
    return file;
  });
}

function runScript(script, args) {
  return spawnSync(process.execPath, [path.join(AGENT, script), ...args], { encoding: "utf8" });
}

// The workflow passes the GitHub event name. A run started by hand must say so, and the Monday run must not.
test("slack-message.mjs labels a run started by hand from the event name", (t) => {
  const [research] = writeFiles(t, RESULTS);
  const counts = "1 URL. 1 moved, 0 false positives, 0 need a person.";
  assert.equal(
    runScript("slack-message.mjs", [research, RUN, "workflow_dispatch"]).stdout,
    `Broken link research, run by hand: ${counts}\nFindings: ${RUN}`
  );
  assert.equal(
    runScript("slack-message.mjs", [research, RUN, "schedule"]).stdout,
    `Broken link research for this week: ${counts}\nFindings: ${RUN}`
  );
});

test("job-summary.mjs writes the summary for the saved findings", (t) => {
  const [research] = writeFiles(t, RESULTS);
  const readme = "https://github.com/spectrocloud/librarium/blob/abc/README.md#read-the-weekly-report";
  const run = runScript("job-summary.mjs", [research, readme]);
  assert.equal(run.status, 0);
  assert.equal(run.stdout, jobSummary(RESULTS, readme));
});

// The exit code is the eval's verdict: the workflow step fails when any new URL differs from the hand fix.
test("check-answer-key.mjs exits 0 on a match and 1 on a mismatch, and names the mismatch", (t) => {
  const [match, mismatch, research] = writeFiles(
    t,
    { "https://old.example/a": "https://new.example/a" },
    { "https://old.example/a": "https://other.example/a" },
    RESULTS
  );
  const pass = runScript("check-answer-key.mjs", [match, research]);
  assert.equal(pass.status, 0);
  assert.equal(pass.stdout, "Answer key: 1 of 1 new URLs match.\n");
  const fail = runScript("check-answer-key.mjs", [mismatch, research]);
  assert.equal(fail.status, 1);
  assert.equal(
    fail.stdout,
    "Answer key: 0 of 1 new URLs match.\n- https://old.example/a: expected https://other.example/a, got moved https://new.example/a\n"
  );
});
