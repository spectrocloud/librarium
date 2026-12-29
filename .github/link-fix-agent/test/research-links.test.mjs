import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import {
  acceptAnswer,
  findingLog,
  groupReport,
  hasExactTools,
  isValidAnswer,
  main,
  readSettings,
  researchPrompt,
  runResearcher,
  startupProblem,
} from "../research-links.mjs";

const PROMPTS = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "prompts");
const SETUP = { model: "claude-opus-5-5", tools: "WebFetch,WebSearch", budgetUsd: 1 };

// Stand-ins for the SDK's query(). Each one records what runResearcher passed to it and sends the messages
// that a real researcher would, without the API key or the network.
function fakeQuery(researcher) {
  const calls = [];
  return {
    calls,
    query: (args) => {
      calls.push(args);
      return researcher(args.options, args.prompt);
    },
  };
}

// The startup message that a researcher sends when it starts as set up. The SDK adds the output tool.
function startup(options) {
  const { tools, model, cwd } = options;
  return { type: "system", subtype: "init", tools: [...tools, "StructuredOutput"], model, cwd };
}

const RESULT = {
  type: "result",
  subtype: "success",
  structured_output: { outcome: "moved", newUrl: "https://new.example/", evidence: "Title" },
  total_cost_usd: 0.04,
};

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

