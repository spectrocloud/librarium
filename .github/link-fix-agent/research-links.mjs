#!/usr/bin/env node
// Researches each broken URL in a link report with its own agent.
//
// Each researcher gets one URL, the status the link checker saw, and the docs
// pages that use it. It runs in an empty folder with only the web tools, so it
// can neither read nor change the repository, and it answers in the shape that
// prompts/research.schema.json describes.
//
// Usage: node research-links.mjs <link_report.json> <research.json>
// Env: MODEL, RESEARCH_TOOLS, RESEARCH_BUDGET_USD.
// Exit 1 when a researcher ran with tools other than RESEARCH_TOOLS.

import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { costLine } from "./job-summary.mjs";

const PROMPTS = path.join(path.dirname(fileURLToPath(import.meta.url)), "prompts");
const OUTCOMES = new Set(["moved", "false-positive", "needs-human"]);
// A run with --json-schema answers through this tool. It is an output channel, not a capability.
const OUTPUT_TOOL = "StructuredOutput";

/**
 * Groups the report by URL, without the #fragment, so each page gets one researcher.
 * The report lists a URL once for each docs page that uses it.
 */
export function groupReport(report) {
  const groups = new Map();
  for (const { url, status, parent } of report) {
    const key = url.split("#")[0];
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

/**
 * Splits stream-json output into its startup event, which lists the tools, and its final result.
 * Each is null when its line is not JSON.
 */
export function parseRun(output) {
  const lines = output.trim().split("\n");
  const parse = (line) => {
    try {
      return JSON.parse(line);
    } catch {
      return null;
    }
  };
  return { init: parse(lines[0]), result: parse(lines.at(-1)) };
}

/** True when the run had exactly the expected tools, given as "A,B", besides its output tool. */
export function hasExactTools(init, expected) {
  const actual = (init?.tools ?? []).filter((tool) => tool !== OUTPUT_TOOL).sort();
  return JSON.stringify(actual) === JSON.stringify(expected.split(",").sort());
}

/**
 * True when an agent's answer has the schema's shape. The answer comes from an
 * agent that read untrusted web pages, so it is checked before anyone sees it.
 */
export function isValidAnswer(answer) {
  if (!answer || !OUTCOMES.has(answer.outcome)) return false;
  if (typeof answer.newUrl !== "string" || typeof answer.evidence !== "string") return false;
  if (answer.outcome !== "moved") return answer.newUrl === "";
  try {
    return ["http:", "https:"].includes(new URL(answer.newUrl).protocol);
  } catch {
    return false;
  }
}

/**
 * Formats one finding for the job log. The new URL and the evidence come from an agent that read
 * untrusted web pages, so each one stays on a single line after a label. Text from a page then
 * cannot start a log line, where GitHub would run it as a workflow command such as ::error::.
 */
export function findingLog({ url, outcome, newUrl, evidence }, progress) {
  return [
    `${progress} ${outcome}: ${url}`,
    ...(newUrl ? [`  new URL: ${new URL(newUrl).href}`] : []),
    `  evidence: ${JSON.stringify(evidence)}`,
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

/** Runs one researcher in an empty folder and resolves with its stream-json output. */
function runResearcher(prompt) {
  const { MODEL, RESEARCH_TOOLS, RESEARCH_BUDGET_USD } = process.env;
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "researcher-"));
  const child = spawn(
    "claude",
    [
      "-p",
      prompt,
      "--model",
      MODEL,
      "--setting-sources",
      "project",
      "--strict-mcp-config",
      "--tools",
      RESEARCH_TOOLS,
      "--allowedTools",
      ...RESEARCH_TOOLS.split(","),
      "--append-system-prompt-file",
      path.join(PROMPTS, "research.md"),
      "--json-schema",
      fs.readFileSync(path.join(PROMPTS, "research.schema.json"), "utf8"),
      "--max-budget-usd",
      RESEARCH_BUDGET_USD,
      "--output-format",
      "stream-json",
      "--verbose",
      "--no-session-persistence",
    ],
    // The time limit stops a stalled researcher. The output it printed before then is kept.
    { cwd, stdio: ["ignore", "pipe", "inherit"], timeout: 10 * 60 * 1000 }
  );
  let stdout = "";
  child.stdout.setEncoding("utf8");
  child.stdout.on("data", (chunk) => (stdout += chunk));
  return new Promise((resolve, reject) => {
    // A researcher that cannot start, for example because claude is missing, stops the whole run.
    child.on("error", reject);
    child.on("close", () => resolve(stdout));
  }).finally(() => fs.rmSync(cwd, { recursive: true, force: true }));
}

async function main([reportPath, researchPath]) {
  const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
  const groups = groupReport(report);
  console.log(`The report lists ${report.length} broken links on ${groups.length} unique URLs.`);
  console.log(`Starting ${groups.length} researchers.`);
  const start = Date.now();
  let finished = 0;
  const runs = await Promise.all(
    groups.map(async (group) => {
      // An API error, a spent budget, or the time limit can end a run with no readable output.
      const run = parseRun(await runResearcher(researchPrompt(group)));
      const output = run.result?.structured_output;
      const answer = acceptAnswer(output);
      // The result event reports what the run cost. A run that stopped early has no result event.
      const costUsd = Number.isFinite(run.result?.total_cost_usd) ? run.result.total_cost_usd : null;
      finished += 1;
      const cost = costUsd === null ? "no cost reported" : `$${costUsd.toFixed(2)}`;
      const progress = `[${finished}/${groups.length}, ${Math.round((Date.now() - start) / 1000)} s, ${cost}]`;
      console.log(findingLog({ url: group.url, ...answer }, progress));
      return { group, run, answer, costUsd, answered: isValidAnswer(output) };
    })
  );
  // A researcher with file or shell tools could read or change the repository, so the whole run stops.
  for (const { group, run } of runs) {
    if (run.init && !hasExactTools(run.init, process.env.RESEARCH_TOOLS)) {
      throw new Error(`The researcher for ${group.url} ran with tools other than ${process.env.RESEARCH_TOOLS}.`);
    }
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
