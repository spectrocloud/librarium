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

<!-- https://spectrocloud.atlassian.net/browse/PEM-13098 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3653 -->

- Palette [API](/api/introduction) requests that set a virtual local area network (VLAN) ID on the network interface
  card (NIC) of an Edge host now fail with the HTTP 400 status code and the `EdgeNativeNicVlanFieldsMissing` error code
  if the NIC does not also have a NIC name, an IP address, and a subnet mask. Previously, Palette accepted these
  requests, but the Edge host did not create the
  [VLAN sub-interface](../clusters/edge/site-deployment/cluster-deployment.md#vlan-sub-interfaces). Update any
  automation that sets the `vlanId` field so that it also sets the `nicName`, `ip`, and `subnet` fields. If you
  configure VLANs only in the Palette UI, no action is required.

<!-- https://spectrocloud.atlassian.net/browse/PEM-13099 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3653 -->

- Node pool updates that change the NIC settings of an Edge host that is already in the pool now fail with the HTTP 400
  status code and the `EdgeNativeMachinePoolEdgeHostNicUpdateForbidden` error code. Previously, Palette reported success
  but kept the existing settings, because it applies the NIC settings of an Edge host only when you add the host to a
  node pool. Affected settings include the NIC name, IP address, default gateway, subnet mask, DNS server, VLAN ID, and
  secondary IP addresses. Updates that resend the current NIC settings unchanged still succeed. To change the NIC
  settings of an Edge host in a worker pool,
  [delete the node pool](../clusters/cluster-management/node-pool.md#delete-a-node-pool) and create it again with the
  new settings. In a control plane pool with more than one Edge host, remove the Edge host from the pool, and then add
  it back with the new settings. In a single-node cluster, Palette does not support changing the NIC settings of the
  Edge host, so re-create the cluster with the new settings.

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
