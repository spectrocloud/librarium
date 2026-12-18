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

<!-- https://spectrocloud.atlassian.net/browse/PEM-12146 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13137 -->

- To improve security, Palette rejects team names that start with `system:`. Creating or renaming a team with such a
  name fails with the `InvalidName` error code, and SSO team synchronization no longer creates these teams. Existing
  teams whose names start with `system:` are not renamed or removed.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12820 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13137 -->

- To improve security, the Palette API accepts API keys only in the `apiKey` request header. Requests that pass the API
  key in the `ApiKey` query parameter fail with a `401` status code and the `MissingAuthHeader` error code. Update any
  scripts and integrations that pass the API key in the URL to send it in the `apiKey` header instead. Refer to
  [API Key](/api/introduction#api-key) for an example request.

<!-- https://spectrocloud.atlassian.net/browse/PEM-13032 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13137 -->

- To improve security, the `GET /v1/cloudaccounts/cloudTypes/{cloudType}` [API endpoint](/api/introduction) now masks
  every credential value of custom cloud accounts as `********`, as the other cloud account endpoints do. Earlier
  versions of Palette returned these credentials unmasked, and the upgrade does not rotate them. After the upgrade,
  rotate the credentials of your existing custom cloud accounts, and then update each account in Palette with the new
  credentials. Also update any automation that reads custom cloud account credentials from this endpoint.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12525 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13139 -->

- Self-hosted Palette and Palette VerteX no longer provide the `GET /v1/system/config/domain` and
  `PATCH /v1/system/config/domain` system [API endpoints](/api/introduction), so calls to these endpoints fail after you
  upgrade. Before you upgrade, update any automation, script, or integration that calls the removed endpoints. Use
  `GET /v1/system/config/domain/certificates` to view the system address and certificates, and
  `PUT /v1/system/config/domain/certificates` to update them.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12003 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13135 -->

- Palette [API](/api/introduction#response-codes) requests that fail a permission or validation check now return an HTTP
  `4xx` response instead of an HTTP `500` response. Error codes and response bodies are unchanged.

  | Request                                                                                                           | Status code |
  | ----------------------------------------------------------------------------------------------------------------- | ----------- |
  | Fails a permission check with the `UnAuthorizedAdminAccess` error code                                            | `401`       |
  | Fails any other permission check                                                                                  | `403`       |
  | Fails validation with an `InvalidName`, `InvalidParam`, or `ShouldBeInBetween` error code                         | `400`       |
  | `POST /v1/apiKeys` or `PUT /v1/roles/{uid}` request without a `spec`, returning the `ShouldNotBeEmpty` error code | `400`       |

  Update any automation, retry logic, tests, alerting rules, and direct Palette Go SDK integrations that expect an HTTP
  `500` response for these requests.

#### Upgrade Notes {#upgrade-notes-4.11.0}

#### Features

#### Improvements

#### Bug Fixes

#### Deprecations and Removals

<!-- https://spectrocloud.atlassian.net/browse/PEM-12525 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13139 -->

- Self-hosted Palette and Palette VerteX no longer provide the `GET /v1/system/config/domain` and
  `PATCH /v1/system/config/domain` system [API endpoints](/api/introduction). Instead, use
  `GET /v1/system/config/domain/certificates` to view the system address and certificates, and
  `PUT /v1/system/config/domain/certificates` to update them. Update any automation, script, or integration that calls
  the removed endpoints before you upgrade, because those calls fail after the upgrade.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12360 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13138 -->

- Palette removes the deprecated `POST /v1/users/kubectl/session`, `GET /v1/users/kubectl/session/{sessionUid}`, and
  `DELETE /v1/users/kubectl/session/{sessionUid}` [API endpoints](/api/introduction). They supported web-based
  `kubectl`, which Palette no longer provides, and have no replacement. Remove any calls to them from your automation,
  scripts, and integrations.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12707 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3564 -->

- The `GET /v1/auth/refresh/{token}` Palette [API endpoint](/api/introduction) is now deprecated. Use the new
  `POST /v1/auth/refresh` endpoint instead, which takes the authorization token in the request body so that the token
  does not appear in the request URL. Update any scripts and integrations that refresh authorization tokens through the
  deprecated endpoint. Refer to
  [Refresh Authorization Token](../user-management/authentication/authorization-token.md#refresh-authorization-token)
  for an example request, and to the [Deprecations](./announcements.md#deprecations) table for the removal timeline.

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
