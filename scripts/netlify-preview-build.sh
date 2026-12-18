#!/bin/bash
#
# Build command for Netlify deploy previews (DOC 3427) and the version-* branch deploys (DOC 3452). Wired up in
# netlify.toml.
#
# Deploy previews skip the pack pages (DISABLE_PACKS_INTEGRATIONS=true) to stay under the build machine's memory
# limit. A preview builds the pack pages when either of these is true:
#   - The PR has the "pack-pr" label. Netlify does not rebuild when a label changes, so retry the deploy after adding it.
#   - The PR changes a pack README page (docs/docs-content/integrations/*.mdx), a partial in _partials/packs/, or a
#     pack-pipeline file (listed in pack_paths).
# If a check fails, it counts as no, and the log says why.
#
# Every build that uses this script runs Docusaurus in two processes, bundling and then static site generation, to stay
# under the memory limit (DOC 3452, DOC 3630). Refer to step 4. Builds with the pack pages also turn off the Rspack
# persistent cache.
#
# Branch deploys, the twice-daily builds of the version-* branches (refer to scripts/netlify.sh), always build the pack
# pages, so they skip the checks in steps 1 and 2. Production (Release to Production) does not use this script.
#
# The Rspack persistent cache (node_modules/.cache/rspack, which Netlify restores between builds) is used only by builds
# without the pack pages, which clear it when it was saved with the pack pages on. Refer to step 3.
#
# GITHUB_READ_TOKEN, when set, authenticates the label lookup (5,000 instead of 60 GitHub API requests an hour).
#
# Testing: PACK_PREVIEW_DRY_RUN=1 prints the decisions without building, clearing the cache, or recording the pack
# mode. PACK_PREVIEW_LABEL, PACK_PREVIEW_BASE, and PACK_PREVIEW_HEAD override the label name and the commits that the
# pack-file check compares. PACK_PREVIEW_CACHE_DIR overrides the Rspack cache directory.

set -uo pipefail

log() { echo "[pack-preview] $*"; }

repo="spectrocloud/librarium"
label="${PACK_PREVIEW_LABEL:-pack-pr}"
head_ref="${PACK_PREVIEW_HEAD:-HEAD}"
pack_paths='^(static/packs-data/|_partials/packs/|plugins/packs-integrations\.js|plugins/packs-logo-fallback/|src/constants/packs\.ts|src/services/api/|utils/pack-cves/|src/components/(Packs[A-Za-z]*|PackCVEVersion|RedirectPackPage|Technologies|Integrations/Packs)/|docs/docs-content/integrations/[^/]+\.mdx$)'
build_packs=false
base_branch="master"

# 1. The pack-pr label, and the PR's base branch for step 2. REVIEW_ID is the PR number that Netlify sets for previews.
# CONTEXT is the deploy context, and BRANCH is the branch being built. Branch deploys skip this step and step 2.
if [[ "${CONTEXT:-}" == "branch-deploy" ]]; then
  build_packs=true
  log "This is a branch deploy of ${BRANCH:-an unknown branch}, which always builds the pack pages."
