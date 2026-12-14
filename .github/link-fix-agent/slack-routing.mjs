#!/usr/bin/env node
// Decides where a run reports in Slack: the channel for its findings, and whether a failed run sends
// the team a failure notice.
//
// Usage: node slack-routing.mjs channel
//        node slack-routing.mjs failure <run URL>
// Env: GITHUB_EVENT_NAME, GITHUB_REF, and CASE. The failure command also reads NEEDS_RESULTS, the
// JSON array of the results of the jobs that the failure job needs.
// The channel command prints "team" or "test". The failure command prints the notice, or nothing
// when the run sends none.

import { fileURLToPath } from "node:url";

/**
 * Picks the channel for a run's findings: "team" for #private-team-docs or "test" for
 * #private-docs-bot-test. The Monday schedule always goes to the team, without checking the branch
 * name. A manual live run on master reports on the docs as they are, so it goes to the team too.
 * The recorded cases and a live run of another branch are tests.
 */
export function findingsChannel({ event, caseName, ref }) {
  if (event === "schedule") return "team";
  return caseName === "live" && ref === "refs/heads/master" ? "team" : "test";
}

/**
 * Returns the failure notice for the team channel, or null when the run sends none. Only a run that
 * reports to the team sends one. A Monday run that reaches its time limit counts, because GitHub marks
 * it as cancelled, not failed. A manual run counts only a failure, because GitHub also marks a run as
 * cancelled when the person who started it cancels it.
 */
export function failureNotice({ event, caseName, ref, results }, runUrl) {
  if (event === "schedule" && (results.includes("failure") || results.includes("cancelled"))) {
    return `Broken link research failed this week. Details: ${runUrl}`;
  }
  if (event === "workflow_dispatch" && results.includes("failure")) {
    if (findingsChannel({ event, caseName, ref }) === "team") {
      return `Broken link research, run by hand, failed. Details: ${runUrl}`;
    }
  }
  return null;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [command, runUrl] = process.argv.slice(2);
  const run = { event: process.env.GITHUB_EVENT_NAME, caseName: process.env.CASE, ref: process.env.GITHUB_REF };
  if (command === "channel") {
    process.stdout.write(findingsChannel(run));
  } else if (command === "failure") {
    const results = JSON.parse(process.env.NEEDS_RESULTS ?? "[]");
    process.stdout.write(failureNotice({ ...run, results }, runUrl) ?? "");
  } else {
    process.stderr.write("Usage: node slack-routing.mjs channel | failure <run URL>\n");
    process.exitCode = 2;
  }
}
