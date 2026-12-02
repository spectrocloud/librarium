#!/usr/bin/env bash

####################################################################################################
# Checks the API IP addresses on the Palette public IPs page against DNS. When they differ, it opens
# a DOC ticket with the changes and posts the ticket to Slack. The Palette API IP Check workflow
# (.github/workflows/palette-api-ip-check.yaml) runs it once a month.
#
# api.spectrocloud.com routes each caller to one of three regional endpoints. Each regional
# endpoint is an AWS Classic Elastic Load Balancer, and AWS changes its IP addresses without notice.
# The script resolves each regional endpoint and compares its addresses with the page's rows for
# that region. It also resolves api.spectrocloud.com and reports any address that no regional
# endpoint returned, because the page assumes that the regional endpoints cover every address.
#
# It opens a ticket only when something differs. If an open ticket with the same summary exists, it
# reuses that ticket instead of opening another, so rerunning after a failed Slack post does not
# create a duplicate. It checks Jira access on every run, so expired credentials surface in a month
# with no changes, not in the month a ticket is needed.
#
# It cannot check the outbound IP addresses on the same page. Those are the source addresses of
# Palette's NAT gateways, which do not appear in DNS.
#
# Everything the script checks is public, so it prints its findings. It never prints the Jira
# credentials or the Slack webhook.
#
# Required environment variables:
#   JIRA_EMAIL, JIRA_API_TOKEN  Basic auth for the Jira REST API. The account must be able to
#                               create, link, and schedule (set the due date of) issues in the DOC
#                               project.
#   SLACK_WEBHOOK_URL           The incoming webhook that receives the post. Not needed with
#                               DRY_RUN=1.
#
# Optional environment variables:
#   ASSIGNEE_ACCOUNT_ID  The Jira account ID to assign the ticket to. Default: unassigned.
#   TEST_TICKET          Set to 1 to prefix the summary with [Test]. Resolve the test ticket
#                        afterward.
#   DRY_RUN              Set to 1 to run every check, including the Jira permission check, and print
#                        the ticket and the Slack message instead of creating or posting them.
#   PAGE_PATH            Read the page from another file, for example to test a change. The ticket
#                        still names REPO_PAGE_PATH.
#
# Local dry run, from the repository root:
#   JIRA_EMAIL=<you>@spectrocloud.com JIRA_API_TOKEN=<token> DRY_RUN=1 \
#     ./scripts/palette-api-ip-check.sh
####################################################################################################

set -euo pipefail

# The page, and the heading of the section that holds the API IP table. The table's first column
# is the IP address and its second column is the region.
REPO_PAGE_PATH="docs/docs-content/architecture/palette-public-ips.md"
PAGE_PATH="${PAGE_PATH:-$REPO_PAGE_PATH}"
LIVE_URL="https://docs.spectrocloud.com/architecture/palette-public-ips/"
SECTION_HEADING="API IP Addresses"

# The endpoint that customers call, and each region on the page with its regional endpoint.
GLOBAL_ENDPOINT="api.spectrocloud.com"
REGIONS="North East U.S.|api1.spectrocloud.com
South West U.S.|api2.spectrocloud.com
North West U.S.|api3.spectrocloud.com"

# The ticket. Every ticket links to the ticket that added this check.
JIRA_DOMAIN="https://spectrocloud.atlassian.net"
JIRA_PROJECT="DOC"
RELATED_KEY="DOC-3560"
JIRA_LABEL="docs:maintenance"
JIRA_PRIORITY="High (P2)"
DUE_DAYS=7

ASSIGNEE_ACCOUNT_ID="${ASSIGNEE_ACCOUNT_ID:-}"
TEST_TICKET="${TEST_TICKET:-0}"
DRY_RUN="${DRY_RUN:-0}"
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

