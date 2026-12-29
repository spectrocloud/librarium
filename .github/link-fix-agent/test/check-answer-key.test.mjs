import assert from "node:assert/strict";
import { test } from "node:test";

import { mismatches } from "../check-answer-key.mjs";

const answerKey = {
  "https://old.example/a": "https://new.example/a",
  "https://old.example/b": "https://new.example/b",
};

// The eval passes when this list is empty. URLs are compared after parsing, so a host in capitals, such as
// NEW.example, still matches and does not fail the eval.
test("mismatches is empty when every old URL moved to its new URL", () => {
  const results = [
    { url: "https://old.example/a", outcome: "moved", newUrl: "https://new.example/a" },
    { url: "https://old.example/b", outcome: "moved", newUrl: "https://NEW.example/b" },
  ];
  assert.deepEqual(mismatches(answerKey, results), []);
});

// When the eval fails, these lines in the log say why. Each line names the old URL and the problem, so a
// person can tell a different new URL or outcome from a URL that was never researched.
test("mismatches names each wrong URL, wrong outcome, and missing URL", () => {
  assert.deepEqual(
    mismatches(answerKey, [{ url: "https://old.example/a", outcome: "moved", newUrl: "https://other.example/a" }]),
    [
      "https://old.example/a: expected https://new.example/a, got moved https://other.example/a",
      "https://old.example/b: not researched",
    ]
  );
  assert.deepEqual(
    mismatches({ "https://old.example/a": "https://new.example/a" }, [
      { url: "https://old.example/a", outcome: "needs-human", newUrl: "" },
    ]),
    ["https://old.example/a: expected https://new.example/a, got needs-human"]
  );
});
