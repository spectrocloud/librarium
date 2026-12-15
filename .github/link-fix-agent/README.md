# Link Fix Agent

Every Monday, the link fix agent checks the docs' external links and researches each broken one. Each broken URL gets
its own researcher, a headless Claude Code session that can only search and fetch web pages. The Claude Agent SDK starts
each researcher. The findings go to the summary page of the workflow run. For each moved link, a script swaps the old
URL for the new one in the docs, and the Monday run opens a pull request with the swaps. A person on the docs team
reviews and merges it, and fixes the links that need a person by hand. No agent edits the docs.

The workflow is `.github/workflows/link-fix-agent.yaml`. Jira epic DOC-3537 tracks the agent.

## How It Works

<!-- vale spectrocloud-docs-internal.inclusive = NO -->
<!-- The inclusive rule flags `master`, the name of this repository's default branch. -->

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 320}}}%%
flowchart TD
  trigger["Monday schedule, a manual run, or a pull request that can change the answers"] --> job

  subgraph job ["GitHub job, stopped after 90 minutes"]
    report["Build the report from the docs, or copy a recorded report"] --> count{"Any broken URLs?"}
    count -- "No" --> nothing["Summary page says nothing is broken"]
    count -- "Yes" --> script

    subgraph script ["research-links.mjs"]
      start["Start one researcher per URL"] --> researcher["Each researcher works in an empty folder, with only WebFetch and WebSearch, and stops after 10 minutes"]
      researcher --> wait["Wait for every researcher to finish"]
      wait --> tools{"Did any researcher start differently from its setup, or not report how it started?"}
      tools -- "Yes" --> halt["Stop the whole run"]
      tools -- "No" --> valid{"Is each answer valid?"}
      valid -- "Yes" --> answer["Record the answer"]
      valid -- "No" --> fallback["Record needs-human"]
      answer --> save["Save research.json"]
      fallback --> save
    end

    save --> summary["job-summary.mjs writes the findings to the summary page"]
    summary --> slack["Post the counts and the run link to Slack, on scheduled and manual runs"]
    nothing --> slackEmpty["Post the counts and the run link to Slack, on scheduled and manual runs, then stop"]
    slack --> swap["swap-urls.mjs swaps each moved URL in the docs"]
    swap --> diff{"check-link-fix-diff.mjs: did anything change besides the swaps?"}
    diff -- "Yes" --> halt2["Stop the run, with no pull request"]
    diff -- "No" --> changed{"Did the swaps change any file?"}
    changed -- "No" --> nopr["Summary page says that no pull request opens"]
    changed -- "Yes" --> team{"live run on master?"}
    team -- "Yes" --> pr["Open a pull request with the swaps, the evidence, and the links that need a person"]
    team -- "No" --> show["Summary page shows the pull request that the run would open"]
    show --> movedcase{"moved-links case?"}
    nopr --> movedcase
    movedcase -- "Yes" --> key["Compare the swaps and the findings with the hand fix"]
  end