[[ -z "$ASSIGNEE_ACCOUNT_ID" || "$ASSIGNEE_ACCOUNT_ID" =~ ^[A-Za-z0-9:-]+$ ]] || fail "ASSIGNEE_ACCOUNT_ID must be a Jira account ID."
[[ -f "$PAGE_PATH" ]] || fail "The page is not at ${PAGE_PATH}." "The page is not at ${PAGE_PATH}. If it moved, update REPO_PAGE_PATH in scripts/palette-api-ip-check.sh and the workflow's sparse checkout."
command -v dig >/dev/null || fail "dig is not installed." "The runner has no dig command. Add a workflow step that installs the dnsutils package."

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
if [[ "$DRY_RUN" != "1" ]]; then
  printf 'url = %s\n' "$(curlrc_quote "$SLACK_WEBHOOK_URL")" >"$WORKDIR/slack.curlrc"
fi

# A request makes up to three tries of 20 seconds each, and gives up after about 70 seconds. A run
# makes at most six Jira requests and one Slack post, and four DNS lookups of up to 15 seconds each,
# so even if everything times out, the run ends in about 9 minutes, inside the workflow's 10-minute
# step timeout.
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
    if [[ "$what" == "${RELATED_KEY} lookup" ]]; then
      hint="Jira returned HTTP 404 for the ${what}. Check that ${RELATED_KEY} exists and that the JIRA_EMAIL account can see it."
    else
      hint="Jira returned HTTP 404 for the ${what}. Jira might have moved or retired the REST API endpoint that scripts/palette-api-ip-check.sh calls."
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

