import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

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
  const git = (...args) =>
    execFileSync("git", ["-C", dir, "-c", "user.name=test", "-c", "user.email=test@example.com", ...args]);
  git("init", "-q");
  git("add", ".");
  git("commit", "-qm", "docs");
  return dir;
}