// The developer portal check writes URLs as the docs spell them, and linkinator writes them as it parsed them.
// One researcher per urlKey means one new URL per key, which is what swap-urls.mjs matches the docs on.
test("groupReport groups two spellings of one URL into one entry", () => {
  const report = [
    { url: "https://Support.broadcom.com", status: null, parent: "./docs/x.md" },
    { url: "https://support.broadcom.com/", status: 403, parent: "docs/y.md" },
  ];
  assert.deepEqual(groupReport(report), [
    { url: "https://support.broadcom.com/", statuses: [null, 403], pages: ["./docs/x.md", "docs/y.md"] },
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

// These settings are the researcher's whole setup: the web tools only, no project files or MCP servers, the
// research instructions and answer schema, the budget, and a new empty folder that is gone afterward.
test("runResearcher starts the researcher as set up and keeps its startup message and result", async () => {
  let filesWhileRunning;
  const { calls, query } = fakeQuery(async function* (options) {
    filesWhileRunning = fs.readdirSync(options.cwd);
    yield startup(options);
    yield { type: "assistant" };
    yield RESULT;
  });
  const run = await runResearcher("Broken URL: https://old.example/", SETUP, { query });
  const { prompt, options } = calls[0];
  assert.equal(prompt, "Broken URL: https://old.example/");
  assert.equal(options.model, "claude-opus-5-5");
  assert.deepEqual(options.tools, ["WebFetch", "WebSearch"]);
  assert.deepEqual(options.allowedTools, ["WebFetch", "WebSearch"]);
  assert.deepEqual(options.settingSources, ["project"]);
  assert.equal(options.strictMcpConfig, true);
  assert.equal(options.systemPrompt.append, fs.readFileSync(path.join(PROMPTS, "research.md"), "utf8"));
  assert.deepEqual(options.outputFormat, {
    type: "json_schema",
    schema: JSON.parse(fs.readFileSync(path.join(PROMPTS, "research.schema.json"), "utf8")),
  });
  assert.equal(options.maxBudgetUsd, 1);
  assert.equal(options.persistSession, false);
  assert.deepEqual(filesWhileRunning, []);
  assert.equal(fs.existsSync(options.cwd), false);
  assert.deepEqual(run, { folder: options.cwd, init: startup(options), result: RESULT, stopped: null });
});

// A stalled researcher must not hold up the run. The SDK may end the messages or throw when the time limit
// stops it, so both are tested. Either way the startup message is kept for the startup check, and the URL
// becomes needs-human.
test("runResearcher stops a stalled researcher at the time limit and keeps its startup message", async () => {
  for (const onStop of ["end", "throw"]) {
    const { query } = fakeQuery(async function* (options) {
      yield startup(options);
      await new Promise((resolve) => options.abortController.signal.addEventListener("abort", resolve));
      if (onStop === "throw") throw new Error("Claude Code process aborted by user");
    });
    const run = await runResearcher("prompt", SETUP, { query, timeoutMs: 20 });
    assert.equal(run.init?.subtype, "init", onStop);
    assert.equal(run.result, null, onStop);
    assert.equal(run.stopped, "it reached the time limit", onStop);
    assert.equal(fs.existsSync(run.folder), false, onStop);
  }
});

// An API error or a crash ends one researcher. The others keep going, so the error must not stop the run.
test("runResearcher keeps what a researcher sent before an error, so only its URL becomes needs-human", async () => {
  const { query } = fakeQuery(async function* (options) {
    yield startup(options);
    throw new Error("API Error: 529 overloaded");
  });
  const run = await runResearcher("prompt", SETUP, { query });
  assert.equal(run.init?.subtype, "init");
  assert.equal(run.result, null);
  assert.equal(run.stopped, "API Error: 529 overloaded");
  assert.equal(acceptAnswer(run.result?.structured_output).outcome, "needs-human");
});

// A researcher that cannot start, for example because Claude Code is missing, sends no startup message. The
// startup check then stops the whole run, as for a researcher with the wrong tools.
test("a researcher that fails before it starts fails the startup check", async () => {
  const { query } = fakeQuery(async function* () {
    yield* [];
    throw new Error("Claude Code executable not found");
  });
  const run = await runResearcher("prompt", SETUP, { query });
  assert.equal(run.init, null);
  assert.equal(run.stopped, "Claude Code executable not found");
  assert.match(startupProblem(run.init, { ...SETUP, folder: run.folder }), /no startup message/);
});

// The security guard for the whole run. The startup message reports what the researcher really started with,
// so a wrong setting shows up there even when the answers look right.
test("startupProblem accepts a researcher that started as set up and names each difference", () => {
  const setup = { ...SETUP, folder: "/tmp/researcher-abc" };
  const init = { tools: ["WebSearch", "WebFetch", "StructuredOutput"], model: "claude-opus-5-5", cwd: setup.folder };
  assert.equal(startupProblem(init, setup), null);
  assert.match(startupProblem(null, setup), /no startup message/);
  assert.match(startupProblem({ ...init, tools: [...init.tools, "Bash"] }, setup), /tools/);
  assert.match(startupProblem({ ...init, model: "claude-haiku-5-5" }, setup), /model/);
  assert.match(startupProblem({ ...init, cwd: "/home/runner/work/librarium" }, setup), /empty folder/);
});

// Part of the startup check. A researcher with file or shell tools could read or change the repository, so
// the whole run stops. StructuredOutput is ignored, because it is the output channel that the answer schema
// adds, not a capability.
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
  // A new URL with a character that would break a page stays valid, so the summary keeps the researcher's URL and
  // evidence. swap-urls.mjs leaves such a URL for a person.
  for (const newUrl of [
    "https://en.wikipedia.org/wiki/Bond_(finance)",
    "https://new.example/?view=a|b",
    "https://new.example/#{section}",
  ]) {
    assert.equal(isValidAnswer({ outcome: "moved", newUrl, evidence: "Title" }), true, newUrl);
  }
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
    // A user name or password before the host makes the URL look like another site's in the diff.
    { outcome: "moved", newUrl: "https://techdocs.broadcom.com@evil.example/vsphere-tags.html", evidence: "" },
    { outcome: "moved", newUrl: "https://user:secret@new.example/", evidence: "" },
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

// An error message can quote what the API or a web page sent, so it stays inside one quoted string too.
test("findingLog adds why a researcher stopped early on its own labeled line", () => {
  const human = { url: "https://slow.example/", outcome: "needs-human", newUrl: "", evidence: "No answer." };
  assert.equal(
    findingLog({ ...human, stopped: "API Error\n::error::planted" }, "[1/1, 600 s]"),
    [
      "[1/1, 600 s] needs-human: https://slow.example/",
      '  evidence: "No answer."',
      '  stopped early: "API Error\\n::error::planted"',
    ].join("\n")
  );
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

// Two URLs: one that two pages use with different anchors, and one that a single page uses.
const REPORT = [
  { url: "https://a.example/page#one", status: 404, parent: "docs/x.md" },
  { url: "https://a.example/page#two", status: 404, parent: "docs/y.md" },
  { url: "https://b.example/", status: 410, parent: "docs/z.md" },
];

// Runs main on REPORT in a new temporary folder, with a stand-in for each researcher and with its log
// captured. Resolves with the saved findings (null when main saved none), the SDK calls, the log lines, and
// the error that main rejected with (null when it finished).
async function runMain(t, researcher) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "link-fix-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const reportPath = path.join(dir, "link_report.json");
  const researchPath = path.join(dir, "research.json");
  fs.writeFileSync(reportPath, JSON.stringify(REPORT));
  const log = t.mock.method(console, "log", () => {});
  const { calls, query } = fakeQuery(researcher);
  let error = null;
  try {
    await main([reportPath, researchPath], { setup: SETUP, query });
  } catch (caught) {
    error = caught;
  }
  const results = fs.existsSync(researchPath) ? JSON.parse(fs.readFileSync(researchPath, "utf8")) : null;
  return { results, calls, error, lines: log.mock.calls.map((call) => call.arguments[0]) };
}

// The whole run as the workflow starts it, with each researcher played by a stand-in. Each unique URL gets
// one researcher with the research settings, and research.json keeps the pages, the answer, and the cost.
test("main researches each URL once and saves every finding with its pages and cost", async (t) => {
  const { results, calls, error, lines } = await runMain(t, async function* (options) {
    yield startup(options);
    yield RESULT;
  });
  assert.equal(error, null);
  assert.deepEqual(
    calls.map(({ prompt }) => prompt.split("\n")[0]),
    ["Broken URL: https://a.example/page", "Broken URL: https://b.example/"]
  );
  for (const { options } of calls) {
    assert.equal(options.model, "claude-opus-5-5");
    assert.deepEqual(options.tools, ["WebFetch", "WebSearch"]);
    assert.equal(options.maxBudgetUsd, 1);
  }
  const answer = { outcome: "moved", newUrl: "https://new.example/", evidence: "Title", costUsd: 0.04 };
  assert.deepEqual(results, [
    { url: "https://a.example/page", statuses: [404], pages: ["docs/x.md", "docs/y.md"], ...answer },
    { url: "https://b.example/", statuses: [410], pages: ["docs/z.md"], ...answer },
  ]);
  assert.ok(lines.includes("Starting 2 researchers."));
});

// The security guard, wired into the run. One researcher that starts with a tool it was not given stops the
// whole run, even when every answer looks right, and no findings are saved for anyone to act on.
test("main stops the whole run and saves nothing when a researcher starts with another tool", async (t) => {
  const { results, error } = await runMain(t, async function* (options, prompt) {
    const init = startup(options);
    if (prompt.startsWith("Broken URL: https://b.example/")) init.tools.push("Bash");
    yield init;
    yield RESULT;
  });
  assert.match(error?.message, /^The researcher for https:\/\/b\.example\/ did not start as set up: .*tools/);
  assert.equal(results, null);
});

// An API error ends one researcher. The others keep their answers, only that URL becomes needs-human, and
// the log says why it stopped.
test("main keeps going when one researcher fails, and only its URL needs a person", async (t) => {
  const { results, error, lines } = await runMain(t, async function* (options, prompt) {
    yield startup(options);
    if (prompt.startsWith("Broken URL: https://b.example/")) throw new Error("API Error: 529 overloaded");
    yield RESULT;
  });
  assert.equal(error, null);
  assert.deepEqual(
    results.map(({ url, outcome, costUsd }) => [url, outcome, costUsd]),
    [
      ["https://a.example/page", "moved", 0.04],
      ["https://b.example/", "needs-human", null],
    ]
  );
  assert.ok(lines.some((line) => line.includes('stopped early: "API Error: 529 overloaded"')));
});

// When no researcher answers, the cause is the Claude key or the API, not the links. The run fails, so the
// team gets the failure notice instead of a report that says every link needs a person.
test("main fails and saves nothing when no researcher returns a valid answer", async (t) => {
  const { results, error } = await runMain(t, async function* (options) {
    yield startup(options);
    yield { type: "result", subtype: "error_max_budget_usd", total_cost_usd: 1 };
  });
  assert.match(error?.message, /No researcher returned a valid answer/);
  assert.equal(results, null);
});

// The settings file decides which tools each researcher gets, and the startup check compares against it.
// Pinning the tools here means a change to them shows up as a failing test, not only as a line in a diff.
test("readSettings reads the repository's settings, which give researchers only the web tools", () => {
  const settings = readSettings();
  assert.equal(settings.tools, "WebFetch,WebSearch");
  assert.equal(typeof settings.model, "string");
  assert.ok(settings.budgetUsd > 0);
});

// The file is part of the repository, so a malformed one is a bug. The run stops and names the field.
test("readSettings stops on a malformed settings file and names the field", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "link-fix-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, "research-settings.json");
  for (const [settings, field] of [
    [{ tools: "WebFetch,WebSearch", budgetUsd: 1 }, /"model"/],
    [{ model: "claude-opus-5-5", tools: ["WebFetch"], budgetUsd: 1 }, /"tools"/],
    [{ model: "claude-opus-5-5", tools: "WebFetch,WebSearch", budgetUsd: "1" }, /"budgetUsd"/],
    [{ model: "claude-opus-5-5", tools: "WebFetch,WebSearch", budgetUsd: 0 }, /"budgetUsd"/],
  ]) {
    fs.writeFileSync(file, JSON.stringify(settings));
    assert.throws(() => readSettings(file), field, JSON.stringify(settings));
  }
});
