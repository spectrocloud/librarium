#!/usr/bin/env bash

####################################################################################################
# Checks Spectro Cloud's page in the partner-validated section of NVIDIA's GPU Operator
# documentation for upstream changes, opens a DOC ticket with the findings, and posts the ticket to
# Slack. The NVIDIA Partner Page Check workflow (.github/workflows/nvidia-partner-page-check.yaml)
# runs it once a quarter.
#
# It checks:
#   - Whether NVIDIA has released a GPU Operator version newer than the one in the page's Validated
#     Configuration Matrix.
#   - Whether NVIDIA's copy of the page still matches the copy in this repository. The two copies
#     are meant to stay identical, as docs/external/README.md describes.
#   - Which upstream commits changed the page, the partner-validated template, or the section's
#     index.rst, which holds NVIDIA's requirements for partners, in the last LOOKBACK_DAYS days.
#   - Whether the published page loads.
#
# It opens a ticket every quarter, even when nothing changed, so that someone reviews the page. If
# an open ticket with the same summary exists, it reuses that ticket instead of opening another, so
# rerunning after a failed Slack post does not create a duplicate.
#
# Everything the script checks is public, so it prints its findings. It never prints the Jira
# credentials, the GitHub token, or the Slack webhook.
#
# Required environment variables:
#   JIRA_EMAIL, JIRA_API_TOKEN  Basic auth for the Jira REST API. The account must be able to
#                               create, link, and schedule (set the due date of) issues in the DOC
#                               project.
#   SLACK_WEBHOOK_URL           The incoming webhook that receives the post. Not needed with
#                               DRY_RUN=1.
#
# Optional environment variables:
#   GITHUB_TOKEN         Raises the GitHub API rate limit. A local run works without it.
#   LOOKBACK_DAYS        How many days back to list upstream commits. Default: 95, a quarter plus a
#                        few days of overlap, so that a delayed run misses no commits. A commit in
#                        the overlap appears in two tickets.
#   ASSIGNEE_ACCOUNT_ID  The Jira account ID to assign the ticket to. Default: unassigned.
#   TEST_TICKET          Set to 1 to prefix the summary with [Test], so that the ticket does not
#                        count as the quarter's review.
#   DRY_RUN              Set to 1 to run every check, including the Jira permission check, and print
#                        the ticket and the Slack message instead of creating or posting them.
#   PAGE_PATH            Read the page from another file, for example to test a change. The ticket
#                        still links to REPO_PAGE_PATH.
#
# Local dry run, from the repository root:
#   JIRA_EMAIL=<you>@spectrocloud.com JIRA_API_TOKEN=<token> DRY_RUN=1 \
#     ./scripts/nvidia-partner-page-check.sh
####################################################################################################

set -euo pipefail

# The page and its upstream copy.
REPO_PAGE_PATH="docs/external/nvidia/cloud-native-docs/partner-validated/spectro-cloud-paletteai.rst"
PAGE_PATH="${PAGE_PATH:-$REPO_PAGE_PATH}"
UPSTREAM_REPO="NVIDIA/cloud-native-docs"
UPSTREAM_BRANCH="main"
UPSTREAM_PAGE="partner-validated/spectro-cloud-paletteai.rst"
UPSTREAM_TEMPLATE="partner-validated/PARTNER-VALIDATED-TEMPLATE.rst"
UPSTREAM_INDEX="partner-validated/index.rst"
OPERATOR_REPO="NVIDIA/gpu-operator"
LIVE_URL="https://docs.nvidia.com/datacenter/cloud-native/partner-validated/latest/spectro-cloud-paletteai.html"

# The ticket. Every quarterly ticket links to the epic that added the page.
JIRA_DOMAIN="https://spectrocloud.atlassian.net"
JIRA_PROJECT="DOC"
PARENT_KEY="DOC-3467"
JIRA_LABEL="docs:maintenance"
JIRA_PRIORITY="Medium (P3)"
DUE_DAYS=30

LOOKBACK_DAYS="${LOOKBACK_DAYS:-95}"
ASSIGNEE_ACCOUNT_ID="${ASSIGNEE_ACCOUNT_ID:-}"
TEST_TICKET="${TEST_TICKET:-0}"
DRY_RUN="${DRY_RUN:-0}"
GITHUB_TOKEN="${GITHUB_TOKEN:-}"
REPOSITORY="${GITHUB_REPOSITORY:-spectrocloud/librarium}"

# fail <message> [hint]
# Prints the message, passes the hint (default: the message) to the workflow's failure notice, and
# exits.
fail() {
  echo "❌  $1" >&2
  if [[ -n "${GITHUB_OUTPUT:-}" ]]; then
    echo "failure_hint=${2:-$1}" >>"$GITHUB_OUTPUT"
  fi
  exit 1
}

