# External Contributions

This directory holds documentation that Spectro Cloud contributes to other projects' documentation sites. Docusaurus
does not build this directory, so nothing here appears on [docs.spectrocloud.com](https://docs.spectrocloud.com).

## Layout

Each file sits at the same path that it has in the upstream repository, under `docs/external/<org>/<repo>/`, so you can
copy it into the upstream pull request without changes. The `<org>` folder is the GitHub organization name in lowercase,
and the `<repo>` folder is the repository name.

| **File in this directory**                                               | **Upstream repository**                                                 | **Upstream path**                               |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------- | ----------------------------------------------- |
| `nvidia/cloud-native-docs/partner-validated/spectro-cloud-paletteai.rst` | [NVIDIA/cloud-native-docs](https://github.com/NVIDIA/cloud-native-docs) | `partner-validated/spectro-cloud-paletteai.rst` |

## Workflow

1. Draft the file in this directory, and then open a pull request to this repository for review.

2. Copy the reviewed file into a pull request to the upstream repository. Follow that project's contribution rules, not
   the Spectro Cloud style guide. For NVIDIA, refer to the
   [NVIDIA contribution guide](https://github.com/NVIDIA/cloud-native-docs/blob/main/CONTRIBUTING.md), which requires a
   Developer Certificate of Origin sign-off on every commit. Partners cannot request reviewers on NVIDIA's repository,
   so mention a maintainer, such as `@mikemckiernan`, in the pull request description.

3. If the upstream file changes, during the upstream review or afterward, copy the changes back to this directory so
   that the two copies stay identical. Start every later change from the copy in this directory.

## Checks

CI does not check the reStructuredText files in this directory. Vale lints only Markdown, and Prettier has no
reStructuredText parser. Review reStructuredText files by hand against the upstream project's contribution guide. If the
upstream repository has a `.pre-commit-config.yaml` file, run its hooks on your file before you open the upstream pull
request.

## Quarterly Review

The [NVIDIA Partner Page Check](../../.github/workflows/nvidia-partner-page-check.yaml) GitHub Actions workflow checks
Spectro Cloud's page in NVIDIA's partner-validated documentation for upstream changes once a quarter. Each run does the
following:

- Compares the validated GPU Operator version with NVIDIA's GPU Operator releases.

- Compares NVIDIA's copy of the page with the copy in this directory.

- Lists upstream changes to the page, `PARTNER-VALIDATED-TEMPLATE.rst`, and `partner-validated/index.rst`.

- Checks that the published page loads.

- Opens a DOC ticket with the findings and posts it to #private-team-docs.

If you move or rename the copy in this directory, update `REPO_PAGE_PATH` in `scripts/nvidia-partner-page-check.sh` and
the path in the workflow's sparse checkout.
