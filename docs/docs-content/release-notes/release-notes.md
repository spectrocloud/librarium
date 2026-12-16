---
sidebar_label: "Release Notes"
title: "Release Notes"
description: "Spectro Cloud release notes for Palette and its sub-components."
hide_table_of_contents: false
sidebar_position: 0
sidebar_custom_props:
  icon: "audits"
tags: ["release-notes"]
---

<ReleaseNotesVersions />

## January 17, 2027 - Release 4.11.0 {#release-notes-4.11.0}

### Security Notices

- Review the [Security Bulletins](../security-bulletins/reports/reports.mdx) page for the latest security advisories.

### Palette Enterprise {#palette-enterprise-4.11.0}

#### Breaking Changes {#breaking-changes-4.11.0}

<!-- https://spectrocloud.atlassian.net/browse/PEM-9575 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13133 -->

- [Cluster templates](../cluster-templates/cluster-templates.md) no longer support custom clouds, such as Nutanix. You
  cannot create a cluster template for a custom cloud. For existing cluster templates that use a custom cloud, you
  cannot deploy clusters from them or change their cluster profiles. These requests fail with the
  `ClusterTemplateCustomCloudUnsupported` error code. Attaching a cluster that uses a custom cloud to a cluster template
  fails with the `ClusterNotEligibleForAttach` error code.

  Clusters that use a custom cloud and are already attached to a cluster template keep running, but they no longer
  receive template updates. If any cluster attached to a cluster template uses a custom cloud, **Upgrade now** fails and
  does not update any of the template's clusters. To manage one of these clusters through its cluster profiles instead
  of the template, detach it from the template. Refer to
  [Modify Cluster Templates](../cluster-templates/modify-cluster-templates.md#limitations) for more information.

#### Upgrade Notes {#upgrade-notes-4.11.0}

#### Features

#### Improvements

#### Bug Fixes

#### Deprecations and Removals

<!-- https://spectrocloud.atlassian.net/browse/PEM-12360 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13138 -->

- Palette removes the deprecated `POST /v1/users/kubectl/session`, `GET /v1/users/kubectl/session/{sessionUid}`, and
  `DELETE /v1/users/kubectl/session/{sessionUid}` [API endpoints](/api/introduction). They supported web-based
  `kubectl`, which Palette no longer provides, and have no replacement. Remove any calls to them from your automation,
  scripts, and integrations.

### Edge

<!-- release-notes-edge-callout-4.11.0-start -->

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.11.0 Palette release is 4.11.0.

:::

<!-- release-notes-edge-callout-4.11.0-end -->

#### Breaking Changes {#breaking-changes-edge-4.11.0}

#### Upgrade Notes {#upgrade-notes-edge-4.11.0}

#### Features

#### Improvements

#### Bug Fixes

#### Deprecations and Removals

### VerteX

#### Breaking Changes {#breaking-changes-vertex-4.11.0}

#### Upgrade Notes {#upgrade-notes-vertex-4.11.0}

#### Features

- Includes all Palette features, improvements, breaking changes, and deprecations in this release. Refer to the
  [Palette section](#palette-enterprise-4.11.0) for more details.

#### Improvements

#### Bug Fixes

### Virtual Machine Orchestrator (VMO)

This section covers the [VMO pack](../vm-management/vmo-pack/vmo-pack.md).
[PaletteAI VM Launchpad](../vm-management/vm-launchpad/vm-launchpad.md) follows its own release schedule, independent of
Palette, so its release notes appear as separate entries on this page.

#### Breaking Changes {#breaking-changes-vmo-4.11.0}

#### Features

#### Improvements

#### Bug Fixes

#### Deprecations and Removals

### Automation

<!-- release-notes-automation-callout-4.11.0-start -->

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.11.0 Palette release is
4.11.0. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

<!-- release-notes-automation-callout-4.11.0-end -->

#### Breaking Changes {#breaking-changes-automation-4.11.0}

#### Features

<!-- release-notes-automation-features-4.11.0-start -->

- Terraform version 4.11.0 of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) is
  now available. For more details, refer to the Terraform provider
  [release page](https://github.com/spectrocloud/terraform-provider-spectrocloud/releases).
- Crossplane version 4.11.0 of the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) is
  now available.

<!-- release-notes-automation-features-4.11.0-end -->

#### Improvements

#### Bug Fixes

#### Deprecations and Removals

### Docs and Education

<!-- {{ WEEKLY_COMPONENT_RELEASE_UPDATES }} -->