for var in JIRA_EMAIL JIRA_API_TOKEN; do
  if [[ -z "${!var:-}" ]]; then
    fail "${var} is not set." "The ${var} secret is empty."
  fi
done

if [[ "$DRY_RUN" != "1" && -z "${SLACK_WEBHOOK_URL:-}" ]]; then
  fail "SLACK_WEBHOOK_URL is not set. Set DRY_RUN=1 to print the message instead." "The Slack webhook secret is empty."
fi

[[ "$LOOKBACK_DAYS" =~ ^[1-9][0-9]*$ ]] || fail "LOOKBACK_DAYS must be a positive whole number."
[[ -z "$ASSIGNEE_ACCOUNT_ID" || "$ASSIGNEE_ACCOUNT_ID" =~ ^[A-Za-z0-9:-]+$ ]] || fail "ASSIGNEE_ACCOUNT_ID must be a Jira account ID."
[[ -f "$PAGE_PATH" ]] || fail "The page is not at ${PAGE_PATH}." "The page is not at ${PAGE_PATH}. If it moved, update REPO_PAGE_PATH in scripts/nvidia-partner-page-check.sh and the workflow's sparse checkout."

WORKDIR=$(mktemp -d)
trap 'rm -rf "$WORKDIR"' EXIT

# Escapes a value for a double-quoted curl config entry. sed reads the value on standard input, so it
# never appears on a command line, and it escapes the same way in every bash version.
curlrc_quote() {
  printf '"%s"' "$(printf '%s' "$1" | sed -e 's/\\/\\\\/g' -e 's/"/\\"/g')"
}

# Pass the credentials and the webhook URL to curl in config files instead of on its command line,
# where other processes could read them. printf is a shell builtin, so it does not expose them
# either.
umask 077
printf 'user = %s\n' "$(curlrc_quote "${JIRA_EMAIL}:${JIRA_API_TOKEN}")" >"$WORKDIR/jira.curlrc"
: >"$WORKDIR/github.curlrc"
if [[ -n "$GITHUB_TOKEN" ]]; then
  printf 'header = %s\n' "$(curlrc_quote "Authorization: Bearer ${GITHUB_TOKEN}")" >"$WORKDIR/github.curlrc"
fi
if [[ "$DRY_RUN" != "1" ]]; then
  printf 'url = %s\n' "$(curlrc_quote "$SLACK_WEBHOOK_URL")" >"$WORKDIR/slack.curlrc"
fi

# A request makes up to three tries of 20 seconds each, and gives up after about 70 seconds. A run
# makes about a dozen requests, so even if every one of them times out, the run ends in about 13
# minutes, inside the workflow's 15-minute step timeout.
CURL_LIMITS=(--max-time 20 --retry 2 --retry-delay 5 --retry-max-time 45)
# curl retries a timed-out or 5xx POST even when the server acted on it, so a request that creates
# something gets one try.
CURL_ONCE=(--max-time 30)

# jira_request <method> <path> [body-file] [once]
# Writes the response body to $WORKDIR/response.json and the status code to HTTP_STATUS. Pass "once"
# to send the request without retries.
jira_request() {
  local method=$1 path=$2 body=${3:-}
  local limits=("${CURL_LIMITS[@]}")
  if [[ "${4:-}" == "once" ]]; then
    limits=("${CURL_ONCE[@]}")
  fi
  local args=(-sS -K "$WORKDIR/jira.curlrc" -X "$method" -o "$WORKDIR/response.json" -w '%{http_code}'
    "${limits[@]}" -H "Accept: application/json")
  if [[ -n "$body" ]]; then
    args+=(-H "Content-Type: application/json" --data "@${body}")
  fi
  : >"$WORKDIR/response.json"
  HTTP_STATUS=$(curl "${args[@]}" "${JIRA_DOMAIN}${path}") || HTTP_STATUS="000"
}

# check_jira <what> [expected-status]
# Fails with a hint unless the last request returned the expected status (default: 200).
check_jira() {
  local what=$1 expected=${2:-200} hint
  if [[ "$HTTP_STATUS" == "$expected" ]]; then
    return 0
  fi
  case "$HTTP_STATUS" in
  401 | 403)
    hint="Jira returned HTTP ${HTTP_STATUS} for the ${what}. The JIRA_API_TOKEN secret has likely expired or been rotated, or the JIRA_EMAIL account lost access to the ${JIRA_PROJECT} project."
    ;;
  404)
    if [[ "$what" == "${PARENT_KEY} lookup" ]]; then
      hint="Jira returned HTTP 404 for the ${what}. Check that ${PARENT_KEY} exists and that the JIRA_EMAIL account can see it."
    else
      hint="Jira returned HTTP 404 for the ${what}. Jira might have moved or retired the REST API endpoint that scripts/nvidia-partner-page-check.sh calls."
    fi
    ;;
  000)
    hint="The Jira ${what} got no response. It timed out or could not connect."
    ;;
  *)
    hint="Jira returned HTTP ${HTTP_STATUS} for the ${what}."
    ;;
  esac
  jq -r '(.errorMessages // [])[], ((.errors // {}) | to_entries[] | "\(.key): \(.value)")' \
    "$WORKDIR/response.json" >&2 2>/dev/null || true
  fail "Jira ${what} failed with HTTP ${HTTP_STATUS}." "$hint"
}

