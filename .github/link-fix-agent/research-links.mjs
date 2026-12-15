#!/usr/bin/env node
// Researches each broken URL in a link report with its own agent.
//
// Each researcher is a Claude Code session that the Claude Agent SDK starts. It
// gets one URL, the status the link checker saw, and the docs pages that use it.
// It runs in an empty folder with only the web tools, so it can neither read nor
// change the repository, and it answers in the shape that
// prompts/research.schema.json describes.
//
// Usage: node research-links.mjs <link_report.json> <research.json>
// Settings: research-settings.json holds the model, the tools, and the budget.
// Exit 1 when a researcher did not start as set up: with other tools, on
// another model, outside its empty folder, or without a startup message that
// shows how it started.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { query as sdkQuery } from "@anthropic-ai/claude-agent-sdk";

import { costLine } from "./job-summary.mjs";
import { urlKey } from "./swap-urls.mjs";

const AGENT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROMPTS = path.join(AGENT_DIR, "prompts");
const SETTINGS = path.join(AGENT_DIR, "research-settings.json");
const OUTCOMES = new Set(["moved", "false-positive", "needs-human"]);
// A run with an output schema answers through this tool. It is an output channel, not a capability.
const OUTPUT_TOOL = "StructuredOutput";
// The time limit stops a stalled researcher, and the others keep going. A researcher that stalls before its
// startup message stops the whole run at the startup check instead.
const RESEARCH_TIMEOUT_MS = 10 * 60 * 1000;

/**
 * Groups the report by urlKey: the URL as parsed, without the #fragment. Each page then gets one researcher,
 * however the link checks spelled its URL, and swap-urls.mjs matches the docs on the same key. The report lists
 * a URL once for each docs page that uses it.
 */
export function groupReport(report) {
  const groups = new Map();
  for (const { url, status, parent } of report) {
    const key = urlKey(url);
    const group = groups.get(key) ?? { url: key, statuses: [], pages: [] };
    if (!group.statuses.includes(status)) group.statuses.push(status);
    if (parent && !group.pages.includes(parent)) group.pages.push(parent);
    groups.set(key, group);
  }
  return [...groups.values()];
}

/** Builds the researcher's prompt. */
export function researchPrompt({ url, statuses, pages }) {
  return [
    `Broken URL: ${url}`,
    `Status in the weekly report: ${statuses.map((status) => status ?? "not recorded").join(", ")}`,
    "",
    "Docs pages that use it:",
    ...pages.map((page) => `- ${page}`),
  ].join("\n");
}

/** True when the run had exactly the expected tools, given as "A,B", besides its output tool. */
export function hasExactTools(init, expected) {
  const actual = (init?.tools ?? []).filter((tool) => tool !== OUTPUT_TOOL).sort();
  return JSON.stringify(actual) === JSON.stringify(expected.split(",").sort());
}

/**
 * Says how a researcher's startup message differs from its setup, or returns null when it matches. The
 * startup message reports the tools, the model, and the folder that the researcher really started with. A
 * researcher with file or shell tools could read or change the repository. A missing startup message counts
 * as a difference too, because nothing then shows which tools the researcher had.
 */
export function startupProblem(init, { tools, model, folder }) {
  if (!init) return "it sent no startup message, so its tools are unknown";
  if (!hasExactTools(init, tools)) return `it started with the tools ${JSON.stringify(init.tools)}, not ${tools}`;
  if (init.model !== model) return `it started on the model ${JSON.stringify(init.model)}, not ${model}`;
  if (init.cwd !== folder) return `it started in ${JSON.stringify(init.cwd)}, not in its own empty folder`;
  return null;
}

/**
 * True when an agent's answer has the schema's shape, and a moved answer has an http or https URL with no
 * user name or password. The answer comes from an agent that read untrusted web pages, so it is checked before
 * anyone sees it. A user name can make a URL look like another site's: the host of
 * https://docs.vendor.example@attacker.example/ is attacker.example. A URL with a character that would break a
 * page stays valid, so the summary shows it. swap-urls.mjs then leaves it for a person.
 */
export function isValidAnswer(answer) {
  if (!answer || !OUTCOMES.has(answer.outcome)) return false;
  if (typeof answer.newUrl !== "string" || typeof answer.evidence !== "string") return false;
  if (answer.outcome !== "moved") return answer.newUrl === "";
  try {
    const url = new URL(answer.newUrl);
    return ["http:", "https:"].includes(url.protocol) && url.username === "" && url.password === "";
  } catch {
    return false;
  }
}

/**
 * Formats one finding for the job log. The new URL and the evidence come from an agent that read
 * untrusted web pages, so each one stays on a single line after a label. Text from a page then
 * cannot start a log line, where GitHub would run it as a workflow command such as ::error::.
 * When the researcher stopped early, the reason follows on a line of its own, in the same way.
 */
export function findingLog({ url, outcome, newUrl, evidence, stopped }, progress) {
  return [
    `${progress} ${outcome}: ${url}`,
    ...(newUrl ? [`  new URL: ${new URL(newUrl).href}`] : []),
    `  evidence: ${JSON.stringify(evidence)}`,
    ...(stopped ? [`  stopped early: ${JSON.stringify(stopped)}`] : []),
  ].join("\n");
}

/**
 * Keeps only the schema's three fields from a valid answer, with the new URL as parsed. No other field
 * that the agent sends, and no hidden line break in the URL, reaches the findings, the log, or the summary.
 * An invalid answer becomes needs-human.
 */
