import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

// Pins the parts of link-fix-agent.yaml that the README and the workflow's own comments promise. The agent
// has no YAML parser, so the test reads the file as text: each job starts at a two-space key, and each step at
// a "- name:" line. Comment lines are dropped, so only the workflow itself counts.
const WORKFLOW = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
  "workflows",
  "link-fix-agent.yaml"
);
const LINES = fs
  .readFileSync(WORKFLOW, "utf8")
  .split("\n")
  .filter((line) => !/^\s*#/.test(line));

/** Returns the text of the job with the ID `id`. */
function job(id) {
  const start = LINES.indexOf(`  ${id}:`);
  assert.notEqual(start, -1, `The workflow has no job ${id}.`);
  const end = LINES.findIndex((line, i) => i > start && /^ {2}[\w-]+:$/.test(line));
  return LINES.slice(start, end === -1 ? undefined : end).join("\n");
}

/** Returns the steps of the job with the ID `id`, in order, each as its name and its text. */
function steps(id) {
  return job(id)
    .split(/\n {6}- name: /)
    .slice(1)
    .map((text) => ({ name: text.split("\n")[0], text }));
}

const step = (id, name) => {
  const found = steps(id).find((s) => s.name === name);
  assert.ok(found, `The ${id} job has no step "${name}".`);
  return found;
};

// The answer-key grade is the eval's main signal, so a failed swap or pull request step must not skip it.
test("the answer-key grade runs whenever the research finished, even after a failed step", () => {
  assert.match(step("research", "Research the broken links").text, /\n {8}id: research\n/);
  assert.match(
    step("research", "Compare with the answer key").text,
    /\n {8}if: \$\{\{ !cancelled\(\) && matrix\.case == 'moved-links' && steps\.research\.outcome == 'success' \}\}\n/
  );
});

// The swap test is free on every pull request: no researcher, no API key, and no package code.
test("the swap test uses no secret and installs no packages", () => {
  const text = job("swap-test");
  assert.doesNotMatch(text, /secrets\./);
  assert.doesNotMatch(text, /npm /);
  assert.match(text, /check-hand-fix\.mjs/);
});
