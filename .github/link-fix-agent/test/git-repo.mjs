import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The commits in the test repositories neither sign nor run hooks, whatever the person's own git config says,
// so the tests run the same on every machine.
const SETTINGS = ["user.name=test", "user.email=test@example.com", "commit.gpgsign=false", "core.hooksPath=/dev/null"];

/** Runs git in the test repository at `dir` with the test settings, and returns its output. */
export function git(dir, ...args) {
  return execFileSync("git", ["-C", dir, ...SETTINGS.flatMap((setting) => ["-c", setting]), ...args], {
    encoding: "utf8",
  });
}

/**
 * Makes a git repository in a new temporary folder, with the files given as { path: text } in one commit, and
 * removes it after the test. git runs locally, so the tests still need no network.
 */
export function gitRepo(t, files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "link-fix-repo-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const [file, text] of Object.entries(files)) {
    fs.mkdirSync(path.join(dir, path.dirname(file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), text);
  }
  git(dir, "init", "-q");
  git(dir, "add", ".");
  git(dir, "commit", "-qm", "docs");
  return dir;
}
