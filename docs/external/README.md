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
   Developer Certificate of Origin sign-off on every commit.

3. If the upstream file changes, during the upstream review or afterward, copy the changes back to this directory so
   that the two copies stay identical. Start every later change from the copy in this directory.

## Checks

CI does not check the reStructuredText files in this directory. Vale lints only Markdown, and Prettier has no
reStructuredText parser. Review reStructuredText files by hand against the upstream project's contribution guide. If the
upstream repository has a `.pre-commit-config.yaml` file, run its hooks on your file before you open the upstream pull
request.