# resolve <host> <out-file>
# Writes the host's IPv4 addresses to <out-file> as a JSON array and its DNS response code, such as
# NOERROR or NXDOMAIN, to DNS_STATUS. Fails if the resolver does not answer. A host that does not
# exist is a finding, not a failure, so it returns an empty array.
resolve() {
  local host=$1 out=$2 response
  if ! response=$(dig +tries=3 +time=5 +noall +comments +answer "$host" A); then
    fail "dig got no answer for ${host}." \
      "The DNS lookup of ${host} got no answer from the runner's resolver. Rerun the workflow later."
  fi
  DNS_STATUS=$(printf '%s\n' "$response" | awk -F'status: ' 'NF > 1 { split($2, part, ","); print part[1]; exit }')
  [[ -n "$DNS_STATUS" ]] || fail "dig returned no response code for ${host}."
  printf '%s\n' "$response" | awk '!/^;/ && $4 == "A" { print $5 }' |
    jq -R -s 'split("\n") | map(select(test("^[0-9]+(\\.[0-9]+){3}$"))) | unique' >"$out"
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

jira_request GET "/rest/api/3/issue/${RELATED_KEY}?fields=summary"
check_jira "${RELATED_KEY} lookup"
echo "Jira ${RELATED_KEY} lookup: HTTP 200."

####################################################################################################
# The page's API IP table: the rows of the first table after the SECTION_HEADING heading, up to the
# next heading. A row counts when its first cell is an IPv4 address.
####################################################################################################

awk -v heading="$SECTION_HEADING" '
  function clean(s) { gsub(/\*\*|`/, "", s); gsub(/^[[:space:]]+|[[:space:]]+$/, "", s); return s }
  /^#+ / { title = $0; sub(/^#+ /, "", title); in_section = (clean(title) == heading); next }
  in_section && /^\|/ {
    split($0, cell, "|")
    ip = clean(cell[2])
    if (ip ~ /^[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$/) print ip "\t" clean(cell[3])
  }
' "$PAGE_PATH" | jq -R -s 'split("\n") | map(select(length > 0) | split("\t") | {ip: .[0], region: .[1]})' \
  >"$WORKDIR/page.json"

if [[ "$(jq length "$WORKDIR/page.json")" == "0" ]]; then
  fail "Found no API IP table under the \"${SECTION_HEADING}\" heading in ${PAGE_PATH}." \
    "Found no API IP table under the \"${SECTION_HEADING}\" heading in ${PAGE_PATH}. If the page changed, update SECTION_HEADING or the parser in scripts/palette-api-ip-check.sh."
fi

KNOWN_REGIONS=$(printf '%s\n' "$REGIONS" | cut -d'|' -f1 | jq -R -s 'split("\n") | map(select(length > 0))')
UNKNOWN_REGIONS=$(jq -r --argjson known "$KNOWN_REGIONS" '[.[].region] | unique - $known | join(", ")' "$WORKDIR/page.json")
if [[ -n "$UNKNOWN_REGIONS" ]]; then
  fail "The API IP table in ${PAGE_PATH} has rows for regions that the script does not know: ${UNKNOWN_REGIONS}." \
    "The API IP table in ${PAGE_PATH} has rows for regions that the script does not know: ${UNKNOWN_REGIONS}. If a region was renamed or added, update REGIONS in scripts/palette-api-ip-check.sh."
fi
echo "Page: $(jq length "$WORKDIR/page.json") API IP addresses in ${PAGE_PATH}."

####################################################################################################
# DNS. Everything here is public.
####################################################################################################

: >"$WORKDIR/resolved.jsonl"
while IFS='|' read -r region host; do
  resolve "$host" "$WORKDIR/ips.json"
  jq -c --arg region "$region" --arg endpoint "$host" --arg status "$DNS_STATUS" \
    '{region: $region, endpoint: $endpoint, status: $status, ips: .}' "$WORKDIR/ips.json" >>"$WORKDIR/resolved.jsonl"
  echo "DNS ${host} (${region}): ${DNS_STATUS}, $(jq -r 'join(", ") | if . == "" then "no addresses" else . end' "$WORKDIR/ips.json")."
done <<<"$REGIONS"

resolve "$GLOBAL_ENDPOINT" "$WORKDIR/ips.json"
jq -c --arg endpoint "$GLOBAL_ENDPOINT" --arg status "$DNS_STATUS" '{endpoint: $endpoint, status: $status, ips: .}' \
  "$WORKDIR/ips.json" >"$WORKDIR/global.json"
echo "DNS ${GLOBAL_ENDPOINT}: ${DNS_STATUS}, $(jq -r 'join(", ") | if . == "" then "no addresses" else . end' "$WORKDIR/ips.json")."

####################################################################################################
# The comparison, the ticket, and the Slack message.
####################################################################################################

SUMMARY="$(LC_ALL=C date -u '+%B %Y') - Palette API IP Address Update"
if [[ "$TEST_TICKET" == "1" ]]; then
  SUMMARY="[Test] ${SUMMARY}"
fi

if [[ -n "${GITHUB_RUN_ID:-}" ]]; then
  RUN_URL="${GITHUB_SERVER_URL:-https://github.com}/${REPOSITORY}/actions/runs/${GITHUB_RUN_ID}"
else
  RUN_URL=""
fi

cat >"$WORKDIR/report.jq" <<'JQ'
def ipsort: sort_by(split(".") | map(tonumber));
def series:
  if length <= 1 then (.[0] // "")
  elif length == 2 then "\(.[0]) and \(.[1])"
  else "\(.[0:-1] | join(", ")), and \(.[-1])" end;
def count($n; $one; $many): if $n == 1 then "1 \($one)" else "\($n) \($many)" end;
def esc: gsub("&"; "&amp;") | gsub("<"; "&lt;") | gsub(">"; "&gt;");

# Atlassian Document Format building blocks. A text node must not be empty.
def text($t): {type: "text", text: $t};
def link($t; $url): {type: "text", text: $t, marks: [{type: "link", attrs: {href: $url}}]};
def code($t): {type: "text", text: $t, marks: [{type: "code"}]};
def para($nodes): {type: "paragraph", content: $nodes};
def heading($t): {type: "heading", attrs: {level: 3}, content: [text($t)]};
def bullets($items): {type: "bulletList", content: [$items[] | {type: "listItem", content: [para(.)]}]};

# Renders the description as plain text for a dry run.
def plain:
  if .type == "text" then
    ([(.marks // [])[] | select(.type == "link") | .attrs.href] | first) as $href
    | if $href then "\(.text) (\($href))" else .text end
  elif .type == "paragraph" then ((.content // []) | map(plain) | join("")) + "\n"
  elif .type == "heading" then "\n" + ((.content // []) | map(plain) | join("")) + "\n"
  elif .type == "bulletList" then (.content | map("  - " + ((.content // []) | map(plain) | join("") | rtrimstr("\n")) + "\n") | join(""))
  elif .type == "doc" then (.content | map(plain) | join(""))
  else "" end;

($global[0]) as $g
| ($page_rows[0]) as $page
| ($resolved
    | map(. as $r
      | ([$page[] | select(.region == $r.region) | .ip] | unique) as $listed
      | $r + {
          ips: ($r.ips | ipsort),
          listed: ($listed | ipsort),
          add: (($r.ips - $listed) | ipsort),
          remove: (($listed - $r.ips) | ipsort)
        })) as $regions
| ($regions | map(select((.ips | length) == 0 or (.add | length) > 0 or (.remove | length) > 0))) as $changed
| (($g.ips - [$regions[].ips[]]) | ipsort) as $uncovered
| (($g.ips | length) == 0) as $global_empty

# The changes for each region, as ticket bullets and one Slack line.
| ($changed | map(
    if (.ips | length) == 0 then
      {region, endpoint, items: ["The endpoint returned no addresses (DNS status \(.status)). Ask SRE whether it moved."],
       slack: "\(.region): \(.endpoint) returned no addresses"}
    else
      {region, endpoint,
       items: [(if (.add | length) > 0 then "Add \(.add | series)." else empty end),
               (if (.remove | length) > 0 then "Remove \(.remove | series)." else empty end)],
       slack: ("\(.region): " + ([(if (.add | length) > 0 then "add \(.add | length)" else empty end),
                                  (if (.remove | length) > 0 then "remove \(.remove | length)" else empty end)] | join(", ")))}
    end)) as $region_changes
| ([
    (if $global_empty then
      {ticket: "\($g.endpoint) returned no addresses (DNS status \($g.status)). Ask SRE whether it moved.",
       slack: "\($g.endpoint) returned no addresses"}
    else empty end),
    (if ($uncovered | length) > 0 then
      {ticket: "\($g.endpoint) returned \($uncovered | series), which no regional endpoint returned. Ask SRE whether it routes to another endpoint now. If it does, add that region to the page and to REGIONS in scripts/palette-api-ip-check.sh.",
       slack: "\($g.endpoint) returned \(count($uncovered | length; "address"; "addresses")) that no regional endpoint returned"}
    else empty end)
  ]) as $global_changes

| "for h in \($regions | map(.endpoint | split(".")[0]) | join(" ")); do echo \"$h: $(dig +short \"$h.spectrocloud.com\" A | grep -v '\\.$' | sort | xargs)\"; done" as $command

| {
    type: "doc",
    version: 1,
    content: [
      para([
        text("The monthly API IP check found that the API IP addresses on the "),
        link("Palette public IPs page"; $live_url),
        text(" no longer match DNS. "), code($g.endpoint),
        text(" routes each caller to a regional endpoint, and AWS changes the IP addresses of those endpoints' load balancers without notice. "),
        text("\($related_key) explains the check.")
      ]),
      heading("What to Do"),
      bullets([
        [text("Confirm the changes below with SRE before you update the page.")],
        [text("On the day you open the pull request, run "), code($command), text(" to resolve the regional endpoints again, because the addresses might change after this run.")],
        [text("Update the API IP table in "), code($repo_page_path), text(", and backport the change to the supported version branches.")],
        [text("When the pull request merges, comment with its link, and resolve this ticket.")]
      ]),
      heading("Changes"),
      ($region_changes[] | (para([text("\(.region) ("), code(.endpoint), text("):")]), bullets(.items | map([text(.)])))),
      ($global_changes[] | para([text(.ticket)])),
      heading("Addresses in DNS"),
      bullets(
        ($regions | map([text("\(.region) ("), code(.endpoint), text("): \(if (.ips | length) > 0 then .ips | join(", ") else "none" end)")]))
        + [[code($g.endpoint), text(", from the runner: \(if ($g.ips | length) > 0 then $g.ips | ipsort | join(", ") else "none" end)")]]
      ),
      heading("Addresses on the Page"),
      bullets($regions | map([text("\(.region): \(if (.listed | length) > 0 then .listed | join(", ") else "none" end)")])),
      para(if $run_url != "" then
        [text("The "), link("Palette API IP Check workflow"; $run_url), text(" opened this ticket.")]
      else
        [text("A local run of "), code("scripts/palette-api-ip-check.sh"), text(" opened this ticket.")]
      end)
    ]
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
    update: {issuelinks: [{add: {type: {name: "Relates"}, outwardIssue: {key: $related_key}}}]},
    change_count: (($region_changes + $global_changes) | length),
    plain: ($description | plain),
    slack_lines: (($region_changes + $global_changes) | map(.slack | esc))
  }
JQ

jq -n -f "$WORKDIR/report.jq" \
  --slurpfile resolved "$WORKDIR/resolved.jsonl" \
  --slurpfile global "$WORKDIR/global.json" \
  --slurpfile page_rows "$WORKDIR/page.json" \
  --arg live_url "$LIVE_URL" \
  --arg repo_page_path "$REPO_PAGE_PATH" \
  --arg related_key "$RELATED_KEY" \
  --arg project "$JIRA_PROJECT" \
  --arg summary "$SUMMARY" \
  --arg label "$JIRA_LABEL" \
  --arg priority "$JIRA_PRIORITY" \
  --argjson due_days "$DUE_DAYS" \
  --arg assignee "$ASSIGNEE_ACCOUNT_ID" \
  --arg run_url "$RUN_URL" \
  >"$WORKDIR/report.json"

CHANGE_COUNT=$(jq -r .change_count "$WORKDIR/report.json")

if [[ "$CHANGE_COUNT" == "0" ]]; then
  echo
  echo "✅  The API IP addresses on the page match DNS. No ticket needed."
  if [[ -n "${GITHUB_STEP_SUMMARY:-}" ]]; then
    echo "The API IP addresses on the page match DNS. No ticket needed." >>"$GITHUB_STEP_SUMMARY"
  fi
  exit 0
fi

jq '{fields, update}' "$WORKDIR/report.json" >"$WORKDIR/create.json"

# slack_payload <ticket-key> <reused: 0 or 1>
slack_payload() {
  jq --arg key "$1" --arg reused "$2" --arg domain "$JIRA_DOMAIN" --arg summary "$SUMMARY" \
    --arg assignee "$ASSIGNEE_ACCOUNT_ID" '
    def esc: gsub("&"; "&amp;") | gsub("<"; "&lt;") | gsub(">"; "&gt;");
    [
      "*\($summary | esc):* <\($domain)/browse/\($key)|\($key)>\(if $reused == "1" then " (already open)" else "" end)",
      "The API IP addresses on the Palette public IPs page no longer match DNS.",
      (.slack_lines[] | "• \(.)"),
      "Confirm the changes with SRE before you update the page."
      + (if $assignee == "" then " To take it, open the ticket and select *Assign to me*." else "" end)
    ]
    | {text: join("\n"), unfurl_links: false, unfurl_media: false}
  ' "$WORKDIR/report.json"
}

# Reuse an open ticket with the same summary, so that a rerun does not create a duplicate. Text
# search in JQL is fuzzy, so filter by label and date, and then match the summary exactly.
jq -n --arg jql "project = ${JIRA_PROJECT} AND labels = \"${JIRA_LABEL}\" AND created >= -40d AND statusCategory != Done" \
  '{jql: $jql, fields: ["summary"], maxResults: 100}' >"$WORKDIR/request.json"
jira_request POST /rest/api/3/search/jql "$WORKDIR/request.json"
check_jira "duplicate check"
EXISTING_KEY=$(jq -r --arg summary "$SUMMARY" '[(.issues // [])[] | select(.fields.summary == $summary) | .key] | first // ""' \
  "$WORKDIR/response.json")
echo "Jira duplicate check: HTTP 200, ${EXISTING_KEY:-no open ticket with this summary}."

if [[ "$DRY_RUN" == "1" ]]; then
  echo
  echo "DRY_RUN=1, so nothing was created or posted. Changes: ${CHANGE_COUNT}."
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
  echo "Posted ${TICKET_KEY} (${SUMMARY}) to Slack. Changes: ${CHANGE_COUNT}." >>"$GITHUB_STEP_SUMMARY"
fi