```

<!-- vale spectrocloud-docs-internal.inclusive = YES -->

<!-- vale Vale.Spelling = NO -->
<!-- Vale.Spelling does not know "eval", the software term for a test with known-good answers. -->
<!-- vale spectrocloud-docs-internal.inclusive = NO -->
<!-- vale Google.OxfordComma = NO -->
<!-- The inclusive rule flags `master`, the name of this repository's default branch. Google.OxfordComma reads the
"whether ... or ..." clause in item 6 as a list. -->

1. The workflow starts on Mondays at 14:00 UTC. Its report replaces the broken-link list that the URL checks workflow
   used to post. It also starts when someone runs it by hand, and when a pull request changes a file that can change the
   answers. Any other pull request that changes the agent runs only the unit tests and the swap test, which cost
   nothing.
2. A scheduled run builds the report from the docs, with the three external link checks from the `Makefile`. A pull
   request run uses the recorded report in `test-cases/` for the `moved-links` eval. A manual run uses the case that you
   pick: `live`, or a recorded report for the `moved-links` eval or the `empty` smoke test.
3. `research-links.mjs` gives each broken URL to its own researcher. Each researcher runs in an empty folder, so it
   cannot read or change the repository.
4. The script checks how each researcher started and what it answered. When a researcher starts, it reports its tools,
   model, and folder. A researcher that started with other tools, on another model, or in another folder stops the whole
   run, and so does a researcher that never reported how it started. A missing or malformed answer becomes
   `needs-human`.
5. `job-summary.mjs` writes the findings to the summary page of the run.
6. A `live` run on `master` posts the counts and the run link to #private-team-docs, whether the schedule or a person
   started it. The message from a run started by hand says so, because it can list the same links as the Monday report.
   The `moved-links` and `empty` cases are tests, and so is a `live` run of another branch, so they post to
   #private-docs-bot-test. Pull request runs never post. When a run that reports to #private-team-docs fails, a notice
   with the run link goes there instead. A run started by hand sends the notice when it fails, but not when someone
   cancels it.
7. `swap-urls.mjs` swaps each moved URL for its new URL in every Markdown and MDX file that `swap-settings.json` allows.
   It swaps whole URLs only, so a longer URL that starts with the old one stays as it is. It leaves the old URL as it is
   when the old URL has a section anchor, when the new URL would break the page, or when punctuation follows the old URL
   with no space. The pull request lists each of those links for a person.
8. `check-link-fix-diff.mjs` checks that every changed line is the old line with moved URLs swapped, and that nothing
   else changed. Otherwise, the run stops before any pull request opens.
9. A `live` run on `master` commits the swaps to a new branch and opens a pull request with `write-pr-text.mjs` as its
   body. Every other run is a test, so its summary page shows the title, body, and changes of the pull request that it
   would open.
10. In the `moved-links` eval, `check-answer-key.mjs` compares the findings with the URLs that a person chose when they
    fixed that report by hand. The eval swaps the links in the docs as they were before that fix, and each file that the
    person changed must then match their fix line for line.

<!-- vale Google.OxfordComma = YES -->
<!-- vale spectrocloud-docs-internal.inclusive = YES -->
<!-- vale Vale.Spelling = YES -->

## Read the Weekly Report

The report is on the **Summary** tab of each workflow run, and the Monday Slack message links to it. The end of the
report links to the pull request with the swaps. Nothing in the docs changes until someone on the docs team merges it or
makes the edits.

The top of the report says what to do. Below it, each link that needs action shows its outcome, the old URL, the new URL
for a moved link, the pages that use it, and the agent's evidence. False positives sit in a collapsed block at the end.

| Outcome        | What it means                                                                                                                                                                                                                                                                                                                                                     | What to do                                                                                                                                                                                                                              |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Needs a person | The content is gone, the site blocked every fetch, or the researcher could not find where the content went. A URL that looks like a sign-in or support portal but never loaded counts here too. The evidence lists where the researcher looked. A researcher that stalls or fails also ends up here, with the evidence "The researcher returned no valid answer." | Research the link yourself. Replace it, point to a different source, or remove it and reword the sentence around it.                                                                                                                    |
| Moved          | The same content exists at a new address. The new URL ends in a section anchor when the content fills one section of a larger page.                                                                                                                                                                                                                               | Check the new URL in the pull request as described in [Check a Finding Before You Edit](#check-a-finding-before-you-edit), then approve and merge it. Fix each moved link that the pull request lists under **Needs a Person** by hand. |
| False positive | The link works for a person. A later fetch loaded the real page, or landed on a sign-in or console page that a person would use.                                                                                                                                                                                                                                  | No edit. If the same link shows up every week, consider adding it to the link checker's `skip` list in `linkinator/linkinator-ci.config.json`.                                                                                          |

### Check a Finding Before You Edit

The researcher is an AI agent, so it can be wrong. Before you approve a swap or change a link, take the following steps.

1. Open the new URL and confirm that it covers the same topic as the old one. The evidence names the page title that the
   researcher saw.

2. If the new URL ends in an anchor, such as `#configure-a-proxy`, confirm that the page has that section.