export function acceptAnswer(output) {
  if (!isValidAnswer(output)) {
    return { outcome: "needs-human", newUrl: "", evidence: "The researcher returned no valid answer." };
  }
  const { outcome, newUrl, evidence } = output;
  return { outcome, newUrl: newUrl && new URL(newUrl).href, evidence };
}

/**
 * Runs one researcher in a new empty folder. Resolves with the folder, the researcher's startup message and
 * result (each null when the researcher did not send it), and why it stopped early (null when it finished).
 * The time limit stops a stalled researcher. An error stops only this researcher and keeps the messages it
 * sent before then, so its URL becomes needs-human. A researcher that fails before its startup message stops
 * the whole run at the startup check instead. `query` is the SDK's, and the unit tests pass a stand-in.
 */
export async function runResearcher(
  prompt,
  { model, tools, budgetUsd },
  { query = sdkQuery, timeoutMs = RESEARCH_TIMEOUT_MS } = {}
) {
  const folder = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "researcher-")));
  const abortController = new AbortController();
  const timer = setTimeout(() => abortController.abort(), timeoutMs);
  let init = null;
  let result = null;
  let stopped = null;
  try {
    const messages = query({
      prompt,
      options: {
        model,
        cwd: folder,
        tools: tools.split(","),
        allowedTools: tools.split(","),
        settingSources: ["project"],
        strictMcpConfig: true,
        systemPrompt: {
          type: "preset",
          preset: "claude_code",
          append: fs.readFileSync(path.join(PROMPTS, "research.md"), "utf8"),
        },
        outputFormat: {
          type: "json_schema",
          schema: JSON.parse(fs.readFileSync(path.join(PROMPTS, "research.schema.json"), "utf8")),
        },
        maxBudgetUsd: budgetUsd,
        persistSession: false,
        abortController,
        stderr: (data) => process.stderr.write(data),
      },
    });
    for await (const message of messages) {
      if (message.type === "system" && message.subtype === "init") init = message;
      if (message.type === "result") result = message;
    }
  } catch (error) {
    stopped = error instanceof Error ? error.message : String(error);
  } finally {
    clearTimeout(timer);
    fs.rmSync(folder, { recursive: true, force: true });
  }
  if (abortController.signal.aborted) stopped = "it reached the time limit";
  return { folder, init, result, stopped };
}

/**
 * Reads the researcher settings: the model, the comma-separated tools, and the budget in US dollars. The
 * file is part of the repository, so a malformed one is a bug, and the run stops with what is wrong.
 */
export function readSettings(file = SETTINGS) {
  const { model, tools, budgetUsd } = JSON.parse(fs.readFileSync(file, "utf8"));
  if (typeof model !== "string" || !model) throw new Error(`${file}: "model" must be a model name.`);
  if (typeof tools !== "string" || !tools) throw new Error(`${file}: "tools" must list the tools, comma-separated.`);
  if (!Number.isFinite(budgetUsd) || budgetUsd <= 0) throw new Error(`${file}: "budgetUsd" must be a number above 0.`);
  return { model, tools, budgetUsd };
}

/**
 * Researches every URL in the report at reportPath and saves the findings to researchPath. Rejects when a
 * researcher did not start as set up, or when no researcher returned a valid answer, and then saves nothing.
 * `setup` holds the researcher settings. `query` is the SDK's, and the unit tests pass a stand-in.
 */
export async function main([reportPath, researchPath], { setup = readSettings(), query = sdkQuery } = {}) {
  const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
  const groups = groupReport(report);
  console.log(`The report lists ${report.length} broken links on ${groups.length} unique URLs.`);
  console.log(`Starting ${groups.length} researchers.`);
  const start = Date.now();
  let finished = 0;
  const runs = await Promise.all(
    groups.map(async (group) => {
      // An API error, a spent budget, or the time limit can end a run with no answer.
      const run = await runResearcher(researchPrompt(group), setup, { query });
      const output = run.result?.structured_output;
      const answer = acceptAnswer(output);
      // The result message reports what the run cost. A run that stopped early has no result message.
      const costUsd = Number.isFinite(run.result?.total_cost_usd) ? run.result.total_cost_usd : null;
      finished += 1;
      const cost = costUsd === null ? "no cost reported" : `$${costUsd.toFixed(2)}`;
      const progress = `[${finished}/${groups.length}, ${Math.round((Date.now() - start) / 1000)} s, ${cost}]`;
      console.log(findingLog({ url: group.url, ...answer, stopped: run.stopped }, progress));
      return { group, run, answer, costUsd, answered: isValidAnswer(output) };
    })
  );
  // A researcher that did not start as set up could have read or changed the repository, so the whole run stops.
  for (const { group, run } of runs) {
    const problem = startupProblem(run.init, { ...setup, folder: run.folder });
    if (problem) throw new Error(`The researcher for ${group.url} did not start as set up: ${problem}.`);
  }
  // When no researcher answers, the cause is the Claude key or the API, not the links. The run fails, so a
  // scheduled run posts the failure notice instead of a report that says every link needs a person.
  if (runs.length && runs.every(({ answered }) => !answered)) {
    throw new Error("No researcher returned a valid answer. Check the Claude key and the API status.");
  }
  const results = runs.map(({ group, answer, costUsd }) => ({ ...group, ...answer, costUsd }));
  fs.writeFileSync(researchPath, `${JSON.stringify(results, null, 2)}\n`);
  console.log(`Saved ${results.length} findings to ${researchPath}.`);
  console.log(costLine(results));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));
