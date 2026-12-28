#!/usr/bin/env bash

####################################################################################################
# Checks that the Algolia DocSearch key embedded in the docs site bundle is search-only (DOC-3683).
#
# The DocSearch key is shipped in the public JavaScript bundle, so anyone can read it. A key that
# also carries the `listIndexes`, `settings`, or `editSettings` ACL lets an anonymous visitor list
# the app's indexes, read the index settings, or change settings such as the highlight tags and
# ranking. This script probes the Algolia API with the key, read-only, and fails if the key can do
# more than search.
#
# Usage:
#   scripts/check-algolia-key.sh [--live] [BUILD_DIR]
#
#   BUILD_DIR  Optional build output directory, for example build. When given, the script first
#              confirms the bundle in that directory embeds the configured app ID, search key, and
#              index name, then probes that key. The Release to Production workflow passes build/
#              so a bad key stops the job before the site is uploaded.
#   --live     Reads the app ID, key, and index name from the published bundle at
#              https://docs.spectrocloud.com and probes that key. Needs no secrets or arguments, so
#              the scheduled Algolia Search Key Check workflow can run it.
#
# Required environment variables without --live:
#   ALGOLIA_APP_ID, ALGOLIA_SEARCH_KEY, ALGOLIA_INDEX_NAME
#
# Checks, all against https://<ALGOLIA_APP_ID>.algolia.net:
#   1. A search query on the index returns HTTP 200. A key that is missing the `search` ACL, or a
#      key whose validity window has lapsed, fails here.
#   2. The key cannot list the app's indexes (GET /1/indexes must be denied). Catches
#      `listIndexes`.
#   3. The key cannot read the index settings (GET /1/indexes/<index>/settings must be denied).
#      Catches `settings`.
#   4. The key cannot read its own ACL (GET /1/keys/<key> must be denied). Catches `settings` and
#      `listIndexes` on keys that also carry one of them.
#
# Write ACLs (addObject, deleteObject, editSettings) are not probed, because probing them would
# write to the index. The key is created with the `search` ACL only, so check its ACL in the
# Algolia dashboard whenever it has to be recreated.
#
# Exit code: 0 when every check passes, 1 otherwise.
####################################################################################################

set -euo pipefail

LIVE_URL="https://docs.spectrocloud.com"
LIVE_MODE=0
BUILD_DIR=""
TMP_HTML=""
TMP_JS=""
TMP_BODY=""
trap 'rm -f "$TMP_HTML" "$TMP_JS" "$TMP_BODY"' EXIT

for arg in "$@"; do
  case "$arg" in
    --live) LIVE_MODE=1 ;;
    -h | --help)
      awk 'NR > 2 && /^#/ { sub(/^# ?/, ""); print; next } NR > 2 { exit }' "$0"
      exit 0
      ;;
    *)
      if [[ -n "$BUILD_DIR" ]]; then
        echo "Unexpected argument: $arg" >&2
        exit 2
      fi
      BUILD_DIR="$arg"
      ;;
  esac
done

FAILURES=0

pass() { printf 'PASS  %s\n' "$1"; }
fail() {
  printf 'FAIL  %s\n' "$1"
  FAILURES=$((FAILURES + 1))
}

# Pulls appId, apiKey, and indexName out of the DocSearch config in a minified bundle.
# Docusaurus serializes the algolia config as algolia:{appId:"...",apiKey:"...",indexName:"..."}.
extract_config() {
  local js_file=$1
  local config
  config=$(grep -oE 'algolia:\{appId:"[^"]*",apiKey:"[^"]*",indexName:"[^"]*"' "$js_file" | head -n 1) || true
  if [[ -z "$config" ]]; then
    return 1
  fi
  APP_ID=$(printf '%s' "$config" | sed -E 's/.*appId:"([^"]*)".*/\1/')
  SEARCH_KEY=$(printf '%s' "$config" | sed -E 's/.*apiKey:"([^"]*)".*/\1/')
  INDEX_NAME=$(printf '%s' "$config" | sed -E 's/.*indexName:"([^"]*)".*/\1/')
}

if [[ "$LIVE_MODE" -eq 1 ]]; then
  if [[ -n "$BUILD_DIR" ]]; then
    echo "BUILD_DIR cannot be combined with --live." >&2
    exit 2
  fi

  echo "Reading the DocSearch config from the published bundle at ${LIVE_URL}"
  TMP_HTML=$(mktemp)
  TMP_JS=$(mktemp)

  if ! curl -sSL --fail --max-time 30 --retry 3 --retry-delay 2 "${LIVE_URL}/" -o "$TMP_HTML"; then
    echo "FAIL  Could not fetch ${LIVE_URL}/" >&2
    exit 1
  fi

  BUNDLE_PATH=$(grep -oE 'assets/js/main\.[A-Za-z0-9]+\.js' "$TMP_HTML" | head -n 1) || true
  if [[ -z "$BUNDLE_PATH" ]]; then
    echo "FAIL  Could not find the main JavaScript bundle in ${LIVE_URL}/" >&2
    exit 1
  fi

  if ! curl -sSL --fail --max-time 60 --retry 3 --retry-delay 2 "${LIVE_URL}/${BUNDLE_PATH}" -o "$TMP_JS"; then
    echo "FAIL  Could not fetch ${LIVE_URL}/${BUNDLE_PATH}" >&2
    exit 1
  fi

  if extract_config "$TMP_JS"; then
    pass "published bundle ${BUNDLE_PATH} embeds a DocSearch config"
  else
    echo "FAIL  Could not find the DocSearch config in ${BUNDLE_PATH}" >&2
    exit 1
  fi