3. For a link that needs a person, make the edit on every page that uses the link. A file in `_partials/` appears on
   every page that includes it.

4. If older docs versions use the same page, add the backport labels to the pull request, as for any docs fix.

## Limits and Guards

<!-- vale alex.ProfanityUnlikely = NO -->
<!-- alex.ProfanityUnlikely flags "failure", the plain word for a failed run in this table. -->
<!-- vale Vale.Spelling = NO -->
<!-- Vale.Spelling does not know "eval", the software term for a test with known-good answers. -->
<!-- vale spectrocloud-docs-internal.inclusive = NO -->
<!-- The inclusive rule flags `master`, the name of this repository's default branch. -->

| Guard                      | Where                                                        | What happens                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 90-minute job limit        | `timeout-minutes` in the workflow                            | GitHub stops the job. The run loses every finding, because the script saves the findings only after every researcher finishes. Research takes about 10 minutes at most, because each researcher stops after 10 minutes.                                                                                                                                                                                                                                                                                                           |
| 10-minute researcher limit | `runResearcher` in `research-links.mjs`                      | The researcher stops, and its URL becomes `needs-human`. The log says that the researcher reached the time limit. The other researchers keep going. If the researcher stopped before it reported how it started, the startup check stops the whole run instead.                                                                                                                                                                                                                                                                   |
| $1 budget per researcher   | `budgetUsd` in `research-settings.json`                      | The researcher stops, and its URL becomes `needs-human`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Researcher error           | `runResearcher` in `research-links.mjs`                      | An error after a researcher starts, such as an API error, stops only that researcher. Its URL becomes `needs-human`, and the log shows the error.                                                                                                                                                                                                                                                                                                                                                                                 |
| Startup check              | `startupProblem` in `research-links.mjs`                     | Each researcher reports the tools, model, and folder that it started with. A researcher that starts with any tool besides WebFetch and WebSearch, on another model, or outside its empty folder stops the whole run. A researcher that reports nothing stops the run too, because nothing then shows which tools it had.                                                                                                                                                                                                          |
| Answer check               | `acceptAnswer` in `research-links.mjs`                       | An answer that breaks the schema becomes `needs-human`. A `moved` answer needs an `http` or `https` URL with no user name or password before the host, because `https://docs.vendor.example@attacker.example/` goes to `attacker.example`. Only the answer's three fields go on, with the URL as parsed, so no other field and no hidden line break reaches the findings.                                                                                                                                                         |
| Files the swap may change  | `swap-settings.json`                                         | The swap changes only Markdown and MDX files under `docs/` and `_partials/` that git tracks. It leaves `docs/deprecated/` as it is, because the weekly link check skips that folder.                                                                                                                                                                                                                                                                                                                                              |
| Links the swap leaves      | `swapUrls` in `swap-urls.mjs`                                | The swap leaves an old URL with a section anchor, because the researcher never saw which section it pointed to. It also leaves the old URL when the new URL has a character that would end a link or start formatting in Markdown or MDX, such as a parenthesis, a pipe, or a brace. An old URL with punctuation right after it, such as a full stop, does not match the report, so the swap reports it as left. The pull request lists each link that the swap left under **Needs a Person**, with the pages that still have it. |
| Diff check                 | `check-link-fix-diff.mjs`                                    | Every changed line must be the old line with moved URLs swapped for the new URLs from the research, where the swap would make them: no swap of an old URL with a section anchor, and none to a new URL that would break the page. Any other change to a tracked file, from any step, stops the run before the commit, so it never reaches a pull request.                                                                                                                                                                         |
| GitHub token               | The **Get a GitHub token from Vault** step                   | Only a `live` run on `master` gets a token that can write, after the researchers finish and the diff check passes. Only the step that opens the pull request reads it. The `live` case installs the docs site's npm packages earlier in the same job, as other docs workflows that use this token do, so a compromised package could still reach the token. A person reviews and merges every pull request.                                                                                                                       |
| No answers at all          | `main` in `research-links.mjs`                               | When no researcher returns a valid answer, the run fails. The cause is then the Claude key or the API, so a run that reports to the team posts the failure notice instead of a report.                                                                                                                                                                                                                                                                                                                                            |
| Safe summary               | `jobSummary` in `job-summary.mjs`                            | The new URL shows as one link and the evidence as plain text, so text planted on a web page cannot add links or formatting.                                                                                                                                                                                                                                                                                                                                                                                                       |
| Safe log                   | `findingLog` in `research-links.mjs`                         | The new URL and the evidence appear in the log only as one line after a label, so text planted on a web page cannot start a line that GitHub runs as a workflow command.                                                                                                                                                                                                                                                                                                                                                          |
| Safe Slack message         | `slackMessage` in `slack-message.mjs`                        | Only counts and the run link go to Slack, so no text from a web page reaches the channel. A test run stops when the test channel's secret is empty, rather than post to the team channel.                                                                                                                                                                                                                                                                                                                                         |
| Slack channel              | `findingsChannel` and `failureNotice` in `slack-routing.mjs` | Only a `live` run on `master`, scheduled or started by hand, posts to #private-team-docs. Every other manual run posts to #private-docs-bot-test. The workflow also posts there when the script answers anything but `team`. Only the Monday run and a manual `live` run on `master` send a failure notice.                                                                                                                                                                                                                       |
| Paid test on pull requests | `needs-eval.mjs` and `eval-triggers.json`                    | A pull request starts researchers only when it changes a file in `eval-triggers.json`: the prompt, the research settings, or the Claude Agent SDK. It then runs the `moved-links` eval, and a newer push cancels the older run. Any other pull request runs only the unit tests and the swap test.                                                                                                                                                                                                                                |
| API key check              | The **Check for the API key** step                           | A run without the API key stops at once, and pull requests from forks get no key. A pull request that Dependabot opened stops too, even when a person's push, such as **Update branch**, gives its run the key. A Dependabot update of the SDK then runs with the key only after a person reads it and runs the eval by hand.                                                                                                                                                                                                     |
| Offline unit tests         | The **Run the unit tests with no network** step              | The unit tests run in a network namespace that has no network, and their job has no API key. The step first proves that a request to the API fails.                                                                                                                                                                                                                                                                                                                                                                               |

