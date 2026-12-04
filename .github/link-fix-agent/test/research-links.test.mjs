import assert from "node:assert/strict";
import { test } from "node:test";

import {
  acceptAnswer,
  findingLog,
  groupReport,
  hasExactTools,
  isValidAnswer,
  parseRun,
  researchPrompt,
} from "../research-links.mjs";

// One researcher per page, not per report row, saves budget. The report lists a URL once for each docs page
// that uses it, and two anchors on one page are still one page to research.
test("groupReport gives each URL one entry, without its #fragment, with every status and page", () => {
  const report = [
    { url: "https://a.example/page#one", status: 404, parent: "docs/x.md" },
    { url: "https://a.example/page#two", status: 404, parent: "docs/y.md" },
    { url: "https://a.example/page", status: 403, parent: "docs/x.md" },
    { url: "https://b.example/", status: null, parent: "_partials/_z.mdx" },
  ];
  assert.deepEqual(groupReport(report), [
    { url: "https://a.example/page", statuses: [404, 403], pages: ["docs/x.md", "docs/y.md"] },
    { url: "https://b.example/", statuses: [null], pages: ["_partials/_z.mdx"] },
  ]);
});

// The prompt is the researcher's only input about the link, so this test pins its exact text. The developer
// portal check records no status, which the prompt shows as "not recorded".
test("researchPrompt lists the URL, its statuses, and the pages that use it", () => {
  const prompt = researchPrompt({ url: "https://a.example/page", statuses: [404, null], pages: ["docs/x.md"] });
  assert.equal(
    prompt,
    [
      "Broken URL: https://a.example/page",
      "Status in the weekly report: 404, not recorded",
      "",
      "Docs pages that use it:",
      "- docs/x.md",
    ].join("\n")
  );
});

// The first line is the startup event, which lists the researcher's tools for the tool check. The last line
// is the result, which holds the answer.
test("parseRun reads the first event as the startup event and the last as the result", () => {
  const output = [
    JSON.stringify({ type: "system", tools: ["WebFetch"] }),
    JSON.stringify({ type: "assistant" }),
    JSON.stringify({ type: "result", structured_output: { outcome: "moved" } }),
  ].join("\n");
  assert.deepEqual(parseRun(`${output}\n`), {
    init: { type: "system", tools: ["WebFetch"] },
    result: { type: "result", structured_output: { outcome: "moved" } },
  });
});

// A run that the 10-minute limit cuts off still yields its startup event, so the tool check still works.
// Empty output yields nulls instead of an error, so that URL becomes needs-human.
test("parseRun still reads the startup event when the result line is cut off", () => {
  const output = [JSON.stringify({ type: "system", tools: ["WebFetch", "Bash"] }), '{"type":"assist'].join("\n");
  assert.deepEqual(parseRun(output), { init: { type: "system", tools: ["WebFetch", "Bash"] }, result: null });
  assert.deepEqual(parseRun(""), { init: null, result: null });
});

// The security guard. A researcher with file or shell tools could read or change the repository, so the
// whole run stops. StructuredOutput is ignored, because it is the output channel that --json-schema adds,
// not a capability.
test("hasExactTools ignores the output tool and rejects any other extra or missing tool", () => {
  assert.equal(hasExactTools({ tools: ["WebSearch", "WebFetch", "StructuredOutput"] }, "WebFetch,WebSearch"), true);
  assert.equal(hasExactTools({ tools: ["WebFetch", "WebSearch", "Read"] }, "WebFetch,WebSearch"), false);
  assert.equal(hasExactTools({ tools: ["WebFetch"] }, "WebFetch,WebSearch"), false);
  assert.equal(hasExactTools(undefined, "WebFetch,WebSearch"), false);
});

// If this check rejected a good answer, that answer would become needs-human, and its finding would be lost.
// A #fragment in newUrl is allowed, because a moved page can be one section of a larger page.
test("isValidAnswer accepts each outcome in the schema's shape", () => {
  assert.equal(isValidAnswer({ outcome: "moved", newUrl: "https://new.example/page", evidence: "Title" }), true);
  assert.equal(isValidAnswer({ outcome: "moved", newUrl: "https://new.example/page#part", evidence: "Section" }), true);
  assert.equal(isValidAnswer({ outcome: "false-positive", newUrl: "", evidence: "200 on retry" }), true);
  assert.equal(isValidAnswer({ outcome: "needs-human", newUrl: "", evidence: "Gone" }), true);
});

// Answers come from an agent that read untrusted web pages, so they are checked before anyone sees them.
// Unknown outcomes and javascript: URLs fail. A URL on an answer that is not moved fails too, because the
// summary would still show it. A rejected answer becomes needs-human.
test("isValidAnswer rejects answers that break the schema", () => {
  for (const answer of [
    undefined,
    { outcome: "replace", newUrl: "https://new.example/", evidence: "" },
    { outcome: "moved", newUrl: "", evidence: "No URL" },
    { outcome: "moved", newUrl: "not a url", evidence: "" },
    { outcome: "moved", newUrl: "javascript:alert(1)", evidence: "" },
    { outcome: "needs-human", newUrl: "https://new.example/", evidence: "" },
    { outcome: "needs-human", newUrl: "" },
  ]) {
    assert.equal(isValidAnswer(answer), false, JSON.stringify(answer));
  }
});

// Evidence comes from web pages. In the job log, a line that starts with :: is a workflow command, such as
// ::error::, so planted text must stay inside one quoted string after a label.
test("findingLog keeps web text on labeled lines, so it cannot start a workflow command", () => {
  const moved = {
    url: "https://old.example/page",
    outcome: "moved",
    newUrl: "https://new.example/page",
    evidence: "Moved.\n::error::planted",
  };
  assert.equal(
    findingLog(moved, "[1/2, 5 s]"),
    [
      "[1/2, 5 s] moved: https://old.example/page",
      "  new URL: https://new.example/page",
      '  evidence: "Moved.\\n::error::planted"',
    ].join("\n")
  );
  const human = { url: "https://gone.example/", outcome: "needs-human", newUrl: "", evidence: "Gone" };
  assert.equal(findingLog(human, "[2/2, 9 s]"), '[2/2, 9 s] needs-human: https://gone.example/\n  evidence: "Gone"');
});

// The answer reaches research.json, the log, and the summary. Only the schema's three fields may pass, and the
// URL is stored as parsed, so an extra field or a hidden line break cannot carry planted text along with it.
test("acceptAnswer keeps only the three answer fields and stores the parsed URL", () => {
  const planted = {
    outcome: "moved",
    newUrl: "https://new.example/page\n::error::planted",
    evidence: "Title",
    url: "https://evil.example/",
    pages: ["[Sign in](https://phish.example/)"],
  };
  assert.deepEqual(acceptAnswer(planted), {
    outcome: "moved",
    newUrl: "https://new.example/page::error::planted",
    evidence: "Title",
  });
  assert.deepEqual(acceptAnswer({ outcome: "needs-human", newUrl: "", evidence: "Gone" }), {
    outcome: "needs-human",
    newUrl: "",
    evidence: "Gone",
  });
  assert.deepEqual(acceptAnswer(undefined), {
    outcome: "needs-human",
    newUrl: "",
    evidence: "The researcher returned no valid answer.",
  });
});
