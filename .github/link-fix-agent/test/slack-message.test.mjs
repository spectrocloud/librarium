import assert from "node:assert/strict";
import { test } from "node:test";

import { slackMessage } from "../slack-message.mjs";

const RUN = "https://github.com/spectrocloud/librarium/actions/runs/1";

// Pins the wording the team reads each Monday. Only counts and the run link go in, so a planted new
// URL or evidence text from a web page never reaches Slack.
test("slackMessage counts each outcome and links the run, without any finding's text", () => {
  const results = [
    { outcome: "moved", newUrl: "https://phish.example/", evidence: "[Sign in](https://phish.example/)" },
    { outcome: "false-positive", newUrl: "", evidence: "403 for bots" },
    { outcome: "false-positive", newUrl: "", evidence: "Sign-in page" },
  ];
  assert.equal(
    slackMessage(results, RUN),
    `Broken link research for this week: 3 URLs. 1 moved, 2 false positives, 0 need a person.\nFindings: ${RUN}`
  );
  assert.equal(
    slackMessage([{ outcome: "needs-human", newUrl: "", evidence: "Gone" }], RUN),
    `Broken link research for this week: 1 URL. 0 moved, 0 false positives, 1 needs a person.\nFindings: ${RUN}`
  );
});

// A run started by hand can list the same links as the Monday report, so its message says how it
// started.
test("slackMessage labels a run started by hand", () => {
  const results = [{ outcome: "moved", newUrl: "https://example.com/", evidence: "Moved" }];
  assert.equal(
    slackMessage(results, RUN, { manual: true }),
    `Broken link research, run by hand: 1 URL. 1 moved, 0 false positives, 0 need a person.\nFindings: ${RUN}`
  );
  assert.equal(
    slackMessage([], RUN, { manual: true }),
    `Broken link research, run by hand: no broken links.\nRun: ${RUN}`
  );
});

// A Monday with no broken links still posts, so the team can tell the run happened.
test("slackMessage says so when the report lists no broken links", () => {
  assert.equal(slackMessage([], RUN), `Broken link research for this week: no broken links.\nRun: ${RUN}`);
});
