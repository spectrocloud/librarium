import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

import { gitRepo } from "./git-repo.mjs";

// The README tells teammates to run the unit tests on their own machines, so a teammate's global git settings
// must not reach the test repositories. Here the global config signs every commit with a program that always
// fails, and runs a pre-commit hook that always fails. Either one would stop `git commit`.
test("gitRepo commits even when the global git config signs commits and runs a failing hook", (t) => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), "link-fix-home-"));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const hooks = path.join(home, "hooks");
  fs.mkdirSync(hooks);
  fs.writeFileSync(path.join(hooks, "pre-commit"), "#!/bin/sh\nexit 1\n", { mode: 0o755 });
  const config = path.join(home, "gitconfig");
  fs.writeFileSync(config, `[commit]\n\tgpgsign = true\n[gpg]\n\tprogram = false\n[core]\n\thooksPath = ${hooks}\n`);
  const saved = process.env.GIT_CONFIG_GLOBAL;
  process.env.GIT_CONFIG_GLOBAL = config;
  t.after(() => {
    if (saved === undefined) delete process.env.GIT_CONFIG_GLOBAL;
    else process.env.GIT_CONFIG_GLOBAL = saved;
  });
  const dir = gitRepo(t, { "docs/a.md": "Text\n" });
  assert.equal(execFileSync("git", ["-C", dir, "log", "--format=%s"], { encoding: "utf8" }), "docs\n");
});