# jira_search <what> <jql> <fields-json> <out-file>
# Writes every matching issue, across all result pages, to <out-file> as one JSON array.
jira_search() {
  local what=$1 jql=$2 fields=$3 out=$4 token="" pages=0
  echo '[]' >"$out"
  while :; do
    pages=$((pages + 1))
    if ((pages > 20)); then
      fail "The ${what} returned more than 20 pages of results."
    fi
    jq -n --arg jql "$jql" --argjson fields "$fields" --arg token "$token" \
      '{jql: $jql, fields: $fields, maxResults: 100} + (if $token == "" then {} else {nextPageToken: $token} end)' \
      >"$WORKDIR/request.json"
    jira_request POST /rest/api/3/search/jql "$WORKDIR/request.json"
    check_jira "$what"
    jq -s '.[0] + (.[1].issues // [])' "$out" "$WORKDIR/response.json" >"$WORKDIR/merged.json"
    mv "$WORKDIR/merged.json" "$out"
    token=$(jq -r '.nextPageToken // ""' "$WORKDIR/response.json")
    if [[ -z "$token" ]]; then
      break
    fi
  done
}

# github_get <path> <out-file> [accept]
# GETs a GitHub REST API path. Writes the body to <out-file> and the status code to HTTP_STATUS.
github_get() {
  local path=$1 out=$2 accept=${3:-application/vnd.github+json}
  : >"$out"
  HTTP_STATUS=$(curl -sS -K "$WORKDIR/github.curlrc" -o "$out" -w '%{http_code}' "${CURL_LIMITS[@]}" \
    -H "Accept: ${accept}" -H "X-GitHub-Api-Version: 2022-11-28" "https://api.github.com${path}") || HTTP_STATUS="000"
}

# check_github <what>
# Fails with a hint unless the last GitHub request returned 200.
check_github() {
  local what=$1 hint
  if [[ "$HTTP_STATUS" == "200" ]]; then
    return 0
  fi
  case "$HTTP_STATUS" in
  403 | 429)
    hint="GitHub returned HTTP ${HTTP_STATUS} for the ${what}, likely a rate limit. Rerun the workflow later."
    ;;
  000)
    hint="The GitHub ${what} got no response. It timed out or could not connect."
    ;;
  *)
    hint="GitHub returned HTTP ${HTTP_STATUS} for the ${what}."
    ;;
  esac
  fail "GitHub ${what} failed with HTTP ${HTTP_STATUS}." "$hint"
}

####################################################################################################
# Jira access. Jira treats a bad or expired token as an anonymous user instead of rejecting it, so
# check the token first, then the permissions that creating the ticket needs.
####################################################################################################

jira_request GET /rest/api/3/myself
check_jira "token check"
echo "Jira token check: HTTP 200."

# SCHEDULE_ISSUES covers the due date.
PERMISSIONS="CREATE_ISSUES,LINK_ISSUES,SCHEDULE_ISSUES"
if [[ -n "$ASSIGNEE_ACCOUNT_ID" ]]; then
  PERMISSIONS+=",ASSIGN_ISSUES"
fi
jira_request GET "/rest/api/3/mypermissions?projectKey=${JIRA_PROJECT}&permissions=${PERMISSIONS}"
check_jira "permission check"
MISSING_PERMISSIONS=$(jq -r '[.permissions // {} | to_entries[] | select(.value.havePermission != true) | .key] | join(", ")' \
  "$WORKDIR/response.json")
if [[ -n "$MISSING_PERMISSIONS" ]]; then
  fail "The JIRA_EMAIL account is missing these ${JIRA_PROJECT} permissions: ${MISSING_PERMISSIONS}." \
    "The JIRA_EMAIL account is missing these ${JIRA_PROJECT} permissions: ${MISSING_PERMISSIONS}. Ask a Jira admin to grant them, or store another account's credentials in the JIRA_EMAIL and JIRA_API_TOKEN secrets."
fi
echo "Jira permission check: HTTP 200. The account can create, link, $([[ -n "$ASSIGNEE_ACCOUNT_ID" ]] && echo "schedule, and assign" || echo "and schedule") ${JIRA_PROJECT} issues."

