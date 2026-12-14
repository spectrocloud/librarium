---
sidebar_label: "Upgrade"
title: "VerteX Upgrade"
description: "Upgrade notes for specific Palette VerteX versions."
icon: ""
hide_table_of_contents: false
sidebar_position: 100
tags: ["vertex", "self-hosted", "upgrade"]
keywords: ["self-hosted", "vertex"]
---

This page offers links and reference information for upgrading self-hosted Palette VerteX instances. If you have
questions or concerns, [reach out to our support team](http://support.spectrocloud.io/).

:::tip

If you are using self-hosted Palette, refer to the [Palette Upgrade](../../enterprise-version/upgrade/upgrade.md) page
for upgrade guidance.

:::

### Private Cloud Gateway

If your setup includes a PCG, make sure to
[allow the PCG to upgrade automatically](../../clusters/pcg/manage-pcg/pcg-upgrade.md) before each major or minor
Palette VerteX upgrade.

## Supported Upgrade Paths

Refer to the following tables for the supported Palette VerteX upgrade paths for
[VMware](../install-palette-vertex/install-on-vmware/install-on-vmware.md),
[Kubernetes](../install-palette-vertex/install-on-kubernetes/install-on-kubernetes.md), and
[VerteX Management Appliance](../install-palette-vertex/vertex-management-appliance.md) installations.

In the following tables, :white_check_mark: indicates a validated upgrade path and :x: indicates a path that is not
supported. Refer to [Kubernetes Version Constraint](#kubernetes-version-constraint) for why some upgrades from a `4.8.x`
release are not supported, and for the two-step route to use instead.

:::danger

Before upgrading Palette VerteX to a new major version, you must first update it to the latest patch version of the
latest minor version available.

Use the [Find Breaking Changes](../../release-notes/breaking-changes.md) page to list all the breaking changes between
Palette versions. Ensure that you have addressed all changes before upgrading Palette VerteX.

:::

:::warning

Upgrading self-hosted Palette or Palette VerteX from version 4.6.x to 4.7.x can cause the upgrade to hang if any member
of the MongoDB ReplicaSet is not fully synced and in a healthy state prior to the upgrade. For guidance on verifying the
health status of MongoDB ReplicaSet members, refer to our
[Troubleshooting](../../troubleshooting/palette-upgrade.md#self-hosted-palette-or-palette-vertex-upgrade-hangs) guide.

:::

### Kubernetes Version Constraint

Kubernetes does not support skipping a minor version during a cluster upgrade, so a Palette VerteX upgrade cannot cross
more than one Kubernetes minor version in a single hop. An upgrade that would skip a Kubernetes minor version may fail
mid-run and leave the management cluster in an unrecoverable state.

This constraint applies to Enterprise Cluster (EC) binary and VerteX Management Appliance installations, which bundle a
specific Kubernetes version with each Palette VerteX release. The two installation types do not bundle the same
Kubernetes version for a given release, so compare the versions for the installation type you use. The constraint does
not apply to Palette VerteX installed with Helm on a customer-managed Kubernetes cluster, where you manage the
Kubernetes version independently of Palette VerteX. The paths in the **Kubernetes** tab are not subject to it. For the
Kubernetes version independently of Palette VerteX. The paths in the **Kubernetes** tab are not subject to it. For the
highest Kubernetes version that each Palette VerteX release supports on a customer-managed Kubernetes cluster, refer to
the **Kubernetes** tab of the
[Kubernetes Requirements](../install-palette-vertex/install-palette-vertex.md#kubernetes-requirements) section. The
following table lists the Kubernetes version bundled with each recent Palette VerteX release.

| Palette VerteX Release                                                                                         | EC Binary | VerteX Management Appliance |
| :------------------------------------------------------------------------------------------------------------- | :-------: | :-------------------------: |
| 4.7.40, 4.7.43                                                                                                 |  1.31.8   |       Not applicable        |
| 4.8.52, 4.8.54, 4.8.56, 4.8.58, 4.8.61, 4.8.62                                                                 |  1.32.9   |           1.33.9            |
| 4.9.5, 4.9.8, 4.9.14                                                                                           |  1.33.10  |           1.34.6            |
| 4.9.23, 4.9.24, 4.9.36, 4.9.38, 4.9.44, 4.9.46, 4.9.51, 4.9.53, 4.9.54, 4.9.59, 4.9.60, 4.9.62, 4.9.63, 4.9.64 |  1.34.6   |           1.34.9            |
| 4.9.68 and later                                                                                               |  1.34.6   |           1.34.13           |
| 4.10.13                                                                                                        |  1.35.6   |       Not applicable        |
| 4.10.14, 4.10.16, 4.10.17                                                                                      |  1.35.6   |           1.35.6            |
| 4.10.25, 4.10.27, 4.10.33                                                                                      |  1.35.6   |           1.35.8            |
| 4.10.44, 4.10.45, 4.10.48                                                                                      |  1.35.10  |           1.35.10           |
| 4.10.58 and later                                                                                              |  1.35.12  |           1.35.12           |

On EC binary installations, direct upgrades from any `4.8.x` release to `4.9.23` or later are not supported. The `4.8.x`
series ships Kubernetes `1.32.9`, and `4.9.23` and later ship Kubernetes `1.34.6`, which skips `1.33.x`. The upgrade
path tables mark these paths with :x:. To reach `4.9.23` or later from `4.8.x`, upgrade in two steps.

1. Upgrade to `4.9.14`, which ships Kubernetes `1.33.10`.
2. After the cluster returns to a healthy state, upgrade to the target `4.9.23` or later release.

VerteX Management Appliance installations are not affected, because they ship Kubernetes `1.33.9` on `4.8.x` and
`1.34.9` or `1.34.13` on `4.9.24` and later, which crosses a single minor version.

Before you start any Palette VerteX upgrade, compare the Kubernetes version of your current release with that of the
target release. If the delta is two or more minor versions, plan an intermediate upgrade through a release on the
missing minor.

<Tabs>
<TabItem label="VMware" value="VMware">

**4.10**

<!-- upgrade-paths:vmware-4.10:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.9.68       |      4.10.48       | :white_check_mark: |
|       4.9.63       |      4.10.58       | :white_check_mark: |
|       4.9.63       |      4.10.48       | :white_check_mark: |
|       4.9.63       |      4.10.27       | :white_check_mark: |
|       4.9.63       |      4.10.25       | :white_check_mark: |
|       4.9.60       |      4.10.58       | :white_check_mark: |
|       4.9.60       |      4.10.48       | :white_check_mark: |
|       4.9.60       |      4.10.27       | :white_check_mark: |
|       4.9.60       |      4.10.25       | :white_check_mark: |
|       4.9.59       |      4.10.58       | :white_check_mark: |
|       4.9.59       |      4.10.48       | :white_check_mark: |
|       4.9.59       |      4.10.27       | :white_check_mark: |
|       4.9.59       |      4.10.25       | :white_check_mark: |
|       4.9.59       |      4.10.17       | :white_check_mark: |
|       4.9.54       |      4.10.58       | :white_check_mark: |
|       4.9.54       |      4.10.48       | :white_check_mark: |
|       4.9.54       |      4.10.27       | :white_check_mark: |
|       4.9.54       |      4.10.25       | :white_check_mark: |
|       4.9.54       |      4.10.17       | :white_check_mark: |
|       4.9.54       |      4.10.16       | :white_check_mark: |
|       4.9.54       |      4.10.14       | :white_check_mark: |
|       4.9.54       |      4.10.13       | :white_check_mark: |
|       4.9.53       |      4.10.58       | :white_check_mark: |
|       4.9.53       |      4.10.48       | :white_check_mark: |
|       4.9.53       |      4.10.27       | :white_check_mark: |
|       4.9.53       |      4.10.25       | :white_check_mark: |
|       4.9.53       |      4.10.17       | :white_check_mark: |
|       4.9.53       |      4.10.16       | :white_check_mark: |
|       4.9.53       |      4.10.14       | :white_check_mark: |
|       4.9.53       |      4.10.13       | :white_check_mark: |
|       4.9.51       |      4.10.58       | :white_check_mark: |
|       4.9.51       |      4.10.48       | :white_check_mark: |
|       4.9.51       |      4.10.27       | :white_check_mark: |
|       4.9.51       |      4.10.25       | :white_check_mark: |
|       4.9.51       |      4.10.17       | :white_check_mark: |
|       4.9.51       |      4.10.16       | :white_check_mark: |
|       4.9.51       |      4.10.14       | :white_check_mark: |
|       4.9.51       |      4.10.13       | :white_check_mark: |

<!-- upgrade-paths:vmware-4.10:end -->

**4.9**

<!-- upgrade-paths:vmware-4.9:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.9.60       |       4.9.63       | :white_check_mark: |
|       4.9.60       |       4.9.62       | :white_check_mark: |
|       4.9.14       |       4.9.63       | :white_check_mark: |
|       4.9.14       |       4.9.62       | :white_check_mark: |
|       4.9.14       |       4.9.60       | :white_check_mark: |
|       4.9.14       |       4.9.51       | :white_check_mark: |
|       4.9.14       |       4.9.46       | :white_check_mark: |
|       4.9.14       |       4.9.44       | :white_check_mark: |
|       4.9.14       |       4.9.38       | :white_check_mark: |
|       4.9.14       |       4.9.24       | :white_check_mark: |
|       4.8.62       |       4.9.63       |        :x:         |
|       4.8.62       |       4.9.62       |        :x:         |
|       4.8.62       |       4.9.60       |        :x:         |
|       4.8.62       |       4.9.51       |        :x:         |
|       4.8.62       |       4.9.46       |        :x:         |
|       4.8.62       |       4.9.44       |        :x:         |
|       4.8.62       |       4.9.38       |        :x:         |
|       4.8.62       |       4.9.24       |        :x:         |
|       4.8.62       |       4.9.14       | :white_check_mark: |
|       4.8.62       |       4.9.5        | :white_check_mark: |
|       4.8.61       |       4.9.63       |        :x:         |
|       4.8.61       |       4.9.62       |        :x:         |
|       4.8.61       |       4.9.60       |        :x:         |
|       4.8.61       |       4.9.51       |        :x:         |
|       4.8.61       |       4.9.46       |        :x:         |
|       4.8.61       |       4.9.44       |        :x:         |
|       4.8.61       |       4.9.38       |        :x:         |
|       4.8.61       |       4.9.24       |        :x:         |
|       4.8.61       |       4.9.14       | :white_check_mark: |
|       4.8.61       |       4.9.5        | :white_check_mark: |
|       4.8.56       |       4.9.63       |        :x:         |
|       4.8.56       |       4.9.62       |        :x:         |
|       4.8.56       |       4.9.60       |        :x:         |
|       4.8.56       |       4.9.51       |        :x:         |
|       4.8.56       |       4.9.46       |        :x:         |
|       4.8.56       |       4.9.44       |        :x:         |
|       4.8.56       |       4.9.38       |        :x:         |
|       4.8.56       |       4.9.24       |        :x:         |
|       4.8.56       |       4.9.14       | :white_check_mark: |
|       4.8.56       |       4.9.5        | :white_check_mark: |
|       4.8.52       |       4.9.63       |        :x:         |
|       4.8.52       |       4.9.62       |        :x:         |
|       4.8.52       |       4.9.60       |        :x:         |
|       4.8.52       |       4.9.51       |        :x:         |
|       4.8.52       |       4.9.46       |        :x:         |
|       4.8.52       |       4.9.44       |        :x:         |
|       4.8.52       |       4.9.38       |        :x:         |
|       4.8.52       |       4.9.24       |        :x:         |
|       4.8.52       |       4.9.14       | :white_check_mark: |
|       4.8.52       |       4.9.5        | :white_check_mark: |
|       4.8.33       |       4.9.5        | :white_check_mark: |
|       4.8.25       |       4.9.5        | :white_check_mark: |
|       4.8.22       |       4.9.5        | :white_check_mark: |
|       4.8.16       |       4.9.5        | :white_check_mark: |
|       4.8.12       |       4.9.5        | :white_check_mark: |
|       4.8.9        |       4.9.5        | :white_check_mark: |
|       4.8.8        |       4.9.5        | :white_check_mark: |
|       4.7.38       |       4.9.5        |        :x:         |
|       4.7.29       |       4.9.5        |        :x:         |
|       4.7.27       |       4.9.5        |        :x:         |

<!-- upgrade-paths:vmware-4.9:end -->

**4.8**

:::info

After upgrading to 4.8.8, the Palette VerteX management cluster will appear to be **Unhealthy** in the Palette VerteX UI
due to `mongodb-key-manager-manifest` errors. The cluster functionality is not affected and will return to **Healthy**
after a few hours.

:::

<!-- upgrade-paths:vmware-4.8:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.8.35       |       4.8.71       | :white_check_mark: |
|       4.8.35       |       4.8.70       | :white_check_mark: |
|       4.8.35       |       4.8.69       | :white_check_mark: |
|       4.8.35       |       4.8.51       | :white_check_mark: |
|       4.8.35       |       4.8.47       | :white_check_mark: |
|       4.8.35       |       4.8.37       | :white_check_mark: |
|       4.8.33       |       4.8.71       | :white_check_mark: |
|       4.8.33       |       4.8.70       | :white_check_mark: |
|       4.8.33       |       4.8.69       | :white_check_mark: |
|       4.8.33       |       4.8.51       | :white_check_mark: |
|       4.8.33       |       4.8.47       | :white_check_mark: |
|       4.8.33       |       4.8.37       | :white_check_mark: |
|       4.8.33       |       4.8.35       | :white_check_mark: |
|       4.8.25       |       4.8.71       | :white_check_mark: |
|       4.8.25       |       4.8.70       | :white_check_mark: |
|       4.8.25       |       4.8.69       | :white_check_mark: |
|       4.8.25       |       4.8.51       | :white_check_mark: |
|       4.8.25       |       4.8.47       | :white_check_mark: |
|       4.8.25       |       4.8.37       | :white_check_mark: |
|       4.8.25       |       4.8.35       | :white_check_mark: |
|       4.8.25       |       4.8.33       | :white_check_mark: |
|       4.8.22       |       4.8.71       | :white_check_mark: |
|       4.8.22       |       4.8.70       | :white_check_mark: |
|       4.8.22       |       4.8.69       | :white_check_mark: |
|       4.8.22       |       4.8.51       | :white_check_mark: |
|       4.8.22       |       4.8.47       | :white_check_mark: |
|       4.8.22       |       4.8.37       | :white_check_mark: |
|       4.8.22       |       4.8.35       | :white_check_mark: |
|       4.8.22       |       4.8.33       | :white_check_mark: |
|       4.8.22       |       4.8.25       | :white_check_mark: |
|       4.8.16       |       4.8.71       | :white_check_mark: |
|       4.8.16       |       4.8.70       | :white_check_mark: |
|       4.8.16       |       4.8.69       | :white_check_mark: |
|       4.8.16       |       4.8.51       | :white_check_mark: |
|       4.8.16       |       4.8.47       | :white_check_mark: |
|       4.8.16       |       4.8.37       | :white_check_mark: |
|       4.8.16       |       4.8.35       | :white_check_mark: |
|       4.8.16       |       4.8.33       | :white_check_mark: |
|       4.8.16       |       4.8.25       | :white_check_mark: |
|       4.8.16       |       4.8.21       | :white_check_mark: |
|       4.8.12       |       4.8.71       | :white_check_mark: |
|       4.8.12       |       4.8.70       | :white_check_mark: |
|       4.8.12       |       4.8.69       | :white_check_mark: |
|       4.8.12       |       4.8.51       | :white_check_mark: |
|       4.8.12       |       4.8.47       | :white_check_mark: |
|       4.8.12       |       4.8.37       | :white_check_mark: |
|       4.8.12       |       4.8.35       | :white_check_mark: |
|       4.8.12       |       4.8.33       | :white_check_mark: |
|       4.8.12       |       4.8.25       | :white_check_mark: |
|       4.8.12       |       4.8.21       | :white_check_mark: |
|       4.8.12       |       4.8.16       | :white_check_mark: |
|       4.8.9        |       4.8.71       | :white_check_mark: |
|       4.8.9        |       4.8.70       | :white_check_mark: |
|       4.8.9        |       4.8.69       | :white_check_mark: |
|       4.8.9        |       4.8.51       | :white_check_mark: |
|       4.8.9        |       4.8.47       | :white_check_mark: |
|       4.8.9        |       4.8.37       | :white_check_mark: |
|       4.8.9        |       4.8.35       | :white_check_mark: |
|       4.8.9        |       4.8.33       | :white_check_mark: |
|       4.8.9        |       4.8.25       | :white_check_mark: |
|       4.8.9        |       4.8.21       | :white_check_mark: |
|       4.8.9        |       4.8.16       | :white_check_mark: |
|       4.8.9        |       4.8.12       | :white_check_mark: |
|       4.8.8        |       4.8.71       | :white_check_mark: |
|       4.8.8        |       4.8.70       | :white_check_mark: |
|       4.8.8        |       4.8.69       | :white_check_mark: |
|       4.8.8        |       4.8.51       | :white_check_mark: |
|       4.8.8        |       4.8.47       | :white_check_mark: |
|       4.8.8        |       4.8.37       | :white_check_mark: |
|       4.8.8        |       4.8.35       | :white_check_mark: |
|       4.8.8        |       4.8.33       | :white_check_mark: |
|       4.8.8        |       4.8.25       | :white_check_mark: |
|       4.8.8        |       4.8.21       | :white_check_mark: |
|       4.8.8        |       4.8.16       | :white_check_mark: |
|       4.8.8        |       4.8.12       | :white_check_mark: |
|       4.8.8        |       4.8.9        | :white_check_mark: |
|       4.7.48       |       4.8.71       | :white_check_mark: |
|       4.7.48       |       4.8.70       | :white_check_mark: |
|       4.7.38       |       4.8.71       | :white_check_mark: |
|       4.7.38       |       4.8.70       | :white_check_mark: |
|       4.7.38       |       4.8.69       | :white_check_mark: |
|       4.7.38       |       4.8.51       | :white_check_mark: |
|       4.7.38       |       4.8.47       | :white_check_mark: |
|       4.7.38       |       4.8.37       | :white_check_mark: |
|       4.7.38       |       4.8.35       | :white_check_mark: |
|       4.7.38       |       4.8.33       | :white_check_mark: |
|       4.7.29       |       4.8.71       | :white_check_mark: |
|       4.7.29       |       4.8.70       | :white_check_mark: |
|       4.7.29       |       4.8.69       | :white_check_mark: |
|       4.7.29       |       4.8.51       | :white_check_mark: |
|       4.7.29       |       4.8.47       | :white_check_mark: |
|       4.7.29       |       4.8.37       | :white_check_mark: |
|       4.7.29       |       4.8.35       | :white_check_mark: |
|       4.7.29       |       4.8.33       | :white_check_mark: |
|       4.7.29       |       4.8.25       | :white_check_mark: |
|       4.7.29       |       4.8.21       | :white_check_mark: |
|       4.7.29       |       4.8.16       | :white_check_mark: |
|       4.7.29       |       4.8.12       | :white_check_mark: |
|       4.7.29       |       4.8.9        | :white_check_mark: |
|       4.7.29       |       4.8.8        | :white_check_mark: |
|       4.7.27       |       4.8.71       | :white_check_mark: |
|       4.7.27       |       4.8.70       | :white_check_mark: |
|       4.7.27       |       4.8.69       | :white_check_mark: |
|       4.7.27       |       4.8.51       | :white_check_mark: |
|       4.7.27       |       4.8.47       | :white_check_mark: |
|       4.7.27       |       4.8.37       | :white_check_mark: |
|       4.7.27       |       4.8.35       | :white_check_mark: |
|       4.7.27       |       4.8.33       | :white_check_mark: |
|       4.7.27       |       4.8.25       | :white_check_mark: |
|       4.7.27       |       4.8.21       | :white_check_mark: |
|       4.7.27       |       4.8.16       | :white_check_mark: |
|       4.7.27       |       4.8.12       | :white_check_mark: |
|       4.7.27       |       4.8.9        | :white_check_mark: |
|       4.7.27       |       4.8.8        | :white_check_mark: |

<!-- upgrade-paths:vmware-4.8:end -->

**4.7.x**

<!-- upgrade-paths:vmware-4.7:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.7.21       |       4.7.26       | :white_check_mark: |
|       4.7.20       |       4.7.26       | :white_check_mark: |
|       4.7.20       |       4.7.21       | :white_check_mark: |
|       4.7.16       |       4.7.26       | :white_check_mark: |
|       4.7.16       |       4.7.21       | :white_check_mark: |
|       4.7.16       |       4.7.20       | :white_check_mark: |
|       4.7.15       |       4.7.26       | :white_check_mark: |
|       4.7.15       |       4.7.21       | :white_check_mark: |
|       4.7.15       |       4.7.20       | :white_check_mark: |
|       4.7.3        |       4.7.26       | :white_check_mark: |
|       4.7.3        |       4.7.21       | :white_check_mark: |
|       4.7.3        |       4.7.20       | :white_check_mark: |
|       4.7.3        |       4.7.15       | :white_check_mark: |
|       4.6.41       |       4.7.26       | :white_check_mark: |
|       4.6.41       |       4.7.21       | :white_check_mark: |
|       4.6.41       |       4.7.20       | :white_check_mark: |
|       4.6.41       |       4.7.15       | :white_check_mark: |
|       4.6.41       |       4.7.3        | :white_check_mark: |
|       4.6.6        |       4.7.15       | :white_check_mark: |

<!-- upgrade-paths:vmware-4.7:end -->

**4.6.x**

<!-- upgrade-paths:vmware-4.6:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.6.41       |       4.6.43       | :white_check_mark: |
|       4.6.36       |       4.6.43       | :white_check_mark: |
|       4.6.36       |       4.6.41       | :white_check_mark: |
|       4.6.32       |       4.6.43       | :white_check_mark: |
|       4.6.32       |       4.6.41       | :white_check_mark: |
|       4.6.32       |       4.6.34       | :white_check_mark: |
|       4.6.32       |       4.6.33       | :white_check_mark: |
|       4.6.28       |       4.6.43       | :white_check_mark: |
|       4.6.28       |       4.6.41       | :white_check_mark: |
|       4.6.28       |       4.6.34       | :white_check_mark: |
|       4.6.28       |       4.6.33       | :white_check_mark: |
|       4.6.28       |       4.6.32       | :white_check_mark: |
|       4.6.26       |       4.6.43       | :white_check_mark: |
|       4.6.26       |       4.6.41       | :white_check_mark: |
|       4.6.26       |       4.6.34       | :white_check_mark: |
|       4.6.26       |       4.6.33       | :white_check_mark: |
|       4.6.26       |       4.6.32       | :white_check_mark: |
|       4.6.25       |       4.6.43       | :white_check_mark: |
|       4.6.25       |       4.6.41       | :white_check_mark: |
|       4.6.25       |       4.6.34       | :white_check_mark: |
|       4.6.25       |       4.6.33       | :white_check_mark: |
|       4.6.25       |       4.6.32       | :white_check_mark: |
|       4.6.24       |       4.6.43       | :white_check_mark: |
|       4.6.24       |       4.6.41       | :white_check_mark: |
|       4.6.24       |       4.6.34       | :white_check_mark: |
|       4.6.24       |       4.6.33       | :white_check_mark: |
|       4.6.24       |       4.6.32       | :white_check_mark: |
|       4.6.24       |       4.6.28       | :white_check_mark: |
|       4.6.24       |       4.6.27       | :white_check_mark: |
|       4.6.24       |       4.6.26       | :white_check_mark: |
|       4.6.24       |       4.6.25       | :white_check_mark: |
|       4.6.23       |       4.6.43       | :white_check_mark: |
|       4.6.23       |       4.6.41       | :white_check_mark: |
|       4.6.23       |       4.6.34       | :white_check_mark: |
|       4.6.23       |       4.6.33       | :white_check_mark: |
|       4.6.23       |       4.6.32       | :white_check_mark: |
|       4.6.23       |       4.6.28       | :white_check_mark: |
|       4.6.23       |       4.6.27       | :white_check_mark: |
|       4.6.23       |       4.6.26       | :white_check_mark: |
|       4.6.23       |       4.6.25       | :white_check_mark: |
|       4.6.23       |       4.6.24       | :white_check_mark: |
|       4.6.18       |       4.6.43       | :white_check_mark: |
|       4.6.18       |       4.6.41       | :white_check_mark: |
|       4.6.18       |       4.6.34       | :white_check_mark: |
|       4.6.18       |       4.6.33       | :white_check_mark: |
|       4.6.18       |       4.6.32       | :white_check_mark: |
|       4.6.18       |       4.6.28       | :white_check_mark: |
|       4.6.18       |       4.6.27       | :white_check_mark: |
|       4.6.18       |       4.6.26       | :white_check_mark: |
|       4.6.18       |       4.6.25       | :white_check_mark: |
|       4.6.18       |       4.6.24       | :white_check_mark: |
|       4.6.18       |       4.6.23       | :white_check_mark: |
|       4.6.13       |       4.6.43       | :white_check_mark: |
|       4.6.13       |       4.6.41       | :white_check_mark: |
|       4.6.13       |       4.6.34       | :white_check_mark: |
|       4.6.13       |       4.6.33       | :white_check_mark: |
|       4.6.13       |       4.6.32       | :white_check_mark: |
|       4.6.13       |       4.6.28       | :white_check_mark: |
|       4.6.13       |       4.6.27       | :white_check_mark: |
|       4.6.13       |       4.6.26       | :white_check_mark: |
|       4.6.13       |       4.6.25       | :white_check_mark: |
|       4.6.13       |       4.6.24       | :white_check_mark: |
|       4.6.13       |       4.6.23       | :white_check_mark: |
|       4.6.13       |       4.6.18       | :white_check_mark: |
|       4.6.12       |       4.6.43       | :white_check_mark: |
|       4.6.12       |       4.6.41       | :white_check_mark: |
|       4.6.12       |       4.6.34       | :white_check_mark: |
|       4.6.12       |       4.6.33       | :white_check_mark: |
|       4.6.12       |       4.6.32       | :white_check_mark: |
|       4.6.12       |       4.6.28       | :white_check_mark: |
|       4.6.12       |       4.6.27       | :white_check_mark: |
|       4.6.12       |       4.6.26       | :white_check_mark: |
|       4.6.12       |       4.6.25       | :white_check_mark: |
|       4.6.12       |       4.6.24       | :white_check_mark: |
|       4.6.12       |       4.6.23       | :white_check_mark: |
|       4.6.12       |       4.6.18       | :white_check_mark: |
|       4.6.12       |       4.6.13       | :white_check_mark: |
|       4.6.9        |       4.6.43       | :white_check_mark: |
|       4.6.9        |       4.6.41       | :white_check_mark: |
|       4.6.9        |       4.6.34       | :white_check_mark: |
|       4.6.9        |       4.6.33       | :white_check_mark: |
|       4.6.9        |       4.6.32       | :white_check_mark: |
|       4.6.9        |       4.6.28       | :white_check_mark: |
|       4.6.9        |       4.6.27       | :white_check_mark: |
|       4.6.9        |       4.6.26       | :white_check_mark: |
|       4.6.9        |       4.6.25       | :white_check_mark: |
|       4.6.9        |       4.6.24       | :white_check_mark: |
|       4.6.9        |       4.6.23       | :white_check_mark: |
|       4.6.9        |       4.6.18       | :white_check_mark: |
|       4.6.9        |       4.6.13       | :white_check_mark: |
|       4.6.9        |       4.6.12       | :white_check_mark: |
|       4.6.8        |       4.6.43       | :white_check_mark: |
|       4.6.8        |       4.6.41       | :white_check_mark: |
|       4.6.8        |       4.6.34       | :white_check_mark: |
|       4.6.8        |       4.6.33       | :white_check_mark: |
|       4.6.8        |       4.6.32       | :white_check_mark: |
|       4.6.8        |       4.6.28       | :white_check_mark: |
|       4.6.8        |       4.6.27       | :white_check_mark: |
|       4.6.8        |       4.6.26       | :white_check_mark: |
|       4.6.8        |       4.6.25       | :white_check_mark: |
|       4.6.8        |       4.6.24       | :white_check_mark: |
|       4.6.8        |       4.6.23       | :white_check_mark: |
|       4.6.8        |       4.6.18       | :white_check_mark: |
|       4.6.8        |       4.6.13       | :white_check_mark: |
|       4.6.8        |       4.6.12       | :white_check_mark: |
|       4.6.8        |       4.6.9        | :white_check_mark: |
|       4.6.7        |       4.6.43       | :white_check_mark: |
|       4.6.7        |       4.6.41       | :white_check_mark: |
|       4.6.7        |       4.6.34       | :white_check_mark: |
|       4.6.7        |       4.6.33       | :white_check_mark: |
|       4.6.7        |       4.6.32       | :white_check_mark: |
|       4.6.7        |       4.6.28       | :white_check_mark: |
|       4.6.7        |       4.6.27       | :white_check_mark: |
|       4.6.7        |       4.6.26       | :white_check_mark: |
|       4.6.7        |       4.6.25       | :white_check_mark: |
|       4.6.7        |       4.6.24       | :white_check_mark: |
|       4.6.7        |       4.6.23       | :white_check_mark: |
|       4.6.7        |       4.6.18       | :white_check_mark: |
|       4.6.7        |       4.6.13       | :white_check_mark: |
|       4.6.7        |       4.6.12       | :white_check_mark: |
|       4.6.7        |       4.6.9        | :white_check_mark: |
|       4.6.7        |       4.6.8        | :white_check_mark: |
|       4.6.6        |       4.6.43       | :white_check_mark: |
|       4.6.6        |       4.6.41       | :white_check_mark: |
|       4.6.6        |       4.6.34       | :white_check_mark: |
|       4.6.6        |       4.6.33       | :white_check_mark: |
|       4.6.6        |       4.6.32       | :white_check_mark: |
|       4.6.6        |       4.6.28       | :white_check_mark: |
|       4.6.6        |       4.6.27       | :white_check_mark: |
|       4.6.6        |       4.6.26       | :white_check_mark: |
|       4.6.6        |       4.6.25       | :white_check_mark: |
|       4.6.6        |       4.6.24       | :white_check_mark: |
|       4.6.6        |       4.6.23       | :white_check_mark: |
|       4.6.6        |       4.6.18       | :white_check_mark: |
|       4.6.6        |       4.6.13       | :white_check_mark: |
|       4.6.6        |       4.6.12       | :white_check_mark: |
|       4.6.6        |       4.6.9        | :white_check_mark: |
|       4.6.6        |       4.6.8        | :white_check_mark: |
|       4.6.6        |       4.6.7        | :white_check_mark: |
|       4.5.23       |       4.6.43       | :white_check_mark: |
|       4.5.23       |       4.6.41       | :white_check_mark: |
|       4.5.23       |       4.6.34       | :white_check_mark: |
|       4.5.23       |       4.6.33       | :white_check_mark: |
|       4.5.23       |       4.6.32       | :white_check_mark: |
|       4.5.23       |       4.6.28       | :white_check_mark: |
|       4.5.23       |       4.6.27       | :white_check_mark: |
|       4.5.23       |       4.6.26       | :white_check_mark: |
|       4.5.23       |       4.6.25       | :white_check_mark: |
|       4.5.23       |       4.6.24       | :white_check_mark: |
|       4.5.23       |       4.6.23       | :white_check_mark: |
|       4.5.23       |       4.6.18       | :white_check_mark: |
|       4.5.21       |       4.6.43       | :white_check_mark: |
|       4.5.21       |       4.6.41       | :white_check_mark: |
|       4.5.21       |       4.6.34       | :white_check_mark: |
|       4.5.21       |       4.6.33       | :white_check_mark: |
|       4.5.21       |       4.6.32       | :white_check_mark: |
|       4.5.21       |       4.6.28       | :white_check_mark: |
|       4.5.21       |       4.6.27       | :white_check_mark: |
|       4.5.21       |       4.6.26       | :white_check_mark: |
|       4.5.21       |       4.6.25       | :white_check_mark: |
|       4.5.21       |       4.6.24       | :white_check_mark: |
|       4.5.21       |       4.6.23       | :white_check_mark: |
|       4.5.21       |       4.6.18       | :white_check_mark: |
|       4.5.21       |       4.6.13       | :white_check_mark: |
|       4.5.21       |       4.6.12       | :white_check_mark: |
|       4.5.21       |       4.6.9        | :white_check_mark: |
|       4.5.21       |       4.6.8        | :white_check_mark: |
|       4.5.21       |       4.6.7        | :white_check_mark: |
|       4.5.21       |       4.6.6        | :white_check_mark: |
|       4.5.20       |       4.6.43       | :white_check_mark: |
|       4.5.20       |       4.6.41       | :white_check_mark: |
|       4.5.20       |       4.6.34       | :white_check_mark: |
|       4.5.20       |       4.6.33       | :white_check_mark: |
|       4.5.20       |       4.6.32       | :white_check_mark: |
|       4.5.20       |       4.6.28       | :white_check_mark: |
|       4.5.20       |       4.6.27       | :white_check_mark: |
|       4.5.20       |       4.6.26       | :white_check_mark: |
|       4.5.20       |       4.6.25       | :white_check_mark: |
|       4.5.20       |       4.6.24       | :white_check_mark: |
|       4.5.20       |       4.6.23       | :white_check_mark: |
|       4.5.20       |       4.6.18       | :white_check_mark: |
|       4.5.20       |       4.6.13       | :white_check_mark: |
|       4.5.20       |       4.6.12       | :white_check_mark: |
|       4.5.20       |       4.6.9        | :white_check_mark: |
|       4.5.20       |       4.6.8        | :white_check_mark: |
|       4.5.20       |       4.6.7        | :white_check_mark: |
|       4.5.20       |       4.6.6        | :white_check_mark: |
|       4.4.24       |       4.6.43       | :white_check_mark: |
|       4.4.24       |       4.6.41       | :white_check_mark: |
|       4.4.24       |       4.6.34       | :white_check_mark: |
|       4.4.24       |       4.6.33       | :white_check_mark: |
|       4.4.24       |       4.6.32       | :white_check_mark: |
|       4.4.24       |       4.6.28       | :white_check_mark: |
|       4.4.24       |       4.6.27       | :white_check_mark: |
|       4.4.24       |       4.6.26       | :white_check_mark: |
|       4.4.24       |       4.6.25       | :white_check_mark: |
|       4.4.24       |       4.6.24       | :white_check_mark: |
|       4.4.24       |       4.6.23       | :white_check_mark: |

<!-- upgrade-paths:vmware-4.6:end -->

**4.5.x**

<!-- upgrade-paths:vmware-4.5:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.5.21       |       4.5.23       | :white_check_mark: |
|       4.5.20       |       4.5.23       | :white_check_mark: |
|       4.5.20       |       4.5.21       | :white_check_mark: |
|       4.5.15       |       4.5.23       | :white_check_mark: |
|       4.5.15       |       4.5.21       | :white_check_mark: |
|       4.5.15       |       4.5.20       | :white_check_mark: |
|       4.5.11       |       4.5.23       | :white_check_mark: |
|       4.5.11       |       4.5.21       | :white_check_mark: |
|       4.5.11       |       4.5.20       | :white_check_mark: |
|       4.5.11       |       4.5.15       | :white_check_mark: |
|       4.5.8        |       4.5.23       | :white_check_mark: |
|       4.5.8        |       4.5.21       | :white_check_mark: |
|       4.5.8        |       4.5.20       | :white_check_mark: |
|       4.5.8        |       4.5.15       | :white_check_mark: |
|       4.5.8        |       4.5.11       | :white_check_mark: |
|       4.5.4        |       4.5.23       | :white_check_mark: |
|       4.5.4        |       4.5.21       | :white_check_mark: |
|       4.5.4        |       4.5.20       | :white_check_mark: |
|       4.5.4        |       4.5.15       | :white_check_mark: |
|       4.5.4        |       4.5.11       | :white_check_mark: |
|       4.5.4        |       4.5.8        | :white_check_mark: |
|       4.4.24       |       4.5.23       | :white_check_mark: |
|       4.4.20       |       4.5.23       | :white_check_mark: |
|       4.4.20       |       4.5.21       | :white_check_mark: |
|       4.4.20       |       4.5.20       | :white_check_mark: |
|       4.4.20       |       4.5.15       | :white_check_mark: |
|       4.4.20       |       4.5.11       | :white_check_mark: |
|       4.4.20       |       4.5.8        | :white_check_mark: |
|       4.4.20       |       4.5.4        | :white_check_mark: |

<!-- upgrade-paths:vmware-4.5:end -->

**4.4.x**

<!-- upgrade-paths:vmware-4.4:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.4.20       |       4.4.23       | :white_check_mark: |
|       4.4.18       |       4.4.23       | :white_check_mark: |
|       4.4.18       |       4.4.20       | :white_check_mark: |
|       4.4.14       |       4.4.23       | :white_check_mark: |
|       4.4.14       |       4.4.20       | :white_check_mark: |
|       4.4.14       |       4.4.18       | :white_check_mark: |
|       4.4.11       |       4.4.23       | :white_check_mark: |
|       4.4.11       |       4.4.20       | :white_check_mark: |
|       4.4.11       |       4.4.18       | :white_check_mark: |
|       4.4.11       |       4.4.14       | :white_check_mark: |
|       4.4.6        |       4.4.23       | :white_check_mark: |
|       4.4.6        |       4.4.20       | :white_check_mark: |
|       4.4.6        |       4.4.18       | :white_check_mark: |
|       4.4.6        |       4.4.14       | :white_check_mark: |
|       4.4.6        |       4.4.11       | :white_check_mark: |
|       4.3.6        |       4.4.23       | :white_check_mark: |
|       4.3.6        |       4.4.20       | :white_check_mark: |
|       4.3.6        |       4.4.18       | :white_check_mark: |
|       4.3.6        |       4.4.14       | :white_check_mark: |
|       4.3.6        |       4.4.11       | :white_check_mark: |
|       4.3.6        |       4.4.6        | :white_check_mark: |

<!-- upgrade-paths:vmware-4.4:end -->

**4.3.x and Prior**

<!-- upgrade-paths:vmware-prior:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.2.13       |       4.3.6        | :white_check_mark: |
|       4.2.7        |       4.2.13       | :white_check_mark: |
|       4.1.x        |       4.3.6        |        :x:         |
|       4.1.12       |       4.2.7        | :white_check_mark: |
|       4.1.12       |       4.1.13       | :white_check_mark: |
|       4.1.7        |       4.2.7        | :white_check_mark: |

<!-- upgrade-paths:vmware-prior:end -->

</TabItem>

<TabItem label="Kubernetes" value="Kubernetes">

**4.10**

<!-- upgrade-paths:kubernetes-4.10:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.9.68       |      4.10.58       | :white_check_mark: |
|       4.9.68       |      4.10.48       | :white_check_mark: |
|       4.9.51       |      4.10.58       | :white_check_mark: |
|       4.9.51       |      4.10.48       | :white_check_mark: |
|       4.9.51       |      4.10.45       | :white_check_mark: |
|       4.9.51       |      4.10.44       | :white_check_mark: |
|       4.9.51       |      4.10.33       | :white_check_mark: |
|       4.9.51       |      4.10.27       | :white_check_mark: |
|       4.9.51       |      4.10.25       | :white_check_mark: |
|       4.9.51       |      4.10.17       | :white_check_mark: |
|       4.9.51       |      4.10.16       | :white_check_mark: |
|       4.9.51       |      4.10.14       | :white_check_mark: |
|       4.9.51       |      4.10.13       | :white_check_mark: |

<!-- upgrade-paths:kubernetes-4.10:end -->

**4.9**

<!-- upgrade-paths:kubernetes-4.9:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.9.14       |       4.9.63       | :white_check_mark: |
|       4.9.14       |       4.9.62       | :white_check_mark: |
|       4.9.14       |       4.9.60       | :white_check_mark: |
|       4.9.14       |       4.9.51       | :white_check_mark: |
|       4.9.14       |       4.9.46       | :white_check_mark: |
|       4.9.14       |       4.9.44       | :white_check_mark: |
|       4.9.14       |       4.9.38       | :white_check_mark: |
|       4.9.14       |       4.9.24       | :white_check_mark: |
|       4.8.62       |       4.9.63       | :white_check_mark: |
|       4.8.62       |       4.9.62       | :white_check_mark: |
|       4.8.62       |       4.9.60       | :white_check_mark: |
|       4.8.62       |       4.9.51       | :white_check_mark: |
|       4.8.62       |       4.9.46       | :white_check_mark: |
|       4.8.62       |       4.9.44       | :white_check_mark: |
|       4.8.62       |       4.9.38       | :white_check_mark: |
|       4.8.62       |       4.9.24       | :white_check_mark: |
|       4.8.62       |       4.9.14       | :white_check_mark: |
|       4.8.62       |       4.9.5        | :white_check_mark: |
|       4.8.61       |       4.9.63       | :white_check_mark: |
|       4.8.61       |       4.9.62       | :white_check_mark: |
|       4.8.61       |       4.9.60       | :white_check_mark: |
|       4.8.61       |       4.9.51       | :white_check_mark: |
|       4.8.61       |       4.9.46       | :white_check_mark: |
|       4.8.61       |       4.9.44       | :white_check_mark: |
|       4.8.61       |       4.9.38       | :white_check_mark: |
|       4.8.61       |       4.9.24       | :white_check_mark: |
|       4.8.61       |       4.9.14       | :white_check_mark: |
|       4.8.61       |       4.9.5        | :white_check_mark: |
|       4.8.56       |       4.9.63       | :white_check_mark: |
|       4.8.56       |       4.9.62       | :white_check_mark: |
|       4.8.56       |       4.9.60       | :white_check_mark: |
|       4.8.56       |       4.9.51       | :white_check_mark: |
|       4.8.56       |       4.9.46       | :white_check_mark: |
|       4.8.56       |       4.9.44       | :white_check_mark: |
|       4.8.56       |       4.9.38       | :white_check_mark: |
|       4.8.56       |       4.9.24       | :white_check_mark: |
|       4.8.56       |       4.9.14       | :white_check_mark: |
|       4.8.56       |       4.9.5        | :white_check_mark: |
|       4.8.52       |       4.9.63       | :white_check_mark: |
|       4.8.52       |       4.9.62       | :white_check_mark: |
|       4.8.52       |       4.9.60       | :white_check_mark: |
|       4.8.52       |       4.9.51       | :white_check_mark: |
|       4.8.52       |       4.9.46       | :white_check_mark: |
|       4.8.52       |       4.9.44       | :white_check_mark: |
|       4.8.52       |       4.9.38       | :white_check_mark: |
|       4.8.52       |       4.9.24       | :white_check_mark: |
|       4.8.52       |       4.9.14       | :white_check_mark: |
|       4.8.52       |       4.9.5        | :white_check_mark: |
|       4.8.51       |       4.9.5        | :white_check_mark: |
|       4.8.47       |       4.9.5        | :white_check_mark: |
|       4.8.39       |       4.9.5        | :white_check_mark: |
|       4.8.37       |       4.9.5        | :white_check_mark: |
|       4.8.35       |       4.9.5        | :white_check_mark: |
|       4.8.33       |       4.9.5        | :white_check_mark: |
|       4.8.25       |       4.9.5        | :white_check_mark: |
|       4.8.22       |       4.9.5        | :white_check_mark: |
|       4.8.16       |       4.9.5        | :white_check_mark: |
|       4.8.12       |       4.9.5        | :white_check_mark: |
|       4.8.9        |       4.9.5        | :white_check_mark: |
|       4.8.8        |       4.9.5        | :white_check_mark: |
|       4.7.39       |       4.9.5        | :white_check_mark: |
|       4.7.38       |       4.9.5        | :white_check_mark: |
|       4.7.31       |       4.9.5        | :white_check_mark: |
|       4.7.29       |       4.9.5        | :white_check_mark: |
|       4.7.27       |       4.9.5        | :white_check_mark: |

<!-- upgrade-paths:kubernetes-4.9:end -->

**4.8**

<!-- upgrade-paths:kubernetes-4.8:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.8.51       |       4.8.71       | :white_check_mark: |
|       4.8.51       |       4.8.70       | :white_check_mark: |
|       4.8.51       |       4.8.69       | :white_check_mark: |
|       4.8.51       |       4.8.52       | :white_check_mark: |
|       4.8.47       |       4.8.71       | :white_check_mark: |
|       4.8.47       |       4.8.70       | :white_check_mark: |
|       4.8.47       |       4.8.69       | :white_check_mark: |
|       4.8.47       |       4.8.52       | :white_check_mark: |
|       4.8.47       |       4.8.51       | :white_check_mark: |
|       4.8.39       |       4.8.71       | :white_check_mark: |
|       4.8.39       |       4.8.70       | :white_check_mark: |
|       4.8.39       |       4.8.69       | :white_check_mark: |
|       4.8.39       |       4.8.52       | :white_check_mark: |
|       4.8.39       |       4.8.51       | :white_check_mark: |
|       4.8.39       |       4.8.47       | :white_check_mark: |
|       4.8.37       |       4.8.71       | :white_check_mark: |
|       4.8.37       |       4.8.70       | :white_check_mark: |
|       4.8.37       |       4.8.69       | :white_check_mark: |
|       4.8.37       |       4.8.52       | :white_check_mark: |
|       4.8.37       |       4.8.51       | :white_check_mark: |
|       4.8.37       |       4.8.47       | :white_check_mark: |
|       4.8.37       |       4.8.39       | :white_check_mark: |
|       4.8.35       |       4.8.71       | :white_check_mark: |
|       4.8.35       |       4.8.70       | :white_check_mark: |
|       4.8.35       |       4.8.69       | :white_check_mark: |
|       4.8.35       |       4.8.52       | :white_check_mark: |
|       4.8.35       |       4.8.51       | :white_check_mark: |
|       4.8.35       |       4.8.47       | :white_check_mark: |
|       4.8.35       |       4.8.39       | :white_check_mark: |
|       4.8.35       |       4.8.37       | :white_check_mark: |
|       4.8.33       |       4.8.71       | :white_check_mark: |
|       4.8.33       |       4.8.70       | :white_check_mark: |
|       4.8.33       |       4.8.69       | :white_check_mark: |
|       4.8.33       |       4.8.52       | :white_check_mark: |
|       4.8.33       |       4.8.51       | :white_check_mark: |
|       4.8.33       |       4.8.47       | :white_check_mark: |
|       4.8.33       |       4.8.39       | :white_check_mark: |
|       4.8.33       |       4.8.37       | :white_check_mark: |
|       4.8.33       |       4.8.35       | :white_check_mark: |
|       4.8.25       |       4.8.71       | :white_check_mark: |
|       4.8.25       |       4.8.70       | :white_check_mark: |
|       4.8.25       |       4.8.69       | :white_check_mark: |
|       4.8.25       |       4.8.52       | :white_check_mark: |
|       4.8.25       |       4.8.51       | :white_check_mark: |
|       4.8.25       |       4.8.47       | :white_check_mark: |
|       4.8.25       |       4.8.39       | :white_check_mark: |
|       4.8.25       |       4.8.37       | :white_check_mark: |
|       4.8.25       |       4.8.35       | :white_check_mark: |
|       4.8.25       |       4.8.33       | :white_check_mark: |
|       4.8.22       |       4.8.71       | :white_check_mark: |
|       4.8.22       |       4.8.70       | :white_check_mark: |
|       4.8.22       |       4.8.69       | :white_check_mark: |
|       4.8.22       |       4.8.52       | :white_check_mark: |
|       4.8.22       |       4.8.51       | :white_check_mark: |
|       4.8.22       |       4.8.47       | :white_check_mark: |
|       4.8.22       |       4.8.39       | :white_check_mark: |
|       4.8.22       |       4.8.37       | :white_check_mark: |
|       4.8.22       |       4.8.35       | :white_check_mark: |
|       4.8.22       |       4.8.33       | :white_check_mark: |
|       4.8.22       |       4.8.25       | :white_check_mark: |
|       4.8.16       |       4.8.71       | :white_check_mark: |
|       4.8.16       |       4.8.70       | :white_check_mark: |
|       4.8.16       |       4.8.69       | :white_check_mark: |
|       4.8.16       |       4.8.52       | :white_check_mark: |
|       4.8.16       |       4.8.51       | :white_check_mark: |
|       4.8.16       |       4.8.47       | :white_check_mark: |
|       4.8.16       |       4.8.39       | :white_check_mark: |
|       4.8.16       |       4.8.37       | :white_check_mark: |
|       4.8.16       |       4.8.35       | :white_check_mark: |
|       4.8.16       |       4.8.33       | :white_check_mark: |
|       4.8.16       |       4.8.25       | :white_check_mark: |
|       4.8.16       |       4.8.21       | :white_check_mark: |
|       4.8.12       |       4.8.71       | :white_check_mark: |
|       4.8.12       |       4.8.70       | :white_check_mark: |
|       4.8.12       |       4.8.69       | :white_check_mark: |
|       4.8.12       |       4.8.52       | :white_check_mark: |
|       4.8.12       |       4.8.51       | :white_check_mark: |
|       4.8.12       |       4.8.47       | :white_check_mark: |
|       4.8.12       |       4.8.39       | :white_check_mark: |
|       4.8.12       |       4.8.37       | :white_check_mark: |
|       4.8.12       |       4.8.35       | :white_check_mark: |
|       4.8.12       |       4.8.33       | :white_check_mark: |
|       4.8.12       |       4.8.25       | :white_check_mark: |
|       4.8.12       |       4.8.21       | :white_check_mark: |
|       4.8.12       |       4.8.16       | :white_check_mark: |
|       4.8.9        |       4.8.71       | :white_check_mark: |
|       4.8.9        |       4.8.70       | :white_check_mark: |
|       4.8.9        |       4.8.69       | :white_check_mark: |
|       4.8.9        |       4.8.52       | :white_check_mark: |
|       4.8.9        |       4.8.51       | :white_check_mark: |
|       4.8.9        |       4.8.47       | :white_check_mark: |
|       4.8.9        |       4.8.39       | :white_check_mark: |
|       4.8.9        |       4.8.37       | :white_check_mark: |
|       4.8.9        |       4.8.35       | :white_check_mark: |
|       4.8.9        |       4.8.33       | :white_check_mark: |
|       4.8.9        |       4.8.25       | :white_check_mark: |
|       4.8.9        |       4.8.21       | :white_check_mark: |
|       4.8.9        |       4.8.16       | :white_check_mark: |
|       4.8.9        |       4.8.12       | :white_check_mark: |
|       4.8.8        |       4.8.71       | :white_check_mark: |
|       4.8.8        |       4.8.70       | :white_check_mark: |
|       4.8.8        |       4.8.69       | :white_check_mark: |
|       4.8.8        |       4.8.52       | :white_check_mark: |
|       4.8.8        |       4.8.51       | :white_check_mark: |
|       4.8.8        |       4.8.47       | :white_check_mark: |
|       4.8.8        |       4.8.39       | :white_check_mark: |
|       4.8.8        |       4.8.37       | :white_check_mark: |
|       4.8.8        |       4.8.35       | :white_check_mark: |
|       4.8.8        |       4.8.33       | :white_check_mark: |
|       4.8.8        |       4.8.25       | :white_check_mark: |
|       4.8.8        |       4.8.21       | :white_check_mark: |
|       4.8.8        |       4.8.16       | :white_check_mark: |
|       4.8.8        |       4.8.12       | :white_check_mark: |
|       4.8.8        |       4.8.9        | :white_check_mark: |
|       4.7.39       |       4.8.71       | :white_check_mark: |
|       4.7.39       |       4.8.70       | :white_check_mark: |
|       4.7.39       |       4.8.69       | :white_check_mark: |
|       4.7.39       |       4.8.52       | :white_check_mark: |
|       4.7.39       |       4.8.51       | :white_check_mark: |
|       4.7.38       |       4.8.71       | :white_check_mark: |
|       4.7.38       |       4.8.70       | :white_check_mark: |
|       4.7.38       |       4.8.69       | :white_check_mark: |
|       4.7.38       |       4.8.52       | :white_check_mark: |
|       4.7.38       |       4.8.51       | :white_check_mark: |
|       4.7.38       |       4.8.47       | :white_check_mark: |
|       4.7.31       |       4.8.71       | :white_check_mark: |
|       4.7.31       |       4.8.70       | :white_check_mark: |
|       4.7.31       |       4.8.69       | :white_check_mark: |
|       4.7.31       |       4.8.52       | :white_check_mark: |
|       4.7.31       |       4.8.51       | :white_check_mark: |
|       4.7.31       |       4.8.47       | :white_check_mark: |
|       4.7.31       |       4.8.39       | :white_check_mark: |
|       4.7.31       |       4.8.37       | :white_check_mark: |
|       4.7.31       |       4.8.35       | :white_check_mark: |
|       4.7.31       |       4.8.33       | :white_check_mark: |
|       4.7.29       |       4.8.71       | :white_check_mark: |
|       4.7.29       |       4.8.70       | :white_check_mark: |
|       4.7.29       |       4.8.69       | :white_check_mark: |
|       4.7.29       |       4.8.52       | :white_check_mark: |
|       4.7.29       |       4.8.51       | :white_check_mark: |
|       4.7.29       |       4.8.47       | :white_check_mark: |
|       4.7.29       |       4.8.39       | :white_check_mark: |
|       4.7.29       |       4.8.37       | :white_check_mark: |
|       4.7.29       |       4.8.35       | :white_check_mark: |
|       4.7.29       |       4.8.33       | :white_check_mark: |
|       4.7.29       |       4.8.25       | :white_check_mark: |
|       4.7.29       |       4.8.21       | :white_check_mark: |
|       4.7.29       |       4.8.16       | :white_check_mark: |
|       4.7.29       |       4.8.12       | :white_check_mark: |
|       4.7.29       |       4.8.9        | :white_check_mark: |
|       4.7.29       |       4.8.8        | :white_check_mark: |
|       4.7.27       |       4.8.71       | :white_check_mark: |
|       4.7.27       |       4.8.70       | :white_check_mark: |
|       4.7.27       |       4.8.69       | :white_check_mark: |
|       4.7.27       |       4.8.52       | :white_check_mark: |
|       4.7.27       |       4.8.51       | :white_check_mark: |
|       4.7.27       |       4.8.47       | :white_check_mark: |
|       4.7.27       |       4.8.39       | :white_check_mark: |
|       4.7.27       |       4.8.37       | :white_check_mark: |
|       4.7.27       |       4.8.35       | :white_check_mark: |
|       4.7.27       |       4.8.33       | :white_check_mark: |
|       4.7.27       |       4.8.25       | :white_check_mark: |
|       4.7.27       |       4.8.21       | :white_check_mark: |
|       4.7.27       |       4.8.16       | :white_check_mark: |
|       4.7.27       |       4.8.12       | :white_check_mark: |
|       4.7.27       |       4.8.9        | :white_check_mark: |
|       4.7.27       |       4.8.8        | :white_check_mark: |

<!-- upgrade-paths:kubernetes-4.8:end -->

**4.7.x**

<!-- upgrade-paths:kubernetes-4.7:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.7.21       |       4.7.26       | :white_check_mark: |
|       4.7.20       |       4.7.26       | :white_check_mark: |
|       4.7.20       |       4.7.21       | :white_check_mark: |
|       4.7.16       |       4.7.26       | :white_check_mark: |
|       4.7.16       |       4.7.21       | :white_check_mark: |
|       4.7.16       |       4.7.20       | :white_check_mark: |
|       4.7.15       |       4.7.26       | :white_check_mark: |
|       4.7.15       |       4.7.21       | :white_check_mark: |
|       4.7.15       |       4.7.20       | :white_check_mark: |
|       4.7.3        |       4.7.26       | :white_check_mark: |
|       4.7.3        |       4.7.21       | :white_check_mark: |
|       4.7.3        |       4.7.20       | :white_check_mark: |
|       4.7.3        |       4.7.15       | :white_check_mark: |
|       4.6.41       |       4.7.26       | :white_check_mark: |
|       4.6.41       |       4.7.21       | :white_check_mark: |
|       4.6.41       |       4.7.20       | :white_check_mark: |
|       4.6.41       |       4.7.15       | :white_check_mark: |
|       4.6.41       |       4.7.3        | :white_check_mark: |

<!-- upgrade-paths:kubernetes-4.7:end -->

**4.6.x**

<!-- upgrade-paths:kubernetes-4.6:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.6.36       |       4.6.41       | :white_check_mark: |
|       4.6.32       |       4.6.41       | :white_check_mark: |
|       4.6.32       |       4.6.34       | :white_check_mark: |
|       4.6.32       |       4.6.33       | :white_check_mark: |
|       4.6.28       |       4.6.41       | :white_check_mark: |
|       4.6.28       |       4.6.34       | :white_check_mark: |
|       4.6.28       |       4.6.33       | :white_check_mark: |
|       4.6.28       |       4.6.32       | :white_check_mark: |
|       4.6.26       |       4.6.41       | :white_check_mark: |
|       4.6.26       |       4.6.34       | :white_check_mark: |
|       4.6.26       |       4.6.33       | :white_check_mark: |
|       4.6.26       |       4.6.32       | :white_check_mark: |
|       4.6.25       |       4.6.41       | :white_check_mark: |
|       4.6.25       |       4.6.34       | :white_check_mark: |
|       4.6.25       |       4.6.33       | :white_check_mark: |
|       4.6.25       |       4.6.32       | :white_check_mark: |
|       4.6.24       |       4.6.41       | :white_check_mark: |
|       4.6.24       |       4.6.34       | :white_check_mark: |
|       4.6.24       |       4.6.33       | :white_check_mark: |
|       4.6.24       |       4.6.32       | :white_check_mark: |
|       4.6.24       |       4.6.28       | :white_check_mark: |
|       4.6.24       |       4.6.27       | :white_check_mark: |
|       4.6.24       |       4.6.26       | :white_check_mark: |
|       4.6.24       |       4.6.25       | :white_check_mark: |
|       4.6.23       |       4.6.41       | :white_check_mark: |
|       4.6.23       |       4.6.34       | :white_check_mark: |
|       4.6.23       |       4.6.33       | :white_check_mark: |
|       4.6.23       |       4.6.32       | :white_check_mark: |
|       4.6.23       |       4.6.28       | :white_check_mark: |
|       4.6.23       |       4.6.27       | :white_check_mark: |
|       4.6.23       |       4.6.26       | :white_check_mark: |
|       4.6.23       |       4.6.25       | :white_check_mark: |
|       4.6.23       |       4.6.24       | :white_check_mark: |
|       4.6.18       |       4.6.41       | :white_check_mark: |
|       4.6.18       |       4.6.34       | :white_check_mark: |
|       4.6.18       |       4.6.33       | :white_check_mark: |
|       4.6.18       |       4.6.32       | :white_check_mark: |
|       4.6.18       |       4.6.28       | :white_check_mark: |
|       4.6.18       |       4.6.27       | :white_check_mark: |
|       4.6.18       |       4.6.26       | :white_check_mark: |
|       4.6.18       |       4.6.25       | :white_check_mark: |
|       4.6.18       |       4.6.24       | :white_check_mark: |
|       4.6.18       |       4.6.23       | :white_check_mark: |
|       4.6.13       |       4.6.41       | :white_check_mark: |
|       4.6.13       |       4.6.34       | :white_check_mark: |
|       4.6.13       |       4.6.33       | :white_check_mark: |
|       4.6.13       |       4.6.32       | :white_check_mark: |
|       4.6.13       |       4.6.28       | :white_check_mark: |
|       4.6.13       |       4.6.27       | :white_check_mark: |
|       4.6.13       |       4.6.26       | :white_check_mark: |
|       4.6.13       |       4.6.25       | :white_check_mark: |
|       4.6.13       |       4.6.24       | :white_check_mark: |
|       4.6.13       |       4.6.23       | :white_check_mark: |
|       4.6.13       |       4.6.18       | :white_check_mark: |
|       4.6.12       |       4.6.41       | :white_check_mark: |
|       4.6.12       |       4.6.34       | :white_check_mark: |
|       4.6.12       |       4.6.33       | :white_check_mark: |
|       4.6.12       |       4.6.32       | :white_check_mark: |
|       4.6.12       |       4.6.28       | :white_check_mark: |
|       4.6.12       |       4.6.27       | :white_check_mark: |
|       4.6.12       |       4.6.26       | :white_check_mark: |
|       4.6.12       |       4.6.25       | :white_check_mark: |
|       4.6.12       |       4.6.24       | :white_check_mark: |
|       4.6.12       |       4.6.23       | :white_check_mark: |
|       4.6.12       |       4.6.18       | :white_check_mark: |
|       4.6.12       |       4.6.13       | :white_check_mark: |
|       4.6.9        |       4.6.41       | :white_check_mark: |
|       4.6.9        |       4.6.34       | :white_check_mark: |
|       4.6.9        |       4.6.33       | :white_check_mark: |
|       4.6.9        |       4.6.32       | :white_check_mark: |
|       4.6.9        |       4.6.28       | :white_check_mark: |
|       4.6.9        |       4.6.27       | :white_check_mark: |
|       4.6.9        |       4.6.26       | :white_check_mark: |
|       4.6.9        |       4.6.25       | :white_check_mark: |
|       4.6.9        |       4.6.24       | :white_check_mark: |
|       4.6.9        |       4.6.23       | :white_check_mark: |
|       4.6.9        |       4.6.18       | :white_check_mark: |
|       4.6.9        |       4.6.13       | :white_check_mark: |
|       4.6.9        |       4.6.12       | :white_check_mark: |
|       4.6.8        |       4.6.41       | :white_check_mark: |
|       4.6.8        |       4.6.34       | :white_check_mark: |
|       4.6.8        |       4.6.33       | :white_check_mark: |
|       4.6.8        |       4.6.32       | :white_check_mark: |
|       4.6.8        |       4.6.28       | :white_check_mark: |
|       4.6.8        |       4.6.27       | :white_check_mark: |
|       4.6.8        |       4.6.26       | :white_check_mark: |
|       4.6.8        |       4.6.25       | :white_check_mark: |
|       4.6.8        |       4.6.24       | :white_check_mark: |
|       4.6.8        |       4.6.23       | :white_check_mark: |
|       4.6.8        |       4.6.18       | :white_check_mark: |
|       4.6.8        |       4.6.13       | :white_check_mark: |
|       4.6.8        |       4.6.12       | :white_check_mark: |
|       4.6.8        |       4.6.9        | :white_check_mark: |
|       4.6.7        |       4.6.41       | :white_check_mark: |
|       4.6.7        |       4.6.34       | :white_check_mark: |
|       4.6.7        |       4.6.33       | :white_check_mark: |
|       4.6.7        |       4.6.32       | :white_check_mark: |
|       4.6.7        |       4.6.28       | :white_check_mark: |
|       4.6.7        |       4.6.27       | :white_check_mark: |
|       4.6.7        |       4.6.26       | :white_check_mark: |
|       4.6.7        |       4.6.25       | :white_check_mark: |
|       4.6.7        |       4.6.24       | :white_check_mark: |
|       4.6.7        |       4.6.23       | :white_check_mark: |
|       4.6.7        |       4.6.18       | :white_check_mark: |
|       4.6.7        |       4.6.13       | :white_check_mark: |
|       4.6.7        |       4.6.12       | :white_check_mark: |
|       4.6.7        |       4.6.9        | :white_check_mark: |
|       4.6.7        |       4.6.8        | :white_check_mark: |
|       4.6.6        |       4.6.41       | :white_check_mark: |
|       4.6.6        |       4.6.34       | :white_check_mark: |
|       4.6.6        |       4.6.33       | :white_check_mark: |
|       4.6.6        |       4.6.32       | :white_check_mark: |
|       4.6.6        |       4.6.28       | :white_check_mark: |
|       4.6.6        |       4.6.27       | :white_check_mark: |
|       4.6.6        |       4.6.26       | :white_check_mark: |
|       4.6.6        |       4.6.25       | :white_check_mark: |
|       4.6.6        |       4.6.24       | :white_check_mark: |
|       4.6.6        |       4.6.23       | :white_check_mark: |
|       4.6.6        |       4.6.18       | :white_check_mark: |
|       4.6.6        |       4.6.13       | :white_check_mark: |
|       4.6.6        |       4.6.12       | :white_check_mark: |
|       4.6.6        |       4.6.9        | :white_check_mark: |
|       4.6.6        |       4.6.8        | :white_check_mark: |
|       4.6.6        |       4.6.7        | :white_check_mark: |
|       4.5.23       |       4.6.41       | :white_check_mark: |
|       4.5.23       |       4.6.34       | :white_check_mark: |
|       4.5.23       |       4.6.33       | :white_check_mark: |
|       4.5.23       |       4.6.32       | :white_check_mark: |
|       4.5.23       |       4.6.28       | :white_check_mark: |
|       4.5.23       |       4.6.27       | :white_check_mark: |
|       4.5.23       |       4.6.26       | :white_check_mark: |
|       4.5.23       |       4.6.25       | :white_check_mark: |
|       4.5.23       |       4.6.24       | :white_check_mark: |
|       4.5.23       |       4.6.23       | :white_check_mark: |
|       4.5.21       |       4.6.41       | :white_check_mark: |
|       4.5.21       |       4.6.34       | :white_check_mark: |
|       4.5.21       |       4.6.33       | :white_check_mark: |
|       4.5.21       |       4.6.32       | :white_check_mark: |
|       4.5.21       |       4.6.28       | :white_check_mark: |
|       4.5.21       |       4.6.27       | :white_check_mark: |
|       4.5.21       |       4.6.26       | :white_check_mark: |
|       4.5.21       |       4.6.25       | :white_check_mark: |
|       4.5.21       |       4.6.24       | :white_check_mark: |
|       4.5.21       |       4.6.23       | :white_check_mark: |
|       4.5.21       |       4.6.18       | :white_check_mark: |
|       4.5.21       |       4.6.13       | :white_check_mark: |
|       4.5.21       |       4.6.12       | :white_check_mark: |
|       4.5.21       |       4.6.9        | :white_check_mark: |
|       4.5.21       |       4.6.8        | :white_check_mark: |
|       4.5.21       |       4.6.7        | :white_check_mark: |
|       4.5.21       |       4.6.6        | :white_check_mark: |
|       4.5.20       |       4.6.41       | :white_check_mark: |
|       4.5.20       |       4.6.34       | :white_check_mark: |
|       4.5.20       |       4.6.33       | :white_check_mark: |
|       4.5.20       |       4.6.32       | :white_check_mark: |
|       4.5.20       |       4.6.28       | :white_check_mark: |
|       4.5.20       |       4.6.27       | :white_check_mark: |
|       4.5.20       |       4.6.26       | :white_check_mark: |
|       4.5.20       |       4.6.25       | :white_check_mark: |
|       4.5.20       |       4.6.24       | :white_check_mark: |
|       4.5.20       |       4.6.23       | :white_check_mark: |
|       4.5.20       |       4.6.18       | :white_check_mark: |
|       4.5.20       |       4.6.13       | :white_check_mark: |
|       4.5.20       |       4.6.12       | :white_check_mark: |
|       4.5.20       |       4.6.9        | :white_check_mark: |
|       4.5.20       |       4.6.8        | :white_check_mark: |
|       4.5.20       |       4.6.7        | :white_check_mark: |
|       4.5.20       |       4.6.6        | :white_check_mark: |
|       4.4.24       |       4.6.41       | :white_check_mark: |
|       4.4.24       |       4.6.34       | :white_check_mark: |
|       4.4.24       |       4.6.33       | :white_check_mark: |
|       4.4.24       |       4.6.32       | :white_check_mark: |
|       4.4.24       |       4.6.28       | :white_check_mark: |
|       4.4.24       |       4.6.27       | :white_check_mark: |
|       4.4.24       |       4.6.26       | :white_check_mark: |
|       4.4.24       |       4.6.25       | :white_check_mark: |
|       4.4.24       |       4.6.24       | :white_check_mark: |
|       4.4.24       |       4.6.23       | :white_check_mark: |

<!-- upgrade-paths:kubernetes-4.6:end -->

**4.5.x**

<!-- upgrade-paths:kubernetes-4.5:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.5.21       |       4.5.23       | :white_check_mark: |
|       4.5.20       |       4.5.23       | :white_check_mark: |
|       4.5.20       |       4.5.21       | :white_check_mark: |
|       4.5.15       |       4.5.23       | :white_check_mark: |
|       4.5.15       |       4.5.21       | :white_check_mark: |
|       4.5.15       |       4.5.20       | :white_check_mark: |
|       4.5.11       |       4.5.23       | :white_check_mark: |
|       4.5.11       |       4.5.21       | :white_check_mark: |
|       4.5.11       |       4.5.20       | :white_check_mark: |
|       4.5.11       |       4.5.15       | :white_check_mark: |
|       4.5.8        |       4.5.23       | :white_check_mark: |
|       4.5.8        |       4.5.21       | :white_check_mark: |
|       4.5.8        |       4.5.20       | :white_check_mark: |
|       4.5.8        |       4.5.15       | :white_check_mark: |
|       4.5.4        |       4.5.23       | :white_check_mark: |
|       4.5.4        |       4.5.21       | :white_check_mark: |
|       4.5.4        |       4.5.20       | :white_check_mark: |
|       4.5.4        |       4.5.15       | :white_check_mark: |
|       4.4.20       |       4.5.23       | :white_check_mark: |
|       4.4.20       |       4.5.21       | :white_check_mark: |
|       4.4.20       |       4.5.20       | :white_check_mark: |
|       4.4.20       |       4.5.15       | :white_check_mark: |

<!-- upgrade-paths:kubernetes-4.5:end -->

**4.4.x**

<!-- upgrade-paths:kubernetes-4.4:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.4.18       |       4.4.20       | :white_check_mark: |
|       4.4.14       |       4.4.20       | :white_check_mark: |
|       4.4.11       |       4.4.20       | :white_check_mark: |
|       4.4.6        |       4.4.20       | :white_check_mark: |
|       4.3.6        |       4.4.20       | :white_check_mark: |
|       4.4.14       |       4.4.18       | :white_check_mark: |
|       4.4.11       |       4.4.18       | :white_check_mark: |
|       4.4.6        |       4.4.18       | :white_check_mark: |
|       4.3.6        |       4.4.18       | :white_check_mark: |
|       4.4.11       |       4.4.14       | :white_check_mark: |
|       4.4.6        |       4.4.14       | :white_check_mark: |
|       4.3.6        |       4.4.14       | :white_check_mark: |
|       4.4.6        |       4.4.11       | :white_check_mark: |
|       4.3.6        |       4.4.11       | :white_check_mark: |
|       4.3.6        |       4.4.6        | :white_check_mark: |

<!-- upgrade-paths:kubernetes-4.4:end -->

**4.3.x and Prior**

<!-- upgrade-paths:kubernetes-prior:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.2.13       |       4.3.6        | :white_check_mark: |
|       4.2.7        |       4.2.13       | :white_check_mark: |
|       4.1.x        |       4.3.6        |        :x:         |
|       4.1.12       |       4.2.7        | :white_check_mark: |
|       4.1.7        |       4.2.7        | :white_check_mark: |

<!-- upgrade-paths:kubernetes-prior:end -->

</TabItem>

<TabItem value="management-appliance" label="VerteX Management Appliance" >

:::preview

:::

**4.10**

<!-- upgrade-paths:appliance-4.10:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.9.68       |      4.10.58       | :white_check_mark: |
|       4.9.68       |      4.10.48       | :white_check_mark: |
|       4.9.68       |      4.10.45       | :white_check_mark: |
|       4.9.68       |      4.10.44       | :white_check_mark: |
|       4.9.64       |      4.10.58       | :white_check_mark: |
|       4.9.64       |      4.10.48       | :white_check_mark: |
|       4.9.64       |      4.10.45       | :white_check_mark: |
|       4.9.64       |      4.10.44       | :white_check_mark: |
|       4.9.64       |      4.10.33       | :white_check_mark: |
|       4.9.63       |      4.10.58       | :white_check_mark: |
|       4.9.63       |      4.10.48       | :white_check_mark: |
|       4.9.63       |      4.10.45       | :white_check_mark: |
|       4.9.63       |      4.10.44       | :white_check_mark: |
|       4.9.63       |      4.10.33       | :white_check_mark: |
|       4.9.63       |      4.10.27       | :white_check_mark: |
|       4.9.63       |      4.10.25       | :white_check_mark: |
|       4.9.60       |      4.10.58       | :white_check_mark: |
|       4.9.60       |      4.10.48       | :white_check_mark: |
|       4.9.60       |      4.10.45       | :white_check_mark: |
|       4.9.60       |      4.10.44       | :white_check_mark: |
|       4.9.60       |      4.10.33       | :white_check_mark: |
|       4.9.60       |      4.10.27       | :white_check_mark: |
|       4.9.60       |      4.10.25       | :white_check_mark: |
|       4.9.59       |      4.10.58       | :white_check_mark: |
|       4.9.59       |      4.10.48       | :white_check_mark: |
|       4.9.59       |      4.10.45       | :white_check_mark: |
|       4.9.59       |      4.10.44       | :white_check_mark: |
|       4.9.59       |      4.10.33       | :white_check_mark: |
|       4.9.59       |      4.10.27       | :white_check_mark: |
|       4.9.59       |      4.10.25       | :white_check_mark: |
|       4.9.59       |      4.10.17       | :white_check_mark: |
|       4.9.51       |      4.10.58       | :white_check_mark: |
|       4.9.51       |      4.10.48       | :white_check_mark: |
|       4.9.51       |      4.10.45       | :white_check_mark: |
|       4.9.51       |      4.10.44       | :white_check_mark: |
|       4.9.51       |      4.10.33       | :white_check_mark: |
|       4.9.51       |      4.10.27       | :white_check_mark: |
|       4.9.51       |      4.10.25       | :white_check_mark: |
|       4.9.51       |      4.10.17       | :white_check_mark: |
|       4.9.51       |      4.10.16       | :white_check_mark: |
|       4.9.51       |      4.10.14       | :white_check_mark: |

<!-- upgrade-paths:appliance-4.10:end -->

**4.9**

<!-- upgrade-paths:appliance-4.9:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.9.14       |       4.9.63       | :white_check_mark: |
|       4.9.14       |       4.9.60       | :white_check_mark: |
|       4.9.14       |       4.9.51       | :white_check_mark: |
|       4.9.14       |       4.9.46       | :white_check_mark: |
|       4.9.14       |       4.9.44       | :white_check_mark: |
|       4.9.14       |       4.9.38       | :white_check_mark: |
|       4.9.14       |       4.9.24       | :white_check_mark: |
|       4.8.71       |       4.9.63       | :white_check_mark: |
|       4.8.71       |       4.9.62       | :white_check_mark: |
|       4.8.62       |       4.9.63       | :white_check_mark: |
|       4.8.62       |       4.9.60       | :white_check_mark: |
|       4.8.62       |       4.9.51       | :white_check_mark: |
|       4.8.62       |       4.9.46       | :white_check_mark: |
|       4.8.62       |       4.9.44       | :white_check_mark: |
|       4.8.62       |       4.9.38       | :white_check_mark: |
|       4.8.62       |       4.9.24       | :white_check_mark: |
|       4.8.62       |       4.9.14       | :white_check_mark: |
|       4.8.62       |       4.9.5        | :white_check_mark: |
|       4.8.61       |       4.9.63       | :white_check_mark: |
|       4.8.61       |       4.9.60       | :white_check_mark: |
|       4.8.61       |       4.9.51       | :white_check_mark: |
|       4.8.61       |       4.9.46       | :white_check_mark: |
|       4.8.61       |       4.9.44       | :white_check_mark: |
|       4.8.61       |       4.9.38       | :white_check_mark: |
|       4.8.61       |       4.9.24       | :white_check_mark: |
|       4.8.61       |       4.9.14       | :white_check_mark: |
|       4.8.61       |       4.9.5        | :white_check_mark: |
|       4.8.56       |       4.9.63       | :white_check_mark: |
|       4.8.56       |       4.9.60       | :white_check_mark: |
|       4.8.56       |       4.9.51       | :white_check_mark: |
|       4.8.56       |       4.9.46       | :white_check_mark: |
|       4.8.56       |       4.9.44       | :white_check_mark: |
|       4.8.56       |       4.9.38       | :white_check_mark: |
|       4.8.56       |       4.9.24       | :white_check_mark: |
|       4.8.56       |       4.9.14       | :white_check_mark: |
|       4.8.56       |       4.9.5        | :white_check_mark: |
|       4.8.52       |       4.9.63       | :white_check_mark: |
|       4.8.52       |       4.9.60       | :white_check_mark: |
|       4.8.52       |       4.9.51       | :white_check_mark: |
|       4.8.52       |       4.9.46       | :white_check_mark: |
|       4.8.52       |       4.9.44       | :white_check_mark: |
|       4.8.52       |       4.9.38       | :white_check_mark: |
|       4.8.52       |       4.9.24       | :white_check_mark: |
|       4.8.52       |       4.9.14       | :white_check_mark: |
|       4.8.52       |       4.9.5        | :white_check_mark: |
|       4.8.12       |       4.9.5        | :white_check_mark: |
|       4.8.8        |       4.9.5        | :white_check_mark: |

<!-- upgrade-paths:appliance-4.9:end -->

**4.8**

<!-- upgrade-paths:appliance-4.8:start -->

| **Source Version** | **Target Version** |    **Support**     |
| :----------------: | :----------------: | :----------------: |
|       4.8.12       |       4.8.71       | :white_check_mark: |
|       4.8.12       |       4.8.70       | :white_check_mark: |
|       4.8.12       |       4.8.69       | :white_check_mark: |
|       4.8.12       |       4.8.51       | :white_check_mark: |
|       4.8.12       |       4.8.37       | :white_check_mark: |
|       4.8.12       |       4.8.33       | :white_check_mark: |
|       4.8.12       |       4.8.25       | :white_check_mark: |
|       4.8.12       |       4.8.23       | :white_check_mark: |
|       4.8.12       |       4.8.21       | :white_check_mark: |
|       4.8.8        |       4.8.71       | :white_check_mark: |
|       4.8.8        |       4.8.70       | :white_check_mark: |
|       4.8.8        |       4.8.69       | :white_check_mark: |
|       4.8.8        |       4.8.51       | :white_check_mark: |
|       4.8.8        |       4.8.47       | :white_check_mark: |
|       4.8.8        |       4.8.37       | :white_check_mark: |
|       4.8.8        |       4.8.33       | :white_check_mark: |
|       4.8.8        |       4.8.25       | :white_check_mark: |
|       4.8.8        |       4.8.23       | :white_check_mark: |
|       4.8.8        |       4.8.21       | :white_check_mark: |
|       4.8.8        |       4.8.12       | :white_check_mark: |
|       4.7.29       |       4.8.71       | :white_check_mark: |
|       4.7.29       |       4.8.70       | :white_check_mark: |
|       4.7.29       |       4.8.69       | :white_check_mark: |
|       4.7.29       |       4.8.51       | :white_check_mark: |
|       4.7.29       |       4.8.47       | :white_check_mark: |
|       4.7.29       |       4.8.37       | :white_check_mark: |
|       4.7.29       |       4.8.33       | :white_check_mark: |
|       4.7.29       |       4.8.25       | :white_check_mark: |
|       4.7.29       |       4.8.23       | :white_check_mark: |
|       4.7.29       |       4.8.21       | :white_check_mark: |
|       4.7.29       |       4.8.12       | :white_check_mark: |
|       4.7.29       |       4.8.8        | :white_check_mark: |
|       4.7.27       |       4.8.47       | :white_check_mark: |
|       4.7.27       |       4.8.37       | :white_check_mark: |
|       4.7.27       |       4.8.33       | :white_check_mark: |
|       4.7.27       |       4.8.25       | :white_check_mark: |
|       4.7.27       |       4.8.23       | :white_check_mark: |
|       4.7.27       |       4.8.21       | :white_check_mark: |
|       4.7.27       |       4.8.12       | :white_check_mark: |
|       4.7.27       |       4.8.8        | :white_check_mark: |

<!-- upgrade-paths:appliance-4.8:end -->

**4.7**

<!-- upgrade-paths:appliance-4.7:start -->

| **Source Version** | **Target Version** | **Support** |
| :----------------: | :----------------: | :---------: |
|       4.7.3        |       4.7.15       |     :x:     |

<!-- upgrade-paths:appliance-4.7:end -->

</TabItem>

</Tabs>

## Upgrade Guides

Refer to the respective guide for guidance on upgrading your self-hosted Palette VerteX instance.

- [Upgrade Notes](upgrade-notes.md)
- [Non-Airgap VMware](upgrade-vmware/non-airgap.md)
- [Airgap VMware](upgrade-vmware/airgap.md)
- [Non-Airgap Kubernetes](upgrade-k8s/non-airgap.md)
- [Airgap Kubernetes](upgrade-k8s/airgap.md)
- [VerteX Management Appliance](vertex-management-appliance.md)