else
  : "${ALGOLIA_APP_ID:?ALGOLIA_APP_ID is not set}"
  : "${ALGOLIA_SEARCH_KEY:?ALGOLIA_SEARCH_KEY is not set}"
  : "${ALGOLIA_INDEX_NAME:?ALGOLIA_INDEX_NAME is not set}"
  APP_ID="$ALGOLIA_APP_ID"
  SEARCH_KEY="$ALGOLIA_SEARCH_KEY"
  INDEX_NAME="$ALGOLIA_INDEX_NAME"

  if [[ -n "$BUILD_DIR" ]]; then
    BUNDLE=$(ls "${BUILD_DIR}"/assets/js/main.*.js 2> /dev/null | head -n 1) || true
    if [[ -z "$BUNDLE" ]]; then
      fail "No assets/js/main.*.js found in ${BUILD_DIR}/"
    else
      for field in appId apiKey indexName; do
        case "$field" in
          appId) expected="appId:\"${APP_ID}\"" ;;
          apiKey) expected="apiKey:\"${SEARCH_KEY}\"" ;;
          indexName) expected="indexName:\"${INDEX_NAME}\"" ;;
        esac
        if grep -qF "$expected" "$BUNDLE"; then
          pass "bundle embeds ${field} matching the configured value"
        else
          fail "bundle does not embed ${field} matching the configured value"
        fi
      done
    fi
  fi
fi

echo "Probing the Algolia API for app ${APP_ID}, index ${INDEX_NAME}"

BASE_URL="https://${APP_ID}.algolia.net"
TMP_BODY=$(mktemp)

# request METHOD PATH [JSON_BODY] -> sets HTTP_CODE and BODY (truncated) for the last request.
request() {
  local method=$1
  local path=$2
  local data=${3:-}
  local args=(-sS --max-time 30 --retry 3 --retry-delay 2 -o "$TMP_BODY" -w '%{http_code}'
    -X "$method"
    -H "X-Algolia-Application-Id: ${APP_ID}"
    -H "X-Algolia-API-Key: ${SEARCH_KEY}")
  if [[ -n "$data" ]]; then
    args+=(-H "Content-Type: application/json" --data "$data")
  fi
  HTTP_CODE=$(curl "${args[@]}" "${BASE_URL}${path}") || HTTP_CODE="000"
  BODY=$(head -c 300 "$TMP_BODY" 2> /dev/null || true)
}

# A read the key must not be allowed to do: a search-only key gets 401 or 403.
expect_denied() {
  local label=$1 path=$2
  request GET "$path"
  case "$HTTP_CODE" in
    401 | 403) pass "${label} (HTTP ${HTTP_CODE})" ;;
    *) fail "${label}: expected 401 or 403, got HTTP ${HTTP_CODE}: ${BODY}" ;;
  esac
}

# 1. The key can search the index.
request POST "/1/indexes/${INDEX_NAME}/query" '{"query":"","hitsPerPage":0}'
if [[ "$HTTP_CODE" == "200" ]]; then
  pass "search on ${INDEX_NAME} succeeds (HTTP 200)"
else
  fail "search on ${INDEX_NAME} failed (HTTP ${HTTP_CODE}): ${BODY}"
fi

# 2. The key cannot list the app's indexes.
expect_denied "key cannot list indexes (GET /1/indexes)" "/1/indexes"

# 3. The key cannot read the index settings.
expect_denied "key cannot read index settings (GET /1/indexes/${INDEX_NAME}/settings)" \
  "/1/indexes/${INDEX_NAME}/settings"

# 4. The key cannot read its own ACL. Algolia may answer 404 instead of 403 for a key that is not
# allowed to introspect itself.
request GET "/1/keys/${SEARCH_KEY}"
case "$HTTP_CODE" in
  401 | 403 | 404) pass "key cannot read its own ACL (GET /1/keys/<key>: HTTP ${HTTP_CODE})" ;;
  *) fail "key can read its own ACL (GET /1/keys/<key>: HTTP ${HTTP_CODE}): ${BODY}" ;;
esac

if [[ "$FAILURES" -gt 0 ]]; then
  echo "FAILED: ${FAILURES} check(s) failed. The embedded Algolia key is not search-only."
  exit 1
fi

echo "OK: the embedded Algolia key is search-only."
