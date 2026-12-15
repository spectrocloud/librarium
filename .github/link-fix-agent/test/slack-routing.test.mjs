import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { failureNotice, findingsChannel } from "../slack-routing.mjs";

const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "slack-routing.mjs");
const RUN = "https://github.com/spectrocloud/librarium/actions/runs/1";
const MASTER = "refs/heads/master";

// The team reads #private-team-docs, so only a report on the docs as they are may go there. A test
// that posted to the team channel would look like a real report.
test("findingsChannel sends live runs on master to the team and every test to the test channel", () => {
  const cases = [
    [{ event: "schedule", caseName: "live", ref: MASTER }, "team"],
    [{ event: "schedule", caseName: "live", ref: "refs/heads/main" }, "team"],
    [{ event: "workflow_dispatch", caseName: "live", ref: MASTER }, "team"],
    [{ event: "workflow_dispatch", caseName: "live", ref: "refs/heads/new-prompt" }, "test"],
    [{ event: "workflow_dispatch", caseName: "moved-links", ref: MASTER }, "test"],
    [{ event: "workflow_dispatch", caseName: "empty", ref: MASTER }, "test"],
  ];
  for (const [run, channel] of cases) assert.equal(findingsChannel(run), channel, JSON.stringify(run));
});

// A failed Monday run would otherwise tell nobody, and a time limit shows up as cancelled. A manual
// run is cancelled when its starter stops it, so only its failure counts.
test("failureNotice warns the team about a failed Monday run or a failed manual live run on master", () => {
  const monday = { event: "schedule", caseName: "live", ref: MASTER };
  const byHand = { event: "workflow_dispatch", caseName: "live", ref: MASTER };
  assert.equal(
    failureNotice({ ...monday, results: ["success", "failure"] }, RUN),
    `The broken link run failed this week. Details: ${RUN}`
  );
  assert.equal(
    failureNotice({ ...monday, results: ["success", "cancelled"] }, RUN),
    `The broken link run failed this week. Details: ${RUN}`
  );
  assert.equal(
    failureNotice({ ...byHand, results: ["success", "failure"] }, RUN),
    `The broken link run, started by hand, failed. Details: ${RUN}`
  );
});

test("failureNotice sends nothing for a test, a cancelled manual run, or a run that passed", () => {
  for (const run of [
    { event: "workflow_dispatch", caseName: "live", ref: MASTER, results: ["success", "cancelled"] },
    { event: "workflow_dispatch", caseName: "moved-links", ref: MASTER, results: ["success", "failure"] },
    { event: "workflow_dispatch", caseName: "live", ref: "refs/heads/new-prompt", results: ["failure"] },
    { event: "schedule", caseName: "live", ref: MASTER, results: ["success", "success"] },
  ]) {
    assert.equal(failureNotice(run, RUN), null, JSON.stringify(run));
  }
});

// The workflow reads the decision from the script's output, with the run described in the environment.
test("slack-routing.mjs reads the run from the environment", () => {
  const run = (args, env) =>
    spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8", env: { ...process.env, ...env } });
  const byHand = { GITHUB_EVENT_NAME: "workflow_dispatch", GITHUB_REF: MASTER };
  assert.equal(run(["channel"], { ...byHand, CASE: "live" }).stdout, "team");
  assert.equal(run(["channel"], { ...byHand, CASE: "moved-links" }).stdout, "test");
  const failed = { ...byHand, CASE: "live", NEEDS_RESULTS: '[\n  "success",\n  "failure"\n]' };
  assert.equal(run(["failure", RUN], failed).stdout, `The broken link run, started by hand, failed. Details: ${RUN}`);
  assert.equal(run(["failure", RUN], { ...failed, CASE: "empty" }).stdout, "");
  // Without the job results, the failure command must fail, not stay quiet about a failed run.
  assert.notEqual(run(["failure", RUN], { ...failed, NEEDS_RESULTS: undefined }).status, 0);
  assert.equal(run(["unknown"], byHand).status, 2);
});