elif [[ -n "${REVIEW_ID:-}" ]]; then
  if [[ -n "${GITHUB_READ_TOKEN:-}" ]]; then
    pr_json=$(curl -fsS --max-time 15 -H "Accept: application/vnd.github+json" \
      -H "Authorization: Bearer ${GITHUB_READ_TOKEN}" "https://api.github.com/repos/${repo}/pulls/${REVIEW_ID}")
    rc=$?
  else
    pr_json=$(curl -fsS --max-time 15 -H "Accept: application/vnd.github+json" \
      "https://api.github.com/repos/${repo}/pulls/${REVIEW_ID}")
    rc=$?
  fi
  if [[ $rc -eq 0 && -n "$pr_json" ]]; then
    parsed=$(printf '%s' "$pr_json" | node -e '
      let d = "";
      process.stdin.on("data", (c) => (d += c)).on("end", () => {
        const pr = JSON.parse(d);
        const names = (pr.labels || []).map((l) => l.name);
        console.log((names.includes(process.argv[1]) ? "yes" : "no") + " " + ((pr.base && pr.base.ref) || "master"));
      });' "$label" 2>/dev/null)
    if [[ -n "$parsed" ]]; then
      read -r has_label base_branch <<<"$parsed"
      if [[ "$has_label" == "yes" ]]; then
        build_packs=true
        log "PR #${REVIEW_ID} has the ${label} label."
      else
        log "PR #${REVIEW_ID} does not have the ${label} label. Base branch: ${base_branch}."
      fi
    else
      log "Could not read the labels of PR #${REVIEW_ID} from the GitHub API response; checking pack files only."
    fi
  else
    log "Could not read PR #${REVIEW_ID} from the GitHub API (rate limit, network, or no such PR); checking pack files only."
  fi
else
  log "REVIEW_ID is not set, so this is not a PR preview; checking pack files only."
fi

# 2. Pack files changed in the PR, compared with where it branched from its base branch.
if [[ "$build_packs" == false ]]; then
  base="${PACK_PREVIEW_BASE:-}"
  if [[ -z "$base" ]] && git fetch --quiet --no-tags origin "$base_branch" 2>/dev/null; then
    base=$(git merge-base "$head_ref" FETCH_HEAD 2>/dev/null) || base=""
  fi
  if [[ -z "$base" ]]; then
    log "Could not find where the PR branched from ${base_branch}; skipping the pack-file check."
  elif changed=$(git diff --name-only --no-renames "$base" "$head_ref" 2>/dev/null); then
    matches=$(printf '%s\n' "$changed" | grep -E "$pack_paths")
    if [[ -n "$matches" ]]; then
      build_packs=true
      log "This PR changes pack files:"
      printf '%s\n' "$matches" | sed 's/^/[pack-preview]   /'
    else
      log "This PR does not change pack files."
    fi
  else
    log "Could not list the PR's changed files; skipping the pack-file check."
  fi
fi

if [[ "$build_packs" == true ]]; then
  export DISABLE_PACKS_INTEGRATIONS=false
  log "Building the pack pages."
  # The pack pages take the build to the build machine's memory limit, 10.72 GiB (DOC 3452). Two changes keep it
  # under: the Rspack persistent cache is off (DOCUSAURUS_NO_PERSISTENT_CACHE, an undocumented Docusaurus variable read
  # by Docusaurus itself; re-verify it on each Docusaurus upgrade), which saves about 1.7 GiB while Rspack bundles, and
  # the build runs in two processes (step 4). DOCUSAURUS_PERF_LOGGER, also undocumented, prints how long each build
  # phase takes, so the log shows which phase a memory kill (exit code 137) happened in.
  export DOCUSAURUS_NO_PERSISTENT_CACHE=true
  export DOCUSAURUS_PERF_LOGGER=true
  log "The Rspack persistent cache is off, and build phase timings are on."
else
  export DISABLE_PACKS_INTEGRATIONS=true
  log "Skipping the pack pages. Add the ${label} label and retry the deploy to build them."
fi

# 3. The Rspack persistent cache. Its key covers the Docusaurus version, the theme aliases, and the contents of
# docusaurus.config.js, but not DISABLE_PACKS_INTEGRATIONS. A cache saved with the pack pages on and reused with them
# off makes Rspack panic ("should mgm exist", exit code 134). Netlify saves the cache only after a successful build, so
# a PR keeps failing until the cache is cleared. Builds with the pack pages turn the cache off (step 2), so they never
# read or write it. The other builds record packs-off next to the cache and clear the cache when the mode differs.
cache_dir="${PACK_PREVIEW_CACHE_DIR:-node_modules/.cache/rspack}"
mode_file="$(dirname "$cache_dir")/pack-preview-mode"
dry_run=false
[[ "${PACK_PREVIEW_DRY_RUN:-}" == "1" ]] && dry_run=true

if [[ "$build_packs" == true ]]; then
  log "The Rspack persistent cache is off for this build, so there is no cache to reuse or clear."
else
  cached_mode=$(cat "$mode_file" 2>/dev/null) || true
  cached_mode="${cached_mode:-unknown}"
  if [[ ! -d "$cache_dir" ]]; then
    log "No Rspack persistent cache to reuse."
  elif [[ "$cached_mode" == "packs-off" ]]; then
    log "Reusing the Rspack persistent cache (packs-off)."
  elif [[ "$dry_run" == true ]]; then
    log "Dry run: would clear the Rspack persistent cache (cached build: ${cached_mode})."
  elif rm -rf "$cache_dir"; then
    log "Cleared the Rspack persistent cache (cached build: ${cached_mode})."
  else
    log "Could not clear ${cache_dir}. If the build fails with \"should mgm exist\", retry the deploy without cache."
  fi
fi

if [[ "$dry_run" == true ]]; then
  log "Dry run: DISABLE_PACKS_INTEGRATIONS=${DISABLE_PACKS_INTEGRATIONS}. Not building."
  exit 0
fi

# Record packs-off only when the cache is gone or already packs-off. If the clear above failed, leave the mode file
# alone so the next build tries to clear the cache again instead of reusing it.
if [[ "$build_packs" != true ]]; then
  if [[ ! -d "$cache_dir" || "$cached_mode" == "packs-off" ]]; then
    mkdir -p "$(dirname "$mode_file")" && echo "packs-off" >"$mode_file"
  fi
fi

# 4. Every build runs Docusaurus twice. Rspack keeps the memory it used to bundle the site (about 8 GiB) until its
# process exits, and static site generation needs more on top. A preview without the pack pages still went over the
# memory limit (DOC 3630), so the split is not conditional. The first process loads the site and bundles it, then exits
# (DOCUSAURUS_EXIT_AFTER_BUNDLING). The second process loads the site again, which reuses the pack data that the first
# one saved in .docusaurus/packs-integrations/, skips bundling, and generates the static pages from the bundle in build/
# (DOCUSAURUS_SKIP_BUNDLING). It sets the same NODE_OPTIONS and GENERATE_SOURCEMAP as the build script in package.json.
# Both variables are in Docusaurus 3.10.2 (lib/commands/build/buildLocale.js).
log "Step 1 of 2: loading the site and bundling it, then exiting (DOCUSAURUS_EXIT_AFTER_BUNDLING)."
DOCUSAURUS_EXIT_AFTER_BUNDLING=true npm run build
rc=$?
if [[ $rc -ne 0 ]]; then
  log "Step 1 failed with exit code ${rc}."
  exit "$rc"
fi
log "Step 2 of 2: loading the site again and generating the static pages from the bundle (DOCUSAURUS_SKIP_BUNDLING)."
exec env DOCUSAURUS_SKIP_BUNDLING=true NODE_OPTIONS="--max-old-space-size=6144" GENERATE_SOURCEMAP=false \
  npm run docusaurus -- build