<!-- vale spectrocloud-docs-internal.inclusive = YES -->
<!-- vale Vale.Spelling = YES -->
<!-- vale alex.ProfanityUnlikely = YES -->

## Files

<!-- vale Vale.Spelling = NO -->

| Path                                | What it does                                                                                                                                                      |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `research-links.mjs`                | Groups the report by URL as parsed, runs one researcher per URL, and checks each answer                                                                           |
| `job-summary.mjs`                   | Writes the findings to the summary page of the run                                                                                                                |
| `slack-message.mjs`                 | Builds the Slack message from the findings: the counts and the run link                                                                                           |
| `slack-routing.mjs`                 | Picks the Slack channel for the findings and writes the failure notice                                                                                            |
| `swap-urls.mjs`                     | Swaps each moved URL for its new URL in the docs, and lists the files that each swap changed and the pages where it left the old URL                              |
| `swap-settings.json`                | The files that the swap may change, as git pathspecs                                                                                                              |
| `check-link-fix-diff.mjs`           | Checks that the swaps are the only changes in the docs                                                                                                            |
| `write-pr-text.mjs`                 | Writes the body of the pull request with the swaps                                                                                                                |
| `check-answer-key.mjs`              | Grades the `moved-links` eval against the hand fix in commit 516ac87b5                                                                                            |
| `check-hand-fix.mjs`                | Compares the swaps with the hand fix in commit 516ac87b5, line for line, in the eval and the swap test                                                            |
| `prompts/research.md`               | The instructions for each researcher                                                                                                                              |
| `prompts/research.schema.json`      | The shape of the answer that each researcher returns                                                                                                              |
| `research-settings.json`            | The model, the tools, and the budget for each researcher                                                                                                          |
| `eval-triggers.json`                | The files that can change the answers, so a pull request that changes one runs the eval                                                                           |
| `needs-eval.mjs`                    | Lists the files in a pull request that can change the answers                                                                                                     |
| `test-cases/`                       | The recorded reports for the `moved-links` eval and the `empty` smoke test, the eval's answer key, and the recorded research and expected swaps for the swap test |
| `test/`                             | The unit tests for the scripts                                                                                                                                    |
| `package.json`, `package-lock.json` | Pin the Claude Agent SDK, which includes Claude Code                                                                                                              |

