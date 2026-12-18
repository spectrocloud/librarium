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

<!-- https://spectrocloud.atlassian.net/browse/PEM-12190 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13136 -->

- To improve security, Palette now validates webhook URLs when you create or update a webhook. Palette rejects URLs that
  include user credentials, URLs whose hostname does not resolve, and URLs that point to loopback, link-local (including
  cloud metadata), multicast, unspecified, private, carrier-grade NAT (CGNAT), or reserved addresses. Rejected requests
  fail with an HTTP 400 response and the `InvalidParam` error code. Self-hosted Palette and Palette VerteX accept
  private and CGNAT addresses. Palette does not validate existing webhooks until you update them. Before you create or
  update a webhook, check that its URL meets the
  [URL requirements](../clusters/cluster-management/health-alerts.md#url-requirements).

<!-- https://spectrocloud.atlassian.net/browse/PEM-12190 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13136 -->

- To improve security, the `PUT /v1/projects/{uid}/preferences/clusterSettings/nodesAutoRemediationSetting`,
  `GET /v1/projects/{uid}/preferences/clusterSettings`, and `POST` and `PUT /v1/projects/{uid}/macros` Palette
  [API endpoints](/api/introduction) now check the caller's permissions on the project in the request path. Requests
  from callers without the required permission on that project fail with an HTTP 403 response, or with an HTTP 404
  response when the project is not visible to the caller. For the cluster settings endpoints, requests with a
  `ProjectUid` header that differs from the project UID in the path also fail with an HTTP 403 response. Updating
  existing project macros requires the `macro.update` permission.

#### Upgrade Notes {#upgrade-notes-4.11.0}

#### Features

#### Improvements

#### Bug Fixes

#### Deprecations and Removals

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