jira_request GET "/rest/api/3/issue/${PARENT_KEY}?fields=summary"
check_jira "${PARENT_KEY} lookup"
echo "Jira ${PARENT_KEY} lookup: HTTP 200."

####################################################################################################
# The validated GPU Operator version, from the GPU Operator column of the page's Validated
# Configuration Matrix. Other partner pages write Kubernetes as v1.35.6, so find the column by its
# header instead of by the version format.
####################################################################################################

VALIDATED_CELLS=$(awk '
  /^\.\. list-table::/ { if (!done) in_table = 1; next }
  in_table && /^[^[:space:]]/ { in_table = 0; done = 1 }
  !in_table { next }
  /^[[:space:]]*\* - / { row++; cell = 1; sub(/^[[:space:]]*\* - /, ""); text[row, cell] = $0; next }
  row > 0 && /^[[:space:]]+- / { cell++; sub(/^[[:space:]]+- /, ""); text[row, cell] = $0; next }
  row > 0 && /[^[:space:]]/ { sub(/^[[:space:]]+/, ""); text[row, cell] = text[row, cell] " " $0 }
  END {
    col = 0
    for (c = 1; ((1, c) in text); c++) {
      header = text[1, c]
      gsub(/\|/, " ", header)
      gsub(/[[:space:]]+/, " ", header)
      if (header ~ /GPU Operator/) { col = c; break }
    }
    if (col == 0) exit
    for (r = 2; r <= row; r++) {
      value = text[r, col]
      gsub(/\|/, " ", value)
      gsub(/[[:space:]]+/, " ", value)
      gsub(/^ | $/, "", value)
      print value
    }
  }
' "$PAGE_PATH")

if [[ -z "$VALIDATED_CELLS" ]]; then
  fail "Found no GPU Operator column in the matrix in ${PAGE_PATH}." \
    "Found no GPU Operator column in the Validated Configuration Matrix in ${PAGE_PATH}. If the matrix changed, update the parser in scripts/nvidia-partner-page-check.sh."
fi

# One row per validated product version. Compare against the newest.
VALIDATED=$(printf '%s\n' "$VALIDATED_CELLS" | jq -R -s -r '
  split("\n") | map(select(length > 0))
  | if all(test("^v?[0-9]+\\.[0-9]+\\.[0-9]+$")) then
      map("v" + ltrimstr("v")) | sort_by(ltrimstr("v") | split(".") | map(tonumber)) | last
    else empty end')
if [[ -z "$VALIDATED" ]]; then
  fail "A GPU Operator cell in ${PAGE_PATH} is not a version such as v26.7.2." \
    "A GPU Operator cell in the matrix in ${PAGE_PATH} is not a version such as v26.7.2. If the matrix changed, update the parser in scripts/nvidia-partner-page-check.sh."
fi

####################################################################################################
# Upstream checks. Everything here is public.
####################################################################################################

github_get "/repos/${OPERATOR_REPO}/releases?per_page=50" "$WORKDIR/releases.json"
check_github "GPU Operator release list"
echo "GPU Operator releases: HTTP 200. The page validates ${VALIDATED}."

github_get "/repos/${UPSTREAM_REPO}/contents/${UPSTREAM_PAGE}?ref=${UPSTREAM_BRANCH}" "$WORKDIR/upstream-page.rst" \
  "application/vnd.github.raw+json"
: >"$WORKDIR/diff.txt"
DIFF_TRUNCATED=0
if [[ "$HTTP_STATUS" == "404" ]]; then
  PAGE_STATE="missing"
else
  check_github "upstream page download"
  if cmp -s "$PAGE_PATH" "$WORKDIR/upstream-page.rst"; then
    PAGE_STATE="identical"
  else
    PAGE_STATE="differs"
    diff -u -L "librarium: ${REPO_PAGE_PATH}" -L "NVIDIA: ${UPSTREAM_PAGE}" "$PAGE_PATH" "$WORKDIR/upstream-page.rst" \
      >"$WORKDIR/diff-full.txt" || true
    # Keep the ticket readable: cut a long diff at the last full line before 4000 bytes, and give the
    # command for the full diff.
    if (($(wc -c <"$WORKDIR/diff-full.txt") > 4000)); then
      head -c 4000 "$WORKDIR/diff-full.txt" | sed '$d' >"$WORKDIR/diff.txt"
      DIFF_TRUNCATED=1
    else
      cp "$WORKDIR/diff-full.txt" "$WORKDIR/diff.txt"
    fi
  fi
fi
echo "NVIDIA's copy of the page: ${PAGE_STATE}."

SINCE=$(jq -nr --argjson days "$LOOKBACK_DAYS" '(now - $days * 86400) | strftime("%Y-%m-%dT%H:%M:%SZ")')
: >"$WORKDIR/commit-groups.jsonl"
for path in "$UPSTREAM_PAGE" "$UPSTREAM_TEMPLATE" "$UPSTREAM_INDEX"; do
  github_get "/repos/${UPSTREAM_REPO}/commits?sha=${UPSTREAM_BRANCH}&path=${path}&since=${SINCE}&per_page=100" \
    "$WORKDIR/commits.json"
  check_github "commit list for ${path}"
  jq -c --arg path "$path" '{path: $path, commits: [.[] | {
      sha: .sha[0:9],
      date: ((.commit.committer.date // "")[0:10]),
      message: ((.commit.message // "") | split("\n")[0]),
      url: .html_url
    }]}' "$WORKDIR/commits.json" >>"$WORKDIR/commit-groups.jsonl"
done
echo "Upstream commits since ${SINCE:0:10}: $(jq -s '[.[].commits[].sha] | unique | length' "$WORKDIR/commit-groups.jsonl")."

LIVE_STATUS=$(curl -sS -L -o /dev/null -w '%{http_code}' "${CURL_LIMITS[@]}" "$LIVE_URL") || LIVE_STATUS="000"
echo "Published page: HTTP ${LIVE_STATUS}."

####################################################################################################
# The ticket and the Slack message.
####################################################################################################

YEAR=$(date -u +%Y)
MONTH=$(date -u +%m)
QUARTER=$(( (10#$MONTH - 1) / 3 + 1 ))
SUMMARY="Q${QUARTER} ${YEAR} - NVIDIA Partner-Validated Page Review"
if [[ "$TEST_TICKET" == "1" ]]; then
  SUMMARY="[Test] ${SUMMARY}"
fi

if [[ -n "${GITHUB_RUN_ID:-}" ]]; then
  RUN_URL="${GITHUB_SERVER_URL:-https://github.com}/${REPOSITORY}/actions/runs/${GITHUB_RUN_ID}"
else
  RUN_URL=""
fi

cat >"$WORKDIR/report.jq" <<'JQ'
def ver: ltrimstr("v") | split(".") | map(tonumber);
def release_line: ver | .[0:2] | map(tostring) | join(".");

# Atlassian Document Format building blocks. A text node must not be empty.
def text($t): {type: "text", text: $t};
def link($t; $url): {type: "text", text: $t, marks: [{type: "link", attrs: {href: $url}}]};
def code($t): {type: "text", text: $t, marks: [{type: "code"}]};
def para($nodes): {type: "paragraph", content: $nodes};
def heading($t): {type: "heading", attrs: {level: 3}, content: [text($t)]};
def bullets($items): {type: "bulletList", content: [$items[] | {type: "listItem", content: [para(.)]}]};
def codeblock($t): {type: "codeBlock", attrs: {language: "diff"}, content: [text($t)]};

# Renders the description as plain text for a dry run.
def plain:
  if .type == "text" then
    ([(.marks // [])[] | select(.type == "link") | .attrs.href] | first) as $href
    | if $href then "\(.text) (\($href))" else .text end
  elif .type == "paragraph" then ((.content // []) | map(plain) | join("")) + "\n"
  elif .type == "heading" then "\n" + ((.content // []) | map(plain) | join("")) + "\n"
  elif .type == "bulletList" then (.content | map("  - " + ((.content // []) | map(plain) | join("") | rtrimstr("\n")) + "\n") | join(""))
  elif .type == "codeBlock" then ((.content // []) | map(.text) | join("")) + "\n"
  elif .type == "doc" then (.content | map(plain) | join(""))
  else "" end;

def esc: gsub("&"; "&amp;") | gsub("<"; "&lt;") | gsub(">"; "&gt;");
def count($n; $one; $many): if $n == 1 then "1 \($one)" else "\($n) \($many)" end;
# Joins ["a", "b", "c"] as "a, b, and c".
def series:
  if length <= 1 then (.[0] // "")
  elif length == 2 then "\(.[0]) and \(.[1])"
  else "\(.[0:-1] | join(", ")), and \(.[-1])" end;

($releases[0]
  | map(select((.draft | not) and (.prerelease | not) and (.tag_name | test("^v[0-9]+\\.[0-9]+\\.[0-9]+$"))))
  | map({tag: .tag_name, url: .html_url, date: ((.published_at // "")[0:10])})
  | map(select((.tag | ver) > ($validated | ver)))
  | sort_by(.tag | ver) | reverse) as $newer
| ($newer | map(select((.tag | release_line) != ($validated | release_line)) | .tag | release_line) | unique) as $new_lines
| ("the " + ($new_lines | series) + (if ($new_lines | length) == 1 then " release line" else " release lines" end)) as $new_lines_text
| ($groups | map(select(.commits | length > 0))) as $changed
# A commit that also changed the page is our own upstream pull request, whose index.rst change is
# our toctree entry. Only other commits to the template or the index need a check.
| [$groups[] | select(.path == $upstream_page) | .commits[].sha] as $page_shas
| [$changed[] | select(.path != $upstream_page)
    | select([.commits[] | select(.sha as $sha | $page_shas | index($sha) | not)] | length > 0)
    | .path] as $action_paths
| {
    ($upstream_page): "The page",
    ($upstream_template): "The partner-validated template",
    ($upstream_index): "The section index, which holds the partner requirements and the toctree"
  } as $labels
| "https://github.com/\($upstream_repo)/blob/\($upstream_branch)" as $upstream_blob

# What someone has to do. Each entry is a list of ADF inline nodes.
| [
    (if $page_state == "differs" then
      [text("NVIDIA's copy of the page differs from the librarium copy. Copy NVIDIA's changes into "), code($repo_page_path),
       text(", as "), code("docs/external/README.md"), text(" describes.")]
    else empty end),
    (if $page_state == "missing" then
      [text("NVIDIA's copy of the page is gone from "), code($upstream_branch),
       text(". Find out whether NVIDIA moved or removed it.")]
    else empty end),
    (if ($new_lines | length) > 0 then
      [text("NVIDIA released \($new_lines_text) of the GPU Operator, up to \($newer[0].tag), after the validated \($validated). Decide whether to ask for a re-validation. \($parent_key) lists the contacts.")]
    else empty end),
    (if ($action_paths | index($upstream_template)) then
      [text("The partner-validated template changed. Check the page against the new template.")]
    else empty end),
    (if ($action_paths | index($upstream_index)) then
      [text("The section index changed. Check whether NVIDIA changed its requirements for partners. A toctree entry for another partner needs nothing.")]
    else empty end),
    (if $live_status != "200" then
      [text("The published page returned HTTP \($live_status). Find out whether NVIDIA moved it, and update "), code("LIVE_URL"),
       text(" in "), code("scripts/nvidia-partner-page-check.sh"), text(".")]
    else empty end)
  ] as $actions

| (if ($newer | length) == 0 then
    "The validated \($validated) is still the latest GPU Operator release."
  elif ($new_lines | length) > 0 then
    "NVIDIA released \(count($newer | length; "GPU Operator version"; "GPU Operator versions")) newer than the validated \($validated), up to \($newer[0].tag), including \($new_lines_text)."
  else
    "NVIDIA released \($newer | map(.tag) | join(", ")), \(if ($newer | length) == 1 then "a patch release" else "patch releases" end) on the validated \($validated | release_line) line. A patch release does not change the validated configuration."
  end) as $operator_sentence

| (if $page_state == "identical" then "NVIDIA's copy of the page matches the librarium copy."
  elif $page_state == "differs" then "NVIDIA's copy of the page differs from the librarium copy."
  else "NVIDIA's copy of the page is gone from \($upstream_branch)." end) as $page_sentence

| (if ($changed | length) == 0 then
    "No upstream commits changed the page, the template, or the section index since \($since)."
  else
    "\(count([$changed[].commits[].sha] | unique | length; "upstream commit"; "upstream commits")) changed \($changed | map($labels[.path] | ascii_downcase | sub(", which.*$"; "")) | series) since \($since)."
  end) as $commits_sentence

| (if $live_status == "200" then "The published page loads."
  else "The published page returned HTTP \($live_status)." end) as $live_sentence

| {
    type: "doc",
    version: 1,
    content: ([
      para([
        text("This ticket is the quarterly review of Spectro Cloud's page in the partner-validated section of NVIDIA's GPU Operator documentation. Refer to the "),
        link("published page"; $live_url), text(", the "),
        link("librarium copy"; "https://github.com/\($repository)/blob/master/\($repo_page_path)"), text(", and "),
        link("NVIDIA's copy"; "\($upstream_blob)/\($upstream_page)"), text(".")
      ]),
      heading("What to Do"),
      (if ($actions | length) > 0 then
        bullets($actions + [[text("When you finish, comment with what you changed, and resolve this ticket.")]])
      else
        para([text("The checks found nothing to change. Read the page once, comment that it is current, and resolve this ticket.")])
      end),
      heading("GPU Operator Releases"),
      para([text($operator_sentence)]),
      (if ($newer | length) > 0 then bullets($newer | map([link(.tag; .url), text(", released \(.date)")])) else empty end),
      heading("NVIDIA's Copy of the Page"),
      para([text($page_sentence)]),
      (if $page_state == "differs" then codeblock($diff) else empty end),
      (if $diff_truncated == "1" then
        para([text("The diff is cut short. For the full diff, run "),
          code("curl -sSL https://raw.githubusercontent.com/\($upstream_repo)/\($upstream_branch)/\($upstream_page) | diff -u \($repo_page_path) -"),
          text(" from the root of librarium.")])
      else empty end),
      heading("Upstream Changes Since \($since)"),
      para([text($commits_sentence)]),
      ($changed[] | (para([text($labels[.path] + " ("), code(.path), text("):")]),
        bullets(.commits | map([link(.sha; .url), text(" \(.message), \(.date)")])))),
      heading("Published Page"),
      para([text($live_sentence)]),
      para(if $run_url != "" then
        [text("The "), link("NVIDIA Partner Page Check workflow"; $run_url), text(" opened this ticket.")]
      else
        [text("A local run of "), code("scripts/nvidia-partner-page-check.sh"), text(" opened this ticket.")]
      end)
    ] | map(select(. != null)))
  } as $description

| {
    fields: ({
      project: {key: $project},
      issuetype: {name: "Task"},
      summary: $summary,
      description: $description,
      labels: [$label],
      priority: {name: $priority},
      duedate: ((now + $due_days * 86400) | strftime("%Y-%m-%d"))
    } + (if $assignee == "" then {} else {assignee: {accountId: $assignee}} end)),
    update: {issuelinks: [{add: {type: {name: "Relates"}, outwardIssue: {key: $parent_key}}}]},
    action_count: ($actions | length),
    plain: ($description | plain),
    slack_lines: [$operator_sentence, $page_sentence, $commits_sentence, $live_sentence] | map(esc)
  }
JQ

jq -n -f "$WORKDIR/report.jq" \
  --slurpfile releases "$WORKDIR/releases.json" \
  --slurpfile groups "$WORKDIR/commit-groups.jsonl" \
  --rawfile diff "$WORKDIR/diff.txt" \
  --arg validated "$VALIDATED" \
  --arg page_state "$PAGE_STATE" \
  --arg diff_truncated "$DIFF_TRUNCATED" \
  --arg since "${SINCE:0:10}" \
  --arg live_status "$LIVE_STATUS" \
  --arg live_url "$LIVE_URL" \
  --arg repo_page_path "$REPO_PAGE_PATH" \
  --arg repository "$REPOSITORY" \
  --arg upstream_repo "$UPSTREAM_REPO" \
  --arg upstream_branch "$UPSTREAM_BRANCH" \
  --arg upstream_page "$UPSTREAM_PAGE" \
  --arg upstream_template "$UPSTREAM_TEMPLATE" \
  --arg upstream_index "$UPSTREAM_INDEX" \
  --arg parent_key "$PARENT_KEY" \
  --arg project "$JIRA_PROJECT" \
  --arg summary "$SUMMARY" \
  --arg label "$JIRA_LABEL" \
  --arg priority "$JIRA_PRIORITY" \
  --argjson due_days "$DUE_DAYS" \
  --arg assignee "$ASSIGNEE_ACCOUNT_ID" \
  --arg run_url "$RUN_URL" \
  >"$WORKDIR/report.json"

ACTION_COUNT=$(jq -r .action_count "$WORKDIR/report.json")
jq '{fields, update}' "$WORKDIR/report.json" >"$WORKDIR/create.json"

# slack_payload <ticket-key> <reused: 0 or 1>
slack_payload() {
  jq --arg key "$1" --arg reused "$2" --arg domain "$JIRA_DOMAIN" --arg summary "$SUMMARY" \
    --arg assignee "$ASSIGNEE_ACCOUNT_ID" '
    def esc: gsub("&"; "&amp;") | gsub("<"; "&lt;") | gsub(">"; "&gt;");
    [
      "*\($summary | esc):* <\($domain)/browse/\($key)|\($key)>\(if $reused == "1" then " (already open)" else "" end)",
      (.slack_lines[] | "• \(.)"),
      (if .action_count == 0 then "The checks found nothing to change. The ticket still needs one read of the page."
        elif .action_count == 1 then "1 finding needs action."
        else "\(.action_count) findings need action." end)
      + (if $assignee == "" then " To take it, open the ticket and select *Assign to me*." else "" end)
    ]
    | {text: join("\n"), unfurl_links: false, unfurl_media: false}
  ' "$WORKDIR/report.json"
}

# Reuse an open ticket with the same summary, so that a rerun does not create a duplicate. Text
# search in JQL is fuzzy, so filter by label and date, and then match the summary exactly.
jira_search "duplicate check" \
  "project = ${JIRA_PROJECT} AND labels = \"${JIRA_LABEL}\" AND created >= -100d AND statusCategory != Done" \
  '["summary"]' "$WORKDIR/existing.json"
EXISTING_KEY=$(jq -r --arg summary "$SUMMARY" '[.[] | select(.fields.summary == $summary) | .key] | first // ""' \
  "$WORKDIR/existing.json")
echo "Jira duplicate check: HTTP 200, ${EXISTING_KEY:-no open ticket with this summary}."

if [[ "$DRY_RUN" == "1" ]]; then
  echo
  echo "DRY_RUN=1, so nothing was created or posted. Findings that need action: ${ACTION_COUNT}."
  if [[ -n "$EXISTING_KEY" ]]; then
    echo "A real run would reuse ${EXISTING_KEY} instead of opening a ticket."
  fi
  echo
  jq -r '"Summary:  \(.fields.summary)",
    "Labels:   \(.fields.labels | join(", "))",
    "Priority: \(.fields.priority.name)",
    "Due:      \(.fields.duedate)",
    "Assignee: \(.fields.assignee.accountId // "unassigned")",
    "Link:     relates to \(.update.issuelinks[0].add.outwardIssue.key)",
    "",
    .plain' "$WORKDIR/report.json"
  echo "Slack message:"
  echo
  slack_payload "${EXISTING_KEY:-DOC-0000}" "$([[ -n "$EXISTING_KEY" ]] && echo 1 || echo 0)" | jq -r .text
  exit 0
fi

if [[ -n "$EXISTING_KEY" ]]; then
  TICKET_KEY="$EXISTING_KEY"
  REUSED=1
  echo "Reusing ${TICKET_KEY}."
else
  jira_request POST /rest/api/3/issue "$WORKDIR/create.json" once
  # With no response or a server error, Jira might have created the ticket anyway.
  if [[ "$HTTP_STATUS" == "000" || "$HTTP_STATUS" == 5?? ]]; then
    fail "Jira ticket creation failed with HTTP ${HTTP_STATUS}." \
      "Jira returned HTTP ${HTTP_STATUS} for the ticket creation (000 means no response), so it might have created the ticket anyway. Search ${JIRA_PROJECT} for \"${SUMMARY}\" before you rerun. A rerun reuses an open ticket with that summary."
  fi
  check_jira "ticket creation" 201
  TICKET_KEY=$(jq -r '.key // ""' "$WORKDIR/response.json")
  [[ -n "$TICKET_KEY" ]] || fail "Jira created the ticket but returned no key." \
    "Jira created the ticket but returned no key. Search ${JIRA_PROJECT} for \"${SUMMARY}\" before you rerun."
  REUSED=0
  echo "Jira ticket creation: HTTP 201, ${TICKET_KEY}."
fi

slack_payload "$TICKET_KEY" "$REUSED" >"$WORKDIR/payload.json"

# No retry here, so a slow response can never post twice. curl writes no response file when it
# cannot connect, so start with an empty one.
: >"$WORKDIR/slack-response.txt"
SLACK_STATUS=$(curl -sS -K "$WORKDIR/slack.curlrc" -X POST -o "$WORKDIR/slack-response.txt" -w '%{http_code}' \
  --max-time 30 -H "Content-Type: application/json" --data "@${WORKDIR}/payload.json") || SLACK_STATUS="000"
if [[ "$SLACK_STATUS" == "000" ]]; then
  fail "The Slack post got no response. It timed out or could not connect." \
    "The Slack post about ${TICKET_KEY} got no response, so it might have posted anyway. Check the channel before you rerun the workflow. A rerun reuses ${TICKET_KEY}."
elif [[ "$SLACK_STATUS" != "200" ]]; then
  # Slack answers with a short error code, such as invalid_token or channel_not_found. A proxy might
  # answer with a long HTML page instead, so read only its start. head comes first in the pipe, so
  # the pipe cannot fail with SIGPIPE under pipefail.
  SLACK_ERROR=$(head -c 2000 "$WORKDIR/slack-response.txt" | tr -cd 'a-z_')
  SLACK_ERROR=${SLACK_ERROR:0:60}
  fail "Slack rejected the post with HTTP ${SLACK_STATUS} (${SLACK_ERROR:-no error code})." \
    "Slack rejected the post about ${TICKET_KEY} with HTTP ${SLACK_STATUS} (${SLACK_ERROR:-no error code}). Check the webhook secret. A rerun reuses ${TICKET_KEY}."
fi

echo "Slack: HTTP 200. Posted ${TICKET_KEY}."
if [[ -n "${GITHUB_STEP_SUMMARY:-}" ]]; then
  echo "Posted ${TICKET_KEY} (${SUMMARY}) to Slack. Findings that need action: ${ACTION_COUNT}." >>"$GITHUB_STEP_SUMMARY"
fi