<!-- vale Vale.Spelling = YES -->

## Run and Test

The agent has four kinds of tests.

<!-- vale Vale.Spelling = NO -->
<!-- vale alex.ProfanityUnlikely = NO -->
<!-- alex.ProfanityUnlikely flags "failure", the plain word for a failed test in this table. -->

| Test               | What it checks                                                                                                                                                                                                                                                                                                                                                                                                           | Why it matters                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unit tests         | Each exported function in the scripts, the whole research run in `main`, and the command lines of the other scripts, with inputs that the test files define. A stand-in for the Claude Agent SDK plays each researcher, so no test calls the API or opens a web page. The unit tests run first in every workflow run. They run with no network, finish in under a second, and cost nothing.                              | They catch a code change that breaks the grouping, the prompt text, the settings that each researcher starts with, the time limit, the handling of a researcher error, the startup check, the answer check, the summary format, the Slack message, the Slack channel and failure notice, the swap, the diff check, the pull request body, the comparison with the hand fix, or the workflow's rules for the eval grade and the GitHub token. They cannot show how a change to the prompt, the model, or the SDK changes the answers, because no real researcher runs. |
| Swap test          | `test-cases/moved-links/research.json` holds the answers from a real `moved-links` eval run. The swaps run on the docs as they were before the hand fix in commit 516ac87b5, with no researcher and no API key. Each file that the commit changed must match it line for line. The result must also match `test-cases/moved-links/fixes.json`: the files that each swap changed and the pages where it left the old URL. | It shows how a change to the swap, the diff check, or the files that the swap may change works on a real week of links. It costs nothing, so it runs on every pull request that changes the agent.                                                                                                                                                                                                                                                                                                                                                                    |
| `moved-links` eval | A recorded weekly report goes to real researchers on the live web. `check-answer-key.mjs` needs an exact match with each new URL from the hand fix in commit 516ac87b5. The swaps then run on the docs as they were before that commit, and each file that the commit changed must match it line for line. The step lists the other files that the swaps changed, without failing.                                       | It shows whether the researchers find the right new URLs, and whether their swaps make the same edits as a person. It can fail when no code changed, because the model can answer differently, or a page can move again and make the answer key stale. A failure is a reason to look, not proof of a bug.                                                                                                                                                                                                                                                             |
| `empty` smoke test | A recorded report with no broken URLs. The test passes when no step fails. Nothing checks the summary text.                                                                                                                                                                                                                                                                                                              | A week with no broken links must pass without starting a researcher.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

A pull request that changes the agent runs the unit tests and the swap test. When it changes a file in
`eval-triggers.json`, such as the prompt, the model in `research-settings.json`, or the Claude Agent SDK, it also runs
the `moved-links` eval. Recent eval runs cost about $0.40 each. A run that someone starts by hand runs the swap test
too. A scheduled run has the unit tests and the `live` case. The `empty` smoke test runs only when someone runs it by
hand.

The unit tests cannot show how a change to the prompt, the model, or the Claude Agent SDK changes the answers, which is
why those changes run the eval. A Dependabot update of the SDK is code that nobody has read yet, so its eval stops at
the API key check, even after a person updates the branch. Read the update, then run the `moved-links` case by hand on
its branch. On **Run workflow**, select the Dependabot branch under **Use workflow from**.

<!-- vale spectrocloud-docs-internal.inclusive = NO -->
<!-- The inclusive rule flags `master`, the name of this repository's default branch. -->

To run the agent by hand, open the **Actions** tab of the repository, select **Link Fix Agent**, and select **Run
workflow**. Pick a case. The `live` case checks the docs as they are, posts the findings to #private-team-docs, and
opens a pull request with the swaps, like the Monday run. A `live` run of a branch other than `master` is a test, so it
posts to #private-docs-bot-test and opens no pull request. The `moved-links` case runs the eval, and the `empty` case
runs the smoke test. Both post to #private-docs-bot-test.

<!-- vale spectrocloud-docs-internal.inclusive = YES -->

<!-- vale alex.ProfanityUnlikely = YES -->
<!-- vale Vale.Spelling = YES -->

<!-- vale Vale.Spelling = NO -->

<!-- vale spectrocloud-docs-internal.inclusive = NO -->
<!-- The inclusive rule flags `master`, the name of this repository's default branch. -->

To follow a run, open the job and expand its steps. The following table lists what the log of each step shows.

| Step                                                            | What the log shows                                                                                                                                                   |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Count the broken links**                                      | How many broken links the report lists, with the status, URL, and page of each.                                                                                      |
| **Research the broken links**                                   | Each finding as soon as its researcher finishes, with its outcome, new URL, and evidence.                                                                            |
| **Write the findings to the summary**                           | How many findings went to the job summary file, the count for each outcome, and the link to the **Summary** tab of the run, where the findings appear in full.       |
| **Post the findings to Slack**                                  | On scheduled and manual runs, the channel and the message that went to it.                                                                                           |
| **Swap the moved links**                                        | Each moved URL with the number of files that it changed, and the pages where it left the old URL for a person.                                                       |
| **Check that only the swaps changed the docs**                  | That every change is a swap, or each line that changed beyond a swap.                                                                                                |
| **Show the pull request that this test would open**             | In a test, the title and changes of the pull request that the run would open. The **Summary** tab also shows its body.                                               |
| **Open the pull request**                                       | In a `live` run on `master`, the link to the new pull request.                                                                                                       |
| **Compare the swaps with the hand fix**                         | In the `moved-links` eval, whether the swaps match the hand fix, and the other files that they changed.                                                              |
| **Swap the recorded research and compare it with the hand fix** | In the **Swap test with recorded research** job, each swap, the diff check, whether the swaps match the hand fix, and any difference from the expected `fixes.json`. |
| **Compare with the answer key**                                 | In the `moved-links` eval, how many new URLs match the hand fix.                                                                                                     |
| **List the changed files that can change the answers**          | In the **Check whether the answers can change** job of a pull request, the files that start the eval, or a line saying that only the unit tests run.                 |

<!-- vale spectrocloud-docs-internal.inclusive = YES -->

<!-- vale Vale.Spelling = YES -->

To run the unit tests, issue the following commands from the repository root. The first command installs the Claude
Agent SDK.

```shell
npm ci --prefix .github/link-fix-agent
node --test ".github/link-fix-agent/test/*.test.mjs"
```

```bash hideClipboard title="Example Output"
✔ write-pr-text.mjs writes the body for the saved research and fixes (87.703208ms)
ℹ tests 67
ℹ suites 0
ℹ pass 67
ℹ fail 0
```
