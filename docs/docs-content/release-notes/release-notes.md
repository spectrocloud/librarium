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

## December 24, 2026 - Release 4.8.76

<!-- PATCH RELEASE TICKET: DOC-3651 -->
<!-- PATCH RELEASE VERSION: 4.8.76 -->
<!-- PATCH RELEASE CANDIDATES: PEM-12995 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12995 -->

- Applied security fixes to improve the platform's security posture.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.8.76 Palette release is 4.8.35.

:::

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.8.76 Palette release is
4.8.25. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## November 23, 2026 - Release 4.8.75

<!-- PATCH RELEASE TICKET: DOC-3435 -->
<!-- PATCH RELEASE VERSION: 4.8.75 -->
<!-- PATCH RELEASE CANDIDATES: PEM-12542 PE-10196 PCP-8006 PCP-7965 PCP-7963 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12542 -->

- Applied security fixes to improve the platform's security posture.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCP-7963 -->

- Fixed an issue that caused the Palette agent on a workload cluster to delete and recreate the namespaces that Palette
  created through
  [cluster Role-Based Access Control (RBAC) settings](../clusters/cluster-management/namespace-management.md) or a
  workspace. This occurred when the Palette management plane briefly lost access to its database, and the recreated
  namespaces were empty.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7965 -->

- Fixed an issue where the Palette agent could delete a Role-Based Access Control (RBAC) managed namespace during a
  reconciliation cycle when a transient Kubernetes API error occurred, which briefly disrupted the workloads in that
  namespace.

<!-- https://spectrocloud.atlassian.net/browse/PE-10196 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-8006 -->

- Fixed an issue that caused the Kubelet to fail to start on [Edge](../clusters/edge/edge.md) control plane nodes that
  use <VersionedLink text="Palette eXtended Kubernetes - Edge (PXK-E)" url="/integrations/packs/?pack=edge-k8s" /> after
  a node ran for more than one year without a reboot or an upgrade. When the Kubelet restarted (for example, during a
  [certificate renewal](../clusters/edge/cluster-management/certificate-renewal.md)), it failed with the error
  `part of the existing bootstrap client certificate in /etc/kubernetes/kubelet.conf is expired`, and the node became
  `NotReady`.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.8.75 Palette release is 4.8.34.

:::

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.8.75 Palette release is
4.8.24. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## November 2, 2026 - Release 4.8.74

<!-- PATCH RELEASE TICKET: DOC-3359 -->
<!-- PATCH RELEASE VERSION: 4.8.74 -->
<!-- PATCH RELEASE CANDIDATES: PE-9922 PEM-12395 -->

### Improvements

<!-- vale Vale.Spelling = NO -->

<!-- https://spectrocloud.atlassian.net/browse/PEM-12395 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9922 -->

- Applied fixes for CVE-2026-111943, the eMudhra certificate authority (CA) compromise. Provider images and Edge
  installer ISOs that you build with CanvOS 4.8.32 or later no longer trust the affected root certificates. Refer to
  [Security Advisory 024](../security-bulletins/security-advisories/security-advisories.md#security-advisory-024---emudhra-certificate-authority-compromise-tls-trust-store-exposure)
  for the affected deployments and recommended actions. Appliance mode Edge hosts that run Ubuntu, SUSE Linux Enterprise
  Micro, Red Hat Enterprise Linux, or Rocky Linux and use images built with an earlier CanvOS version can use the
  workaround in
  [Troubleshooting - Edge](../troubleshooting/edge/edge.md#scenario---appliance-mode-edge-hosts-trust-compromised-emudhra-certificate-authorities).

<!-- vale Vale.Spelling = YES -->

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.8.74 Palette release is 4.8.32.

:::

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.8.74 Palette release is
4.8.23. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## October 16, 2026 - Release 4.8.72

<!-- PATCH RELEASE TICKET: DOC-3302 -->
<!-- PATCH RELEASE VERSION: 4.8.72 -->
<!-- PATCH RELEASE CANDIDATES: PEM-12273 PEM-12186 PEM-12195 PEM-12104 PCP-7754 PE-9813 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12273 -->

- Strengthened the authorization checks on the Edge host APIs. Palette now verifies permissions against the specific
  Edge host in each request. If you call these APIs from scripts or automation, review the following changes in
  behavior.

  - Registration requests to `POST /v1/edgehosts/register` must include a registration token in the `hostAuthToken`
    field for every Edge host type, including when you re-register an existing Edge host. Requests without a token fail
    with the error `Parameter 'hostAuthToken' should not be empty`. Include a
    [registration token](../clusters/edge/site-deployment/site-installation/create-registration-token.md) associated
    with the Edge host's project in the request.

  - System-scope roles no longer grant Edge host permissions. Use a project-scope role that includes the required
    `edgeHost` permissions instead.

  - Updating the pairing key with `PATCH /v1/edgehosts/{uid}/hostPairingKey` or the checksum with
    `PATCH /v1/edgehosts/{uid}/hostCheckSum` requires the `edgeHost.update` permission on the Edge host in its project.
    The Tenant Admin role alone no longer grants this access outside the Edge host's project context.

  - Resetting an Edge host with `PUT /v1/edgehosts/{uid}/reset` requires the `edgeHost.get` permission on the Edge host,
    as well as the existing cluster permission.

  - `GET /v1/edgehosts/{uid}` now returns a masked value for the temporary SSH user's key in the `sshKey` field. Remote
    Shell sessions that you open in Palette are not affected.

  Edge hosts that register with a valid registration token are not affected. Apart from the masked `sshKey` value, users
  with the Project Admin, Project Editor, or Tenant Admin role who work in the Edge host's project are also not
  affected. For more information, refer to
  [Edge Host Registration](../clusters/edge/site-deployment/site-installation/edge-host-registration.md).

<!-- https://spectrocloud.atlassian.net/browse/PEM-12195 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12186 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12104 -->

- Applied security fixes to improve the platform's security posture.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCP-7754 -->

- Fixed an issue that caused Palette to unexpectedly
  [repave](../clusters/cluster-management/node-pool.md#repave-behavior-and-configuration) all control plane nodes after
  a cluster change that should not trigger a repave. This affected clusters first deployed with Palette 4.7 or earlier
  whose Palette agent was upgraded to version 4.8 or later. The agent upgrade itself did not trigger the repave.
  Instead, the repave started with the next cluster change, such as updating `clientConfig.oidc-client-secret` in the
  Kubernetes pack values. With this fix, these changes no longer repave control plane nodes.

<!-- https://spectrocloud.atlassian.net/browse/PE-9813 -->

- Fixed an issue that prevented automatic and manual
  [certificate renewal](../clusters/edge/cluster-management/certificate-renewal.md) on Edge clusters when any aggregated
  `APIService` in the cluster was unavailable, for example, when `metrics-server` was not ready or an `APIService`
  remained after uninstalling an add-on such as `prometheus-adapter`. Renewal failed with the error
  `unable to retrieve the complete list of server APIs`, and the certificates were not renewed.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.8.72 Palette release is 4.8.31.

:::

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.8.72 Palette release is
4.8.22. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## October 15, 2026 - Release 4.8.71

<!-- PATCH RELEASE TICKET: DOC-3277 -->
<!-- PATCH RELEASE VERSION: 4.8.71 -->
<!-- PATCH RELEASE CANDIDATES: PEM-12216 PEM-12214 PEM-12182 PEM-12180 PEM-12178 -->

### Breaking Changes {#breaking-changes-4-8-71}

<!-- https://spectrocloud.atlassian.net/browse/PEM-12182 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12226 -->

- To improve security, virtual machine operations now also require the `cluster.get` permission on the cluster that
  hosts the virtual machine (`virtualCluster.get` for virtual clusters). Users who have a virtual machine role, such as
  Virtual Machine Power User or Virtual Machine User, but no role that includes `cluster.get` in the cluster's project
  can no longer view or manage the virtual machines on that cluster. Assign these users the Cluster Viewer role, or a
  custom role that includes `cluster.get`, in the cluster's project. Refer to
  [VM User Roles and Permissions](../vm-management/rbac/vm-roles-permissions.md) for more information.

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12216 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12214 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12182 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12180 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12178 -->

- Applied security fixes to improve the platform's security posture.

## October 4, 2026 - Release 4.8.70

<!-- PATCH RELEASE TICKET: DOC-3269 -->
<!-- PATCH RELEASE VERSION: 4.8.70 -->
<!-- PATCH RELEASE CANDIDATES: PEM-12172 PEM-12170 PEM-12164 PEM-12156 PEM-12154 PEM-12144 PEM-12032 -->

### Breaking Changes {#breaking-changes-4-8-70}

<!-- https://spectrocloud.atlassian.net/browse/PEM-12032 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3230 -->

- Palette now validates the callback URL on every authentication request when it acts as an identity provider (IdP).
  Earlier releases accepted any callback URL. A tenant admin must register callback URLs that Palette does not allow by
  default. Authentication that succeeded before the upgrade fails until a tenant admin registers the callback URL, with
  some exceptions.

  You do not need to register the callback URLs after upgrade in the following situations.

  - The callback URL is on your Palette domain.
  - The callback URL is on the local machine, such as `localhost` or `127.0.0.1`.
  - The callback URL belongs to a Virtual Machine Orchestrator or VM Migration Assistant cluster that exists at the time
    of the upgrade with its address set to a literal value or a variable.

    Palette registers the Virtual Machine Orchestrator and VM Migration Assistant callback URLs automatically at
    upgrade, including an address set with a variable. However, Palette cannot resolve an address set with a
    [macro](../clusters/cluster-management/macros.md), so sign-in to those clusters fails until a tenant admin registers
    the address. If you change a cluster's callback URL after the upgrade, you must register the new value.

  For more information, refer to
  [Register OIDC Callback URLs](../user-management/saml-sso/register-oidc-callback-urls.md).

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12172 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12170 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12164 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12156 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12154 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12144 -->

- Applied security fixes to improve the platform's security posture.

## September 25, 2026 - Release 4.8.69

<!-- PATCH RELEASE TICKET: DOC-3233 -->
<!-- PATCH RELEASE VERSION: 4.8.69 -->
<!-- PATCH RELEASE CANDIDATES: PLT-2449 PLT-2455 PS-2898 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PS-2898 -->

- Applied security fixes to improve the platform's security posture.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2449 -->

- Fixed an issue where the Palette CLI configuration wizard displayed debug messages during VMware Private Cloud Gateway
  deployment.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2455 -->

- Fixed an issue where the Palette CLI `login` command rejected valid API keys and reported
  `Invalid Spectro Cloud credentials`.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.8.69 Palette release is 4.8.30.

:::

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.8.69 Palette release is
4.8.21. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## September 22, 2026 - Release 4.8.67

<!-- PATCH RELEASE TICKET: DOC-3222 -->
<!-- PATCH RELEASE VERSION: 4.8.67 -->
<!-- PATCH RELEASE CANDIDATES: PEM-11964 PEM-11854 PE-9515 PLT-2430 PCOM-1124 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-11964 -->

- Applied security fixes to improve the platform security posture.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11854 -->

- Improved Palette Management maintenance and stability updates for this release.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-9515 -->

- Fixed an issue where the Edge operator failed to sync informer caches and prevented CNI deployment during agent-mode
  bootstrap.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2430 -->

- Fixed an issue where the Palette CLI `login` command misreported a request failure as
  `Invalid Spectro Cloud credentials` and returned a success exit code, which allowed scripted logins to continue
  without a valid session.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1124 -->

- Fixed an issue where an airgap Enterprise Cluster install failed because a generated manifest referenced container
  image tags that were not included in the airgap bundle.

## August 6, 2026 - Release 4.8.62

<!-- PATCH RELEASE TICKET: DOC-3188 -->
<!-- PATCH RELEASE VERSION: 4.8.62 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-11193 -->

- Updated the base Nginx image to version 1.30.2.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-9011 -->

- Fixed an issue where forced recovery upgrades triggered an unexpected version upgrade instead of remaining on the
  running Stylus version.

## July 6, 2026 - Release 4.8.61

<!-- PATCH RELEASE TICKET: DOC-2958 -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-9004 -->

- Fixed an issue where upgrading Palette could also upgrade the Edge host agent on some nodes of a multi-node cluster
  even when [agent upgrades](../clusters/cluster-management/platform-settings/pause-platform-upgrades.md) were paused,
  leaving the cluster with mismatched agent versions across nodes and causing continuous pod restarts.

## June 11, 2026 - Release 4.8.60

<!-- PATCH RELEASE TICKET: DOC-2888 -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-8841 -->

- Fixed an issue that prevented [Edge hosts](../clusters/edge/edge.md) from upgrading the Stylus agent version after
  initial deployment.

<!-- https://spectrocloud.atlassian.net/browse/PE-8854 -->

- Fixed an authentication bypass vulnerability in the Edge
  [upload content bundles](../clusters/edge/local-ui/cluster-management/upload-content-bundle.md) operation that allowed
  unauthenticated requests to upload arbitrary files to the edge node's content directory.

<!-- https://spectrocloud.atlassian.net/browse/PE-8860 -->

- Fixed an issue that caused the `debug/pprof` profiling interface to be unintentionally exposed on ports `9443`,
  `7443`, and `5082`.

<!-- https://spectrocloud.atlassian.net/browse/PE-8862 -->

- Fixed an issue that caused the [two-node](../clusters/edge/architecture/two-node.md) liveness server to expose the
  database password endpoint without authentication, TLS, or access controls.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11050 -->

- Fixed manifest APIs to require authentication, preventing unauthenticated access to manifest endpoints.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11123 -->

- The help links on the Palette home page now correctly point to the
  [Spectro Cloud Support portal](https://spectrocloud.atlassian.net/servicedesk/customer/portal/6).

## June 8, 2026 - Release 4.8.58

### Breaking Changes {#breaking-changes-4-8-x}

<!-- https://spectrocloud.atlassian.net/browse/PEM-10828 -->

- Authentication is now required for the following [Palette API](/api/introduction/) endpoints, which are used for
  [imported clusters](../clusters/imported-clusters/imported-clusters.md) and
  [Private Cloud Gateways (PCGs)](../clusters/pcg/pcg.md).

  | **Endpoint**                                | **Required Permissions**                                                                     |
  | ------------------------------------------- | -------------------------------------------------------------------------------------------- |
  | `/cluster/{uid}/manifest`                   | `cluster.delete` permission                                                                  |
  | `/v1/pcg/{uid}/services/ally/manifest`      | [Tenant Admin](../user-management/palette-rbac/tenant-scope-roles-permissions.md#admin) role |
  | `/v1/pcg/{uid}/services/jet/manifest`       | [Tenant Admin](../user-management/palette-rbac/tenant-scope-roles-permissions.md#admin) role |
  | `/v1/spectroclusters/{uid}/import/manifest` | `cluster.delete` permission                                                                  |

  This change does _not_ affect existing imported clusters and PCGs; it affects _new_ cluster import and PCG workflows,
  as well as any automation that retrieves manifests from the affected endpoints. As a result, the process of
  [importing clusters](../clusters/imported-clusters/cluster-import.md) and
  [creating PCGs on existing Kubernetes clusters](../clusters/pcg/deploy-pcg-k8s.md) has been updated, requiring the
  manifests to be downloaded locally before being applied.

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-10734 -->

- Several Palette images were rebuilt to ensure their dependencies have the latest security fixes.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-11046 -->

- Fixed an issue that caused custom Transport Layer Security (TLS) certificate loss when upgrading IP-based
  [self-hosted Palette](../enterprise-version/enterprise-version.md) and [Palette VerteX](../vertex/vertex.md)
  environments installed using the
  [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md),
  [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md), or
  [Helm charts](../enterprise-version/install-palette/install-on-kubernetes/install-on-kubernetes.md). We recommend
  customers upgrading to any Palette version between 4.8.47 - 4.9.14 back up their custom certificates prior to
  initiating the upgrade. Refer to
  [Scenario - Custom Certificate Handling During Upgrade](../troubleshooting/palette-upgrade.md#scenario---custom-certificate-replaced-after-upgrade)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-8769 -->

- Fixed an issue that caused `stylus-webhook` pod mutation operations to stall jobs indefinitely after completion.

<!-- https://spectrocloud.atlassian.net/browse/PE-8690 -->

- Fixed an issue that caused the `cert-renewal` to fail to be triggered when
  [local Edge clusters](../clusters/edge/edge-native-lifecycle.md#local-clusters) are restarted.

## May 26, 2026 - Release 4.8.56

<!-- PATCH RELEASE TICKET: DOC-2826 -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-8626 -->

- Fixed an issue where Kubernetes and [kube-vip](https://kube-vip.io/) continue running with stale certificates after a
  certificate renewal.

<!-- https://spectrocloud.atlassian.net/browse/PCP-6716 -->

- Fixed multiple issues that caused [MAAS LXD VMs](../clusters/data-center/maas/create-manage-maas-lxd-clusters.md) to
  be assigned to the wrong subnet, incorrectly placed in the same host, or have their storage incorrectly allocated.

<!-- https://spectrocloud.atlassian.net/browse/PE-8681 -->

- Fixed an issue that caused the password age field to be incorrectly preserved after the
  [Local UI](../clusters/edge/local-ui/local-ui.md) password is updated.

## May 11, 2026 - Release 4.8.54

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-8589 -->

- Fixed an issue that caused Palette to register `429` rate limit errors due to excessive calls on the `/v1/edgehosts`
  [API endpoint](/api/category/palette-api-v1/).

<!-- https://spectrocloud.atlassian.net/browse/PEM-10605 -->

- The dependencies of the `imageswap` Palette image were updated to the latest versions, ensuring that it has the latest
  security patches.

<!-- https://spectrocloud.atlassian.net/browse/PCP-6564 -->
<!-- prettier-ignore-start -->

- Fixed an issue that caused Azure IaaS clusters using <VersionedLink text="Palette eXtended Kubernetes (PXK)" url="/integrations/packs/?pack=kubernetes" /> version 1.32.13 or earlier to get stuck when upgrading to a PXK version in 1.33.x series.

<!-- https://spectrocloud.atlassian.net/browse/PE-8590 -->

- Fixed an issue that prevented Edge hosts using <VersionedLink text="Palette eXtended Kubernetes Edge (PXK-E)" url="/integrations/packs/?pack=edge-k8s" /> from upgrading from version 1.34.5 to version 1.35.2 due to `content.sh` failing silently with exit code `127`.

<!-- https://spectrocloud.atlassian.net/browse/PE-8591 -->

- Fixed an issue that prevented Edge hosts using <VersionedLink text="Palette Optimized Canonical" url="/integrations/packs/?pack=edge-canonical" /> from upgrading due to stale revision files in the persistent `OverlayFS` layer.

<!-- https://spectrocloud.atlassian.net/browse/PE-8606 -->

- Fixed an issue that caused Edge hosts using <VersionedLink text="Palette eXtended Kubernetes Edge (PXK-E)" url="/integrations/packs/?pack=edge-k8s" /> to become inaccessible after certificate renewal.

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PEM-10656 -->

- Fixed an issue that prevented clusters from being deployed when gRPC Remote Procedure Call (gRPC) ports are blocked
  due to firewall policies, and WebSocket is used as a fallback.

<!-- https://spectrocloud.atlassian.net/browse/PEM-10763 -->

- The dependencies of the `mongodb-enterprise-server` Palette image were updated to the latest versions, ensuring that
  it has the latest security patches.

## April 28, 2026 - Release 4.8.52

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-10545 -->

- Fixed an issue that caused [Palette API](/api/category/palette-api-v1/) calls related to packs, registries, and
  cluster profiles to fail with Error 500 when response bodies exceed the configured size.

## April 24, 2026 - Component Updates {#component-updates-2026-17}

The following components have been updated for Palette version 4.8.6 - 4.8.51.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio.md)                                                                | 4.8.11  |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.28.6  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.28.6  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.8.52  |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.8.52  |

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PLT-2182 -->

- The
  [`spectrocloud_cluster_eks` Terraform resource](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_eks)
  now provides validation for the `count`, `min`, and `max` fields. When autoscaling is enabled by setting `min` and
  `max` to positive values, `count` must be equal to `min`.

### Packs

<!-- https://spectrocloud.atlassian.net/browse/PAC-3788 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3950 -->

| Pack Name                    | Layer      | Non-FIPS           | FIPS | New Version |
| ---------------------------- | ---------- | ------------------ | ---- | ----------- |
| Amazon EBS CSI               | CSI        | :white_check_mark: | :x:  | 1.58.0      |
| Amazon EFS                   | CSI        | :white_check_mark: | :x:  | 3.0.0       |
| Argo CD                      | Add-on     | :white_check_mark: | :x:  | 9.5.0       |
| AWS Application Loadbalancer | Add-on     | :white_check_mark: | :x:  | 3.2.1       |
| Calico                       | CNI        | :white_check_mark: | :x:  | 3.31.5      |
| Cilium Tetragon              | Add-on     | :white_check_mark: | :x:  | 1.6.1       |
| GCE Persistent Disk CSI      | CSI        | :white_check_mark: | :x:  | 1.25.1      |
| Karpenter                    | Add-on     | :white_check_mark: | :x:  | 1.11.1      |
| Kong                         | Add-on     | :white_check_mark: | :x:  | 3.2.0       |
| Reloader                     | Add-on     | :white_check_mark: | :x:  | 2.2.11      |
| Rook Ceph                    | CSI        | :white_check_mark: | :x:  | 1.19.4      |
| RKE2                         | Kubernetes | :white_check_mark: | :x:  | 1.34.5      |

## April 17, 2026 - Component Updates {#component-updates-2026-16}

The following components have been updated for Palette version 4.8.6 - 4.8.51.

| Component                                                                                             | Version |
| ----------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio.md)                                                    | 4.8.10  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) | 4.8.51  |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)        | 4.8.51  |

### Packs

<!-- https://spectrocloud.atlassian.net/browse/PAC-3788 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3928-->

| Pack Name            | Layer      | Non-FIPS           | FIPS               | New Version |
| -------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Amazon EBS CSI       | CSI        | :x:                | :white_check_mark: | 1.57.1      |
| Falco                | Add-on     | :white_check_mark: | :x:                | 6.3.0       |
| Harbor               | Add-on     | :white_check_mark: | :x:                | 1.18.3-rev1 |
| Kgateway             | Add-on     | :white_check_mark: | :x:                | 2.2.2       |
| Postgres (Canonical) | Add-on     | :white_check_mark: | :x:                | 1.29.0      |
| Prometheus Agent     | Add-on     | :white_check_mark: | :x:                | 28.14.1     |
| Prometheus Operator  | Add-on     | :white_check_mark: | :x:                | 82.14.1     |
| RKE2                 | Kubernetes | :white_check_mark: | :x:                | 1.32.13     |
| RKE2                 | Kubernetes | :white_check_mark: | :x:                | 1.32.9      |
| OpenTelemetry        | Add-on     | :white_check_mark: | :x:                | 0.148.0     |
| Open Observe         | Add-on     | :white_check_mark: | :x:                | 0.70.1      |
| Traefik              | Add-on     | :white_check_mark: | :x:                | 39.0.7      |
| Traefik              | Add-on     | :white_check_mark: | :x:                | 36.3.0      |

#### Pack Notes

<!-- prettier-ignore-start -->

The following community packs have been released:

- <VersionedLink text="Fluentbit" url="/integrations/packs/?pack=fluentbit" /> version 5.0.0

The following packs are now removed:

- <VersionedLink text="CentOS (AWS)" url="/integrations/packs/?pack=centos-aws" /> version 7.7
- <VersionedLink text="CentOS (Azure)" url="/integrations/packs/?pack=centos-azure" /> version 7.7
- <VersionedLink text="CentOS (GCP)" url="/integrations/packs/?pack=centos-gcp" /> version 7.7
- <VersionedLink text="CentOS (vSphere)" url="/integrations/packs/?pack=centos-vsphere" /> version 7.7
- <VersionedLink text="CentOS (GCP)" url="/integrations/packs/?pack=centos-gcp" /> version 8.0

<!-- prettier-ignore-end -->

## April 15, 2026 - Release 4.8.51

The following component updates are applicable to this release:

- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-10355 -->

- The Palette Nginx ingress controller has been updated to version 1.13.9 to address
  [CVE-2026-4342](https://github.com/kubernetes/kubernetes/issues/137893). Refer to
  [Security Advisory 012 - Nginx Ingress Comment-Based Configuration Injection Vulnerability](../security-bulletins/security-advisories/security-advisories.md#security-advisory-012---nginx-ingress-comment-based-configuration-injection-vulnerability)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PCP-6412 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-6424 -->

- [Azure AKS clusters](../clusters/public-cloud/azure/aks.md) now support
  [Azure RBAC](https://learn.microsoft.com/en-us/azure/role-based-access-control/overview) for Kubernetes authorization.
  Refer to the [Deploy an Azure AKS Cluster](../clusters/public-cloud/azure/aks.md#deploy-an-azure-aks-cluster) guide
  for more information.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-8400 -->
<!-- prettier-ignore-start -->

- Fixed an issue that caused Edge hosts configured with <VersionedLink text="K3s" url="/integrations/packs/?pack=edge-k3s" />, <VersionedLink text="Traefik" url="/integrations/packs/?pack=traefik" />, and [kube-vip](../clusters/edge/networking/kubevip.md) to experience unexpected IP takeover behavior and loss of etcd quorum due to a [kube-vip issue](https://github.com/kube-vip/kube-vip/issues/1016).

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PE-8403 -->

- Fixed an issue that caused the Palette UI to incorrectly display the **Override Kubeadm Configuration** toggle and
  **Rolling update** options for Edge cluster configurations.

<!-- https://spectrocloud.atlassian.net/browse/PEM-10533 -->

- Fixed an issue that caused [self-hosted Palette](../enterprise-version/enterprise-version.md) installs to fail when
  post-install operations are slow to become ready.

<!-- https://spectrocloud.atlassian.net/browse/PE-8469 -->

- Fixed an issue that prevented users from applying or removing [taints](../clusters/cluster-management/taints.md) on
  individual nodes within a control plane pool.

<!-- https://spectrocloud.atlassian.net/browse/PE-8411 -->

- Fixed an issue that prevented Palette from downloading Helm OCI packs whose charts are publicly accessible from
  [Zot OCI registries](../registries-and-packs/registries/oci-registry/oci-registry.md).

<!-- https://spectrocloud.atlassian.net/browse/PCP-6380 -->

- Fixed an issue that prevented Palette from patching `MachineDeployment` objects during reconcile loops.

<!-- https://spectrocloud.atlassian.net/browse/PCP-3061 -->

- Fixed an issue that prevented Palette from recovering after configuration errors in Helm charts have been resolved and
  applied by users.

## April 10, 2026 - Component Updates {#component-updates-2026-15}

The following components have been updated for Palette version 4.8.6 - 4.8.47.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio.md)                                                                | 4.8.8   |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.28.5  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.28.5  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.7.39  |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.7.39  |

### Breaking Changes

<!-- Week 2026-15 Platform Solutions Update Approval Deck -->

- New
  [airgap self-hosted Palette installations on VMware](../enterprise-version/install-palette/install-on-vmware/airgap-install/install.md)
  must use Ubuntu 24.04 [OVAs](../downloads/self-hosted-palette/additional-ovas.md) for Palette version 4.8.47 or later.
  This requirement does not apply to existing installations being upgraded.

  For new self-hosted Palette installations, we recommend using the **Palette management appliance ISO** available in
  [Artifact Studio](../downloads/artifact-studio.md).

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PLT-2125 -->

- The
  [`spectrocloud_cluster_maas` Terraform resource](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_maas)
  now supports HyperShift and OpenShift control-plane hosting configuration through the `hyper_shift_config` field.

### Packs

<!-- https://spectrocloud.atlassian.net/browse/PAC-3788 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3901 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3659 -->

| Pack Name                   | Layer      | Non-FIPS           | FIPS               | New Version |
| --------------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Antrea                      | CNI        | :white_check_mark: | :x:                | 2.6.1       |
| Argo CD                     | Add-on     | :white_check_mark: | :x:                | 9.4.14      |
| AWS EKS Pod Identity Agent  | Add-on     | :white_check_mark: | :x:                | 1.2.0       |
| Azure CNI                   | CNI        | :white_check_mark: | :white_check_mark: | 1.7.9-1     |
| Cilium                      | CNI        | :x:                | :white_check_mark: | 1.19.1      |
| Cilium                      | CNI        | :white_check_mark: | :x:                | 1.19.2      |
| External Secrets            | Add-on     | :white_check_mark: | :x:                | 2.2.0       |
| Flannel                     | CNI        | :white_check_mark: | :x:                | 0.28.2      |
| Loki                        | Add-on     | :white_check_mark: | :x:                | 3.6.7       |
| Nginx                       | Add-on     | :white_check_mark: | :x:                | 1.15.1      |
| Palette Optimized Canonical | Kubernetes | :white_check_mark: | :x:                | 1.35.2      |
| Palette Optimized Canonical | Kubernetes | :white_check_mark: | :x:                | 1.34.4      |
| Palette Optimized Canonical | Kubernetes | :white_check_mark: | :x:                | 1.33.8      |
| Palette Optimized Canonical | Kubernetes | :white_check_mark: | :x:                | 1.32.11     |

#### Pack Notes

<!-- https://spectrocloud.atlassian.net/browse/PAC-3906 -->
<!-- prettier-ignore-start -->

- The  <VersionedLink text="Azure CNI" url="/integrations/packs/?pack=cni-azure" /> version 1.7.9-1 now supports Cilium 
configuration as the data plane and network policy engine.

<!-- prettier-ignore-end -->

## April 5, 2026 - Release 4.8.47 {#release-notes-4-8-c}

The following component updates are applicable to this release:

- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Security Notices

- Review the [Security Bulletins](../security-bulletins/reports/reports.mdx) page for the latest security advisories.

### Palette Enterprise {#palette-enterprise-4-8-c}

#### Breaking Changes {#breaking-changes-4-8-c}

<!-- https://spectrocloud.atlassian.net/browse/PEM-9963 -->

- At least one availability zone is now required for dynamically placed
  [AWS IaaS clusters](../clusters/public-cloud/aws/create-cluster.md) when deploying or modifying worker machine pools
  using the [Palette API](/api/introduction/). Users of
  [Terraform](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs),
  [Crossplane](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette), and other API tools must
  specify `azs` for all new and existing AWS worker machine pool configurations to ensure successful provisioning.

<!-- https://spectrocloud.atlassian.net/browse/PEM-10017 -->

- The `GET /v1/spectroclusters/{uid}` API now honors the `resolvePackValues` query parameter. Previously, it was
  implicitly treated as `true` when not specified. As a result, requests that omit `resolvePackValues` may now return
  unresolved pack values. Services that rely on resolved values must explicitly set `resolvePackValues=true`.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9118 -->

- Palette and Palette VerteX now use [Traefik](https://traefik.io/traefik/) as the default ingress controller for the
  management plane, replacing the
  [deprecated Nginx ingress controller](https://www.kubernetes.dev/blog/2025/11/12/ingress-nginx-retirement/). While
  both controllers are deployed simultaneously during this transition, Nginx acts as a fallback and does not actively
  serve traffic.

  If you have made custom modifications to the Nginx ingress configuration in your self-hosted environment, such as
  custom annotations, load balancer settings, or TLS configurations, these customizations may not carry over
  automatically and could affect your deployment. Review your ingress configuration before upgrading and
  [contact our Support team](https://support.spectrocloud.io) if you need assistance migrating custom ingress settings
  to Traefik. For installations configured to use DNS, you must also update your records to point to the new Traefik
  `LoadBalancer` service after upgrading. Refer to the
  [Upgrade Palette on Kubernetes](../enterprise-version/upgrade/upgrade-k8s/non-airgap.md) guide for details.

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PCP-5509 -->

- Palette now supports
  [Microsoft Entra integration](https://learn.microsoft.com/en-us/azure/aks/enable-authentication-microsoft-entra-id)
  and [Microsoft Entra Workload ID](https://learn.microsoft.com/en-us/azure/aks/workload-identity-overview?tabs=dotnet)
  for Azure Kubernetes Service (AKS) clusters. This allows you to manage access to your AKS clusters using Microsoft
  Entra ID identities and leverage Microsoft Entra Workload ID for securely authenticating applications hosted on your
  AKS clusters. Both features need to be enabled in your Azure AKS cluster profiles. Refer to the following guides for
  more information:

  - [Enable Microsoft Entra ID for AKS](../clusters/public-cloud/azure/enable-iam-features-aks/enable-microsoft-entra-id-aks.md)
  - [Enable Microsoft Entra Workload ID for AKS](../clusters/public-cloud/azure/enable-iam-features-aks/enable-microsoft-entra-workload-id-aks.md)

<!-- https://spectrocloud.atlassian.net/browse/PEM-9513 -->

- API endpoints for AWS services in AWS Secret and Top Secret cloud regions can now be customized. Refer to our
  [Feature Flags](../vertex/system-management/feature-flags.md#customize-aws-secret-and-top-secret-endpoints) guide for
  more information.

<!-- https://spectrocloud.atlassian.net/browse/PEM-10214 -->

- The Palette Nginx ingress controller has been updated to version 1.13.8 to address
  [CVE-2026-3288](https://github.com/kubernetes/kubernetes/issues/137560). Refer to
  [Security Advisory 010 - Nginx Ingress Configuration Injection Vulnerability](../security-bulletins/security-advisories/security-advisories.md#security-advisory-010---nginx-ingress-configuration-injection-vulnerability)
  for more information.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PCP-5984 -->

- It is now possible to use dynamic credentials for backup locations when the IAM user or role for backup locations
  differs from the one used for cluster deployment, and the cluster deployment uses static credentials in AWS. The IAM
  user or role must be added to the trust policy of the backup location IAM role for this to work. For more details,
  refer to the
  [Add Backup Location with Dynamic Credentials](../clusters/cluster-management/backup-restore/add-backup-location-dynamic.md)
  and
  [Troubleshooting clusters](../troubleshooting/nodes/nodes.md#scenario---iam-role-assumption-failure-with-static-credentials)
  guides.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9573 -->

- The **Options** button on the [cluster template](../cluster-templates/cluster-templates.md) **Overview** tab has been
  renamed **Actions**.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9762 -->

- The Palette UI has been updated to reflect node deployment in the displayed
  [node pool](../clusters/cluster-management/node-pool.md) age, accurately reflecting node lifecycle.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9690 -->

- The Palette UI has been updated to accurately display node name and subnet ID of
  [EKS clusters](../clusters/public-cloud/aws/eks.md).

#### Deprecations and Removals

<!-- https://spectrocloud.atlassian.net/browse/PCP-5880 -->

- OpenStack is no longer supported in Palette. We recommend migrating your workloads to another supported
  [data center environment](../clusters/data-center/data-center.md).

<!-- https://spectrocloud.atlassian.net/browse/PEM-1822 -->

- [MinIO](https://www.min.io/) can no longer be added as a
  [backup location](../clusters/cluster-management/backup-restore/backup-restore.md) through the Palette UI at **Tenant
  Settings** > **Backup Locations**. Adding MinIO as a backup location via the [Palette API](/api/introduction/) is
  still supported. This update does not affect the functionality of existing MiniIO backups.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCP-5700 -->

- Fixed an issue that caused Palette to create an API server LoadBalancer security group with an inbound rule allowing
  traffic to `0.0.0.0/0` on [AWS IAAS clusters](../clusters/public-cloud/aws/create-cluster.md) configured with private
  API server LoadBalancer.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9414 -->

- Fixed an issue that caused cluster update event messages to be published intermittently, causing delays in
  [cluster profile update](../profiles/cluster-profiles/modify-cluster-profiles/update-cluster-profile.md) deployment.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9496 -->

- Fixed an issue that caused [cluster liveness probes](../clusters/cluster-management/health-alerts.md) on multiple
  containers, leading to unnecessary restarts.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9867 -->

<!-- prettier-ignore-start -->

- Fixed an issue that prevented Palette from refreshing authentication tokens on <VersionedLink text="Palette eXtended Kubernetes (PXK)" url="/integrations/packs/?pack=kubernetes" /> configured with [Palette OIDC](../user-management/saml-sso/saml-sso.md#palette-oidc-and-pxk).

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PCP-6011 -->

- Fixed an issue that caused `CrashLoopBackOff` and `OOMKilled` errors when a large number of ConfigMaps are cleaned up
  using [etcd defragmentation](https://etcd.io/docs/v3.5/op-guide/maintenance/).

<!-- https://spectrocloud.atlassian.net/browse/PEM-9952 -->

- Fixed an issue that caused Palette to fail to fetch
  [cluster profile](../profiles/cluster-profiles/cluster-profiles.md) pack manifests that contain forward slashes in the
  pack name.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9981 -->

- Fixed an issue that caused concurrent [cluster profile](../profiles/cluster-profiles/cluster-profiles.md) edits across
  Palette browser tabs to lead to pack manifest UID corruption and accidental deletion of source manifests.

<!-- https://spectrocloud.atlassian.net/browse/PEM-10139 -->

- Fixed an issue that caused
  [pack registry synchronization](../registries-and-packs/registries/registries.md#synchronization) to lock when a
  manual sync operation is triggered at the same time as a scheduled sync.

<!-- https://spectrocloud.atlassian.net/browse/PCP-6149 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-6182 -->

- Fixed an issue that caused Palette [cluster imports](../clusters/imported-clusters/cluster-import.md) to fail for
  OpenShift clusters.

<!-- https://spectrocloud.atlassian.net/browse/PEM-10238 -->

- Fixed an issue that caused the [Palette API](/api/introduction) to allow invalid manifest UIDs to be accepted by name,
  leading to orphaned manifests and cluster errors.

<!-- https://spectrocloud.atlassian.net/browse/PCP-6224 -->

- Fixed an issue that prevented Palette from correctly applying required tags to EC2 nodes during Kubernetes upgrades of
  [EKS clusters](../clusters/public-cloud/aws/eks.md).

<!-- https://spectrocloud.atlassian.net/browse/PCP-3815 -->

- Fixed an issue that prevented the Palette UI from modifying the **Allow worker capability** on control plane
  [node pools](../clusters/pcg/manage-pcg/create-manage-node-pool.md) after the cluster has deployed.

#### Deprecations and Removals

<!-- https://spectrocloud.atlassian.net/browse/PPD-1570 -->

- K3s is deprecated as a Palette Virtual Cluster distribution and will be removed in a future Palette release. K3s was
  deprecated in Palette 4.8.0, when the cluster group distribution selector in the Palette UI began marking K3s as
  deprecated and moved the Kubernetes distribution to the top of the list. Existing virtual clusters that use K3s
  continue to run. Use the Kubernetes distribution when you create new cluster groups and virtual clusters. Refer to
  [Palette Virtual Clusters](../clusters/palette-virtual-clusters/palette-virtual-clusters.md) for more information.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.8.47 Palette release is 4.8.18.

:::

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PE-3559 -->

- K3s is now supported for Edge devices with [Trusted Boot](../clusters/edge/trusted-boot/trusted-boot.md) enabled.

<!-- https://spectrocloud.atlassian.net/browse/PE-8394 -->

- The ability to configure Edge host and network settings via the Palette Terminal User Interface (TUI) can now be
  disabled by setting the `stylus.disableTui` flag to `true`. Edge host information is still displayed when TUI
  interactions are disabled. This flag cannot be changed post-installation. Refer to
  [Edge Installer Configuration Reference](../clusters/edge/edge-configuration/installer-reference.md) for more
  information.

- Palette now supports building
  [RHEL 9 STIG-compliant images](../clusters/edge/edgeforge-workflow/palette-canvos/build-rhel-stig-image.md) for use in
  Edge deployments.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-8144 -->

- Fixed an issue that prevented [Local UI](../clusters/edge/local-ui/local-ui.md) from enforcing Kubernetes label length
  validation.

<!-- https://spectrocloud.atlassian.net/browse/PE-8218 -->

- Fixed an issue that caused [Edge cluster](../clusters/edge/edge.md) provisioning to fail due to undetected corrupted
  ISO [content bundles](../clusters/edge/edgeforge-workflow/palette-canvos/build-content-bundle.md), which should have
  been detected earlier in the provisioning process.

<!-- https://spectrocloud.atlassian.net/browse/PE-8223 -->

- Fixed an issue that caused registry passwords marked as sensitive cluster pack values in the Palette UI to be rendered
  in clear text when viewed using kubectl.

<!-- https://spectrocloud.atlassian.net/browse/PE-8225 -->

- Fixed an issue that caused Edge nodes hosting a [Palette VerteX](../vertex/vertex.md) management cluster to be unable
  to communicate with workload clusters after a power outage.

<!-- https://spectrocloud.atlassian.net/browse/PE-8241 -->

- Fixed an issue that caused [Local UI](../clusters/edge/local-ui/local-ui.md) to display a blank value for the **Date &
  Time** field of audit log events related to user login actions.

<!-- https://spectrocloud.atlassian.net/browse/PE-8270 -->

- Fixed an issue that caused Edge control plane nodes to unregister themselves after rotating the node that is the
  current [kube-vip](https://kube-vip.io/) holder.

<!-- https://spectrocloud.atlassian.net/browse/PE-8301 -->

- Fixed an issue that caused nameserver limits exceeded log messages due to incorrectly created duplicate DNS server
  entries on [Edge clusters](../clusters/edge/edge.md) configured with static IP.

<!-- https://spectrocloud.atlassian.net/browse/PE-8424 -->

- Fixed an issue that prevented [Local UI](../clusters/edge/local-ui/local-ui.md) from displaying the subnet column in
  the **Network Configurations** pane.

### VerteX

#### Features

- Includes all Palette features, improvements, breaking changes, and deprecations in this release. Refer to the
  [Palette section](#palette-enterprise-4-8-c) for more details.

### Virtual Machine Orchestrator (VMO)

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PVM-9 -->

- Two new prerequisites have been added to the
  [Create VM Migration Assistant Profile](../vm-management/vm-migration-assistant/create-vm-migration-assistant-profile.md#prerequisites)
  guide. These prerequisites cover the use of Ubuntu 24.04 and [containerd](https://containerd.io/) v2 whereby
  additional parameters must be added to the OS and Kubernetes layers of the cluster profile to ensure the VM Migration
  Assistant functions properly during disk or image conversions.

### Automation

:::info

Check out the [CLI Tools](/downloads/cli-tools/) page to find the compatible version of the Palette CLI.

:::

#### Features

- Terraform version 0.28.4 of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) is
  now available. For more details, refer to the Terraform provider
  [release page](https://github.com/spectrocloud/terraform-provider-spectrocloud/releases).
- Crossplane version 0.28.4 of the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) is
  now available.

#### Improvements

#### Deprecations and Removals

<!-- https://spectrocloud.atlassian.net/browse/DOC-2690 -->

- The `/kubeconfig` [API endpoint](/api/introduction) has now been deprecated. Use the `/kubeconfigclient` API endpoint
  to download kubeconfig files instead.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-9876 -->

- Fixed an issue that prevented the `/v1/dashboard/spectroclusters/metadata` APIs from returning accurate creation,
  modification, and deletion timestamps.

### Docs and Education

- The Palette [Getting Started](../getting-started/getting-started.md) section has now been extended to cover the
  configuration and deployment of
  [locally managed Edge clusters](../tutorials/getting-started/palette-edge/local-management/palette-edge.md).

- A new cluster deployment tutorial for
  [standardizing cluster provisioning and upgrades with cluster templates](../tutorials/clusters/cluster-templates/standardize-clusters-with-cluster-templates-ui.md)
  using the Palette UI is now available.

- The [AWS Outposts](../clusters/public-cloud/aws/aws-outpost/aws-outpost.md) section provides guidance about how
  Palette supports deployment of [Edge hosts](../clusters/public-cloud/aws/aws-outpost/configure-edge-on-aws-outpost.md)
  on [AWS Outposts](https://aws.amazon.com/outposts/).

### Packs

<!-- https://spectrocloud.atlassian.net/browse/PAC-3865 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3875 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3629 -->

| Pack Name           | Layer      | Non-FIPS           | FIPS               | New Version |
| ------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Amazon EBS CSI      | CSI        | :white_check_mark: | :x:                | 1.57.1      |
| BYOOS (OpenShift)   | OS         | :white_check_mark: | :x:                | 1.0.0       |
| Flannel             | CNI        | :x:                | :white_check_mark: | 0.28.1      |
| OVN-Kubernetes      | CNI        | :white_check_mark: | :x:                | 4.20.13     |
| Flux2               | Add-on     | :white_check_mark: | :x:                | 2.18.2      |
| Harbor              | Add-on     | :white_check_mark: | :x:                | 1.18.3      |
| HyperShift Operator | Add-on     | :white_check_mark: | :x:                | 4.20.0      |
| HyperShift Operator | Add-on     | :white_check_mark: | :x:                | 4.19.0      |
| Istio               | Add-on     | :white_check_mark: | :x:                | 1.29.1      |
| Karpenter           | Add-on     | :white_check_mark: | :x:                | 1.10.0      |
| Kong                | Add-on     | :white_check_mark: | :x:                | 3.1.0       |
| Kubernetes (AKS)    | Kubernetes | :white_check_mark: | :white_check_mark: | 1.35        |
| Nginx               | Add-on     | :white_check_mark: | :x:                | 1.13.9      |
| Prometheus Operator | Add-on     | :white_check_mark: | :x:                | 82.12.0     |
| OpenTelemetry       | Add-on     | :white_check_mark: | :x:                | 0.145.0     |
| Open Observe        | Add-on     | :white_check_mark: | :x:                | 0.60.3-rev1 |
| OpenShift           | Kubernetes | :white_check_mark: | :x:                | 4.20.13     |
| OpenShift           | Kubernetes | :white_check_mark: | :x:                | 4.19.7      |
| vSphere CSI         | CSI        | :white_check_mark: | :x:                | 3.7.0       |

#### Pack Notes

<!-- prettier-ignore-start -->

- The <VersionedLink text="Trivy" url="/integrations/packs/?pack=trivy" /> version 0.21.1 community pack has been released.

<!-- prettier-ignore-end -->

#### Deprecations and Removals

<!-- https://spectrocloud.atlassian.net/browse/PAC-3822 -->

<!-- prettier-ignore-start -->

- The Nginx pack is now deprecated and should no longer be used to provision new clusters. We recommend using an alternative ingress controller, such as <VersionedLink text="Kgateway" url="/integrations/packs/?pack=kgateway" /> or <VersionedLink text="Traefik" url="/integrations/packs/?pack=traefik" />.

<!-- prettier-ignore-end -->

## March 27, 2026 - Component Updates {#component-updates-2026-13}

The following components have been updated for Palette version 4.8.6 - 4.8.40.

| Component                                                                                             | Version |
| ----------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio.md)                                                    | 4.8.6   |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) | 4.7.38  |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)        | 4.7.38  |

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PAC-3774 -->
<!-- prettier-ignore-start -->

- Fixed an issue that caused <VersionedLink text="Harbor" url="/integrations/packs/?pack=harbor" /> pack upgrades from version 1.16.2 to version 1.18.1 to fail on [Edge clusters](../clusters/edge/edge.md).

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PCOM-274 -->

- Fixed an issue that caused Kubernetes
  [non-airgap self-Hosted Palette](../enterprise-version/install-palette/install-on-kubernetes/install-on-kubernetes.md)
  version 4.8.13 installation failures due to an invalid Custom Resource Definition (CRD) schema.

### Packs

#### Pack Notes

<!-- prettier-ignore-start -->

The following community packs have been released:

- <VersionedLink text="ECK Stack" url="/integrations/packs/?pack=elastic-stack" /> version 0.18.1
- <VersionedLink text="ECK Operator" url="/integrations/packs/?pack=elastic-operator" /> version 3.3.1
- <VersionedLink text="Fluentbit" url="/integrations/packs/?pack=fluentbit" /> version 4.2.3
- <VersionedLink text="Trident" url="/integrations/packs/?pack=csi-trident" /> version 26.02.0

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PAC-3788 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3858 -->

| Pack Name            | Layer      | Non-FIPS           | FIPS               | New Version |
| -------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Amazon EFS           | CSI        | :white_check_mark: | :x:                | 2.3.1       |
| Canonical Kubernetes | Kubernetes | :white_check_mark: | :x:                | 1.35        |
| Canonical Kubernetes | Kubernetes | :white_check_mark: | :x:                | 1.34        |
| External Secrets     | Add-on     | :white_check_mark: | :x:                | 2.1.0       |
| Harbor               | Add-on     | :white_check_mark: | :x:                | 1.18.2-rev1 |
| Longhorn             | CSI        | :white_check_mark: | :x:                | 1.11.1      |
| Open Policy Agent    | Add-on     | :white_check_mark: | :x:                | 3.22.0      |
| Reloader             | Add-on     | :white_check_mark: | :x:                | 1.4.14      |
| RKE2                 | Kubernetes | :white_check_mark: | :white_check_mark: | 1.35.2      |
| RKE2                 | Kubernetes | :white_check_mark: | :white_check_mark: | 1.34.5      |
| RKE2                 | Kubernetes | :white_check_mark: | :white_check_mark: | 1.33.9      |
| RKE2                 | Kubernetes | :white_check_mark: | :white_check_mark: | 1.32.13     |
| Traefik              | Add-on     | :white_check_mark: | :x:                | 39.0.5      |

## March 20, 2026 - Component Updates {#component-updates-2026-12}

The following components have been updated for Palette version 4.8.6 - 4.8.40.

| Component                                                                                             | Version |
| ----------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio.md)                                                    | 4.8.5   |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) | 4.8.40  |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)        | 4.8.40  |

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCOM-72 -->

- The [Artifact Studio](../downloads/artifact-studio.md) version is now displayed in the top navigation bar of the UI,
  helping users create support requests and debug.

### Packs

<!-- https://spectrocloud.atlassian.net/browse/PAC-3787 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3788 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3842 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3843 -->

| Pack Name                          | Layer      | Non-FIPS           | FIPS               | New Version |
| ---------------------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Azure Disk                         | CSI        | :white_check_mark: | :x:                | 1.34.2      |
| Calico Network Policy              | Add-on     | :white_check_mark: | :x:                | 3.31.4      |
| GCE Persistent Disk CSI            | CSI        | :white_check_mark: | :x:                | 1.24.1      |
| K3s                                | Kubernetes | :white_check_mark: | :x:                | 1.35.2      |
| K3s                                | Kubernetes | :white_check_mark: | :x:                | 1.34.5      |
| K3s                                | Kubernetes | :white_check_mark: | :x:                | 1.33.9      |
| K3s                                | Kubernetes | :white_check_mark: | :x:                | 1.32.13     |
| Local Path Provisioner             | CSI        | :white_check_mark: | :x:                | 0.0.35      |
| MetalLB                            | Add-on     | :x:                | :white_check_mark: | 0.15.3      |
| Nginx                              | Add-on     | :white_check_mark: | :x:                | 1.15.0      |
| Nginx                              | Add-on     | :white_check_mark: | :x:                | 1.14.4      |
| Nginx                              | Add-on     | :white_check_mark: | :x:                | 1.13.8      |
| Open Observe                       | Add-on     | :white_check_mark: | :x:                | 0.60.3      |
| Palette eXtended Kubernetes        | Kubernetes | :white_check_mark: | :white_check_mark: | 1.35.2      |
| Palette eXtended Kubernetes - Edge | Kubernetes | :white_check_mark: | :white_check_mark: | 1.35.2      |
| Palette eXtended Kubernetes - Edge | Kubernetes | :white_check_mark: | :white_check_mark: | 1.34.5      |
| Palette eXtended Kubernetes - Edge | Kubernetes | :white_check_mark: | :white_check_mark: | 1.33.9      |
| Palette eXtended Kubernetes - Edge | Kubernetes | :white_check_mark: | :white_check_mark: | 1.32.13     |
| Piraeus Operator                   | CSI        | :x:                | :white_check_mark: | 2.10.4      |
| Prometheus Agent                   | Add-on     | :white_check_mark: | :x:                | 28.13.0     |
| Prometheus Operator                | Add-on     | :white_check_mark: | :x:                | 82.9.0      |

## March 18, 2026 - Release 4.8.40

The following component updates are applicable to this release:

- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-8240 -->

- Fixed an issue that caused DNS failures on [Edge clusters](../clusters/edge/edge.md) when
  [kube-vip](../clusters/edge/networking/kubevip.md) was configured with the same IP address for both the virtual IP and
  host IP.

## March 16, 2026 - Release 4.8.39

The following component updates are applicable to this release:

- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Improvements

- [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) and
  [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md) version 4.8.39 is now
  available.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-8310 -->

- Fixed an issue that caused [Local UI](../clusters/edge/local-ui/local-ui.md) `/v1/internal` API endpoints to be
  accessible without the required authentication.

## March 13, 2026 - Component Updates {#component-updates-2026-11}

The following components have been updated for Palette version 4.8.6 - 4.8.38.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2173 -->

- Fixed an issue that caused errors when attempting to modify the storage size of
  [OCI registries](../registries-and-packs/registries/oci-registry/oci-registry.md) associated with running clusters.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-263 -->

- Fixed an issue that prevented
  [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) version 4.8.37
  from deploying successfully on AWS due to a missing image in the Amazon Machine Image (AMI).

### Packs

<!-- https://spectrocloud.atlassian.net/browse/PAC-3788 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3814 -->

| Pack Name                   | Layer      | Non-FIPS           | FIPS               | New Version |
| --------------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Amazon EBS CSI              | CSI        | :white_check_mark: | :x:                | 1.56.0      |
| Azure Disk                  | CSI        | :x:                | :white_check_mark: | 1.34.1      |
| Cilium                      | CNI        | :white_check_mark: | :x:                | 1.19.1      |
| GCE Persistent Disk CSI     | CSI        | :white_check_mark: | :x:                | 1.24.0      |
| Palette eXtended Kubernetes | Kubernetes | :white_check_mark: | :white_check_mark: | 1.34.5      |
| Palette eXtended Kubernetes | Kubernetes | :white_check_mark: | :white_check_mark: | 1.33.9      |
| Palette eXtended Kubernetes | Kubernetes | :white_check_mark: | :white_check_mark: | 1.32.3      |
| Prometheus Agent            | Add-on     | :white_check_mark: | :x:                | 28.12.0     |
| Prometheus Operator         | Add-on     | :white_check_mark: | :x:                | 82.4.2      |
| Traefik                     | Add-on     | :white_check_mark: | :x:                | 39.0.2      |

## March 10, 2026 - Release 4.8.38

The following component updates are applicable to this release:

- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->

### Improvements

- [Palette CLI](../automation/palette-cli/palette-cli.md) version 4.8.8 has been released to address
  [CVE-2025-68121](https://nvd.nist.gov/vuln/detail/cve-2025-68121).

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-10194 -->

- Fixed an issue that caused duplicate images that were vulnerable to
  [CVE-2025-68121](https://nvd.nist.gov/vuln/detail/cve-2025-68121)  
  to appear alongside newer, fixed images in Palette version 4.8.37.

## March 6, 2026 - Component Updates {#component-updates-2026-10}

The following components have been updated for Palette version 4.8.6 - 4.8.37.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.28.3  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.28.3  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.8.37  |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.8.37  |

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PLT-2149 -->

- Cloud account data sources for the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) now
  contain the ID of the [Private Cloud Gateway (PCG)](../clusters/pcg/pcg.md) that they are associated with. This field
  is now available in the `spectrocloud_cloudaccount_apache_cloudstack`, `spectrocloud_cloudaccount_maas`,
  `spectrocloud_cloudaccount_openstack`, and `spectrocloud_cloudaccount_vsphere` data sources.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCOM-169 -->

<!-- prettier-ignore-start -->

- Fixed an issue that prevented Palette and Palette VerteX environments configured with <VersionedLink text="Piraeus CSI" url="/integrations/packs/?pack=piraeus-csi" /> from being successfully installed on agent mode nodes. Refer to the <VersionedLink text="Additional Details" url="/integrations/packs/?pack=piraeus-csi&tab=custom" /> tab for further details.

<!-- prettier-ignore-end -->

### Packs

#### Pack Notes

<!-- https://spectrocloud.atlassian.net/browse/PAC-3428 -->

<!-- prettier-ignore-start -->

- <VersionedLink text="Portworx with Operator" url="/integrations/packs/?pack=csi-portworx-generic" /> pack version 3.4.1 can now be used for airgapped clusters.

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PAC-3770 -->

| Pack Name                    | Layer  | Non-FIPS           | FIPS               | New Version |
| ---------------------------- | ------ | ------------------ | ------------------ | ----------- |
| Amazon EBS CSI               | CSI    | :x:                | :white_check_mark: | 1.55.0      |
| AWS Application Loadbalancer | Add-on | :white_check_mark: | :x:                | 3.1.0       |
| AWS VPC CNI                  | CNI    | :white_check_mark: | :x:                | 1.21.1      |
| External Secrets             | Add-on | :white_check_mark: | :x:                | 2.0.1       |
| Istio                        | Add-on | :white_check_mark: | :x:                | 1.29.0      |
| Portworx with Operator       | CSI    | :white_check_mark: | :x:                | 3.4.1-rev5  |
| Prometheus Operator          | Add-on | :white_check_mark: | :x:                | 82.2.0      |
| Volume Snapshot Controller   | Add-on | :white_check_mark: | :x:                | 8.5.0       |

## March 5, 2026 - Release 4.8.37

The following component updates are applicable to this release:

- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-9977 -->

- The internal Palette [Go versions](https://go.dev/doc/devel/release) have been upgraded to 1.24.12 and 1.25.7,
  depending on the component, addressing [CVE-2025-68121](https://nvd.nist.gov/vuln/detail/cve-2025-68121).

<!-- https://spectrocloud.atlassian.net/browse/PCP-6147 -->

<!-- prettier-ignore-start -->
- The internal Cert Manager component for Palette environments has been updated to version 1.19.3, remediating [CVE-2025-68121](https://nvd.nist.gov/vuln/detail/cve-2025-68121) caused by Cert Manager version 1.19.1. For workload clusters using the <VersionedLink text="cert-manager" url="/integrations/packs/?pack=cert-manager" /> pack, you must update your cluster profile to version 1.19.3.
<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PCP-6110 -->

- The internal Palette version of [kube-vip](../clusters/edge/networking/kubevip.md) has now been upgraded to address
  [CVE-2025-68121](https://nvd.nist.gov/vuln/detail/cve-2025-68121). Due to cluster repave protection,
  [cluster repaves](../clusters/cluster-management/node-pool.md#repave-behavior-and-configuration) must be manually
  triggered to apply the upgrade.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5353 -->

- Palette now supports version 3 configuration for `config.toml` file for all Kubernetes packs version 1.34 or newer.
  Refer to [Override Registry Configuration](../enterprise-version/system-management/registry-override.md) to learn more
  about `config.toml` usage.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5936 -->

- Palette now supports configuring Day-1 and Day-2 resource requirements for `palette-controller-manager` and
  `cluster-management-agent` pods through the `palette-agent-config` manifest, allowing users to allocate additional
  resources to system components in large-scale clusters. Refer to our
  [Troubleshooting](../troubleshooting/cluster-deployment.md#scenario---insufficient-resources-for-palette-controller-manager-and-cluster-management-agent-pods)
  guide for more information.

<!-- https://spectrocloud.atlassian.net/browse/PCP-6029 -->

- Palette now allows the use of tags to specify the placement of control planes on
  [MAAS LXD VMs](../clusters/data-center/maas/create-manage-maas-lxd-clusters.md).

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.8.37 Palette release is 4.8.11.

:::

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-7658 -->

- Fixed an issue that caused the [Palette TUI](../clusters/edge/site-deployment/site-installation/initial-setup.md) to
  shut down Edge hosts without confirmation when the user presses **F12**.

<!-- https://spectrocloud.atlassian.net/browse/PE-8166 -->

- Fixed an issue that caused [Local UI](../clusters/edge/local-ui/local-ui.md) to display sensitive pack values returned
  by the [Palette API](/api/introduction).

<!-- https://spectrocloud.atlassian.net/browse/PE-8167 -->

- Fixed an issue that caused [Edge clusters](../clusters/edge/edge.md) to attempt to download packs and fail to
  provision the cluster, even when local content bundles have been provided.

<!-- https://spectrocloud.atlassian.net/browse/PE-8181 -->

- Fixed an issue that caused Local UI to fail to configure
  [bridges](../clusters/edge/local-ui/host-management/configure-network-interfaces.md) without pre-existing networkd
  configuration files.

<!-- https://spectrocloud.atlassian.net/browse/PE-8204 -->

- Fixed an issue that prevented the Palette TUI from displaying the DNS IP details of
  [configured DNS servers](../clusters/edge/site-deployment/site-installation/initial-setup.md).

<!-- https://spectrocloud.atlassian.net/browse/PCP-6091 -->
<!-- prettier-ignore-start -->
- Fixed an issue that caused Palette to accumulate orphaned objects when changing the AMI ID on existing [EKS worker pools](../clusters/public-cloud/aws/eks.md) with the <VersionedLink text="AWS Cluster Autoscaler" url="/integrations/packs/?pack=aws-cluster-autoscaler" /> pack installed.
<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PCP-6089 -->
<!-- prettier-ignore-start -->
- Fixed an issue that caused [EKS clusters](../clusters/public-cloud/aws/eks.md) deployed with the <VersionedLink text="AWS Cluster Autoscaler" url="/integrations/packs/?pack=aws-cluster-autoscaler" /> pack to fail to upgrade the Kubernetes version of their worker node groups or `MachinePools`.
<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PEM-10152 -->

- Fixed an caused the [Palette Kubernetes upgrades](../enterprise-version/upgrade/upgrade-k8s/non-airgap.md) through Helm to fail on Palette 4.8.35.

## February 27, 2026 - Component Updates {#component-updates-2026-09}

The following components have been updated for Palette version 4.8.6 - 4.8.35.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.28.2  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.28.2  |

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PLT-1899 -->

- The
  [`spectrocloud_cluster_profile` Terraform resource](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_profile)
  now supports dropdown and multiline
  [cluster profile variable](../profiles/cluster-profiles/create-cluster-profiles/define-profile-variables/define-profile-variables.md)
  input types.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-17 -->

- [Artifact Studio](../downloads/artifact-studio.md) now includes a user survey for gathering feedback and identifying
  improvements. The provided data is processed internally by Spectro Cloud.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2133 -->

- Fixed an issue that caused the Terraform provider to fail to reconcile when replacing an
  [infrastructure cluster profile](../profiles/cluster-profiles/create-cluster-profiles/create-infrastructure-profile.md)
  on a cluster.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-100 -->

- Fixed an [Artifact Studio](../downloads/artifact-studio.md) UI issue that caused expanded version drop-down menus to
  float when scrolling.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-101 -->

- Fixed an [Artifact Studio](../downloads/artifact-studio.md) UI issue that caused pack sizes to be incorrectly reported
  as 0 GB.

### Packs

#### Packs Notes

<!-- prettier-ignore-start -->
- The <VersionedLink text="Crossplane" url="/integrations/packs/?pack=crossplane" /> pack version 2.2.0 is now available in the Palette Community Registry.
- The <VersionedLink text="Tigera Operator" url="/integrations/packs/?pack=tigera-operator" /> pack version 3.31.3 fails to install on airgapped environments. Refer to the <VersionedLink text="Additional Details" url="/integrations/packs/?pack=tigera-operator&tab=custom" /> tab for the workaround. 
<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PAC-3702 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3759 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3773 -->

| Pack Name                          | Layer      | Non-FIPS           | FIPS               | New Version |
| ---------------------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Calico                             | CNI        | :white_check_mark: | :white_check_mark: | 3.31.4      |
| Cert Manager                       | Add-on     | :white_check_mark: | :white_check_mark: | 1.19.3      |
| Cilium                             | CNI        | :x:                | :white_check_mark: | 1.18.4      |
| Cilium                             | CNI        | :x:                | :white_check_mark: | 1.18.1      |
| Harbor                             | Add-on     | :white_check_mark: | :x:                | 1.18.2      |
| Palette eXtended Kubernetes        | Kubernetes | :white_check_mark: | :white_check_mark: | 1.33.7      |
| Piraeus Operator                   | CSI        | :white_check_mark: | :x:                | 2.10.4      |
| Prometheus Agent                   | Add-on     | :white_check_mark: | :x:                | 28.9.0      |
| Prometheus Operator                | Add-on     | :white_check_mark: | :x:                | 81.6.1      |
| Reloader                           | Add-on     | :white_check_mark: | :x:                | 1.4.13      |
| Tigera Operator                    | CNI        | :white_check_mark: | :x:                | 3.31.3      |

## February 25, 2026 - Release 4.8.35

The following component updates are applicable to this release:

- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Bug Fixes

- Fixed an issue that prevented [Virtual Machine Orchestrator](../vm-management/vm-management.md) Day-2 operations, such
  as VM start, stop, restart, and migrate, from completing when triggered using the [Palette API](/api/introduction).

## February 21, 2026 - Release 4.8.33 {#release-notes-4.8.b}

The following component updates are applicable to this release:

- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

Review the active known issues that affect this Palette release on the [Known Issues](./known-issues.md) page.

### Security Notices

- Review the [Security Bulletins](../security-bulletins/reports/reports.mdx) page for the latest security advisories.

### Palette Enterprise {#palette-enterprise-4.8.b}

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PCP-5747 -->

- Palette now supports the option to skip worker node upgrades on
  [AWS IaaS clusters](../clusters/public-cloud/aws/create-cluster.md). For example, if you have worker pools running
  critical databases or real-time processing services, you can enable this option to maintain service continuity during
  control plane upgrades, then schedule
  [worker node updates](../clusters/cluster-management/cluster-updates.md#trigger-worker-node-upgrade-on-aws-iaas-clusters)
  during planned maintenance windows.

  The version difference between the control plane and worker nodes must not exceed the
  [N-3 minor version skew supported by Kubernetes](https://kubernetes.io/releases/version-skew-policy/). Palette
  enforces this during cluster profile updates and blocks you from updating if you attempt to exceed the N-3 threshold.

- [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) and
  [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md) version 4.8.33 is now
  available.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PCP-5582 -->

- The minimum permissions policies for AWS clusters have been revamped to remove certain permissions, such as
  `iam:CreateUser`, `iam:CreateRole`, and `iam:AttachRolePolicy`. There are also further resource constraints added to
  the existing permissions.

  As a result, there are some additional steps required to use the minimum permissions policies. You must create the
  required CloudFormation stack for Palette manually in your AWS region, and configure the Kubernetes layer of your
  cluster profiles to use the manually created stack using a new property.

  Alternatively, you can use the new minimum permissions policies and include an additional policy that allows Palette
  to manage the creation and lifecycle of the CloudFormation stack on your behalf. This allows you to continue using the
  streamlined experience for AWS cluster provisioning and management without needing to manually create the
  CloudFormation stack.

  For more details, refer to the
  [Required IAM Policies for AWS Clusters](../clusters/public-cloud/aws/required-iam-policies/required-iam-policies.md) documentation.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9205 -->

- A [cluster repave](../clusters/cluster-management/node-pool.md#repave-behavior-and-configuration) warning is now
  displayed when modifying operating system (OS) or Kubernetes configurations for clusters linked to a cluster template.
  Once you save your cluster profile changes, all clusters attached to the template are automatically repaved during the
  next upgrade window. Refer to [Modify Cluster Templates](../cluster-templates/modify-cluster-templates.md) for more
  information.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2154 -->

- Proxy server Certificate Authority (CA) files must now be named `ca.crt` for
  [Private Cloud Gateway (PCG)](../clusters/pcg/pcg.md) clusters and
  [self-hosted Palette](../enterprise-version/enterprise-version.md) and [VerteX](../vertex/vertex.md) instances
  installed using the [Palette CLI](../automation/palette-cli/palette-cli.md).

<!-- https://spectrocloud.atlassian.net/browse/PEM-7488 -->

- Cluster IDs and cluster profile IDs are now displayed on the respective cluster and cluster profile detail pages.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9668 -->

- The [Virtual Machine Migration Assistant](../vm-management/vm-migration-assistant/vm-migration-assistant.md) now
  supports the migration of VMs with NVM Express (NVMe) backed disks.

<!-- https://spectrocloud.atlassian.net/browse/PEM-7563 -->

- The Palette UI now supports direct navigation to the relevant profile layer when users click any profile component of
  a running cluster from the overview page, instead of defaulting to editing the Operating System layer.

<!-- https://spectrocloud.atlassian.net/browse/PEM-5869 -->

- Palette's internal database, MongoDB, has been upgraded to version 8.0.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5934 -->

- Palette now improves how `volumes` and `volumeMounts` defined in `ClusterPodPreset` or `PodPreset` resources on a
  [self-hosted PCG cluster](../clusters/pcg/deploy-pcg-k8s.md) deployed in Amazon EKS are reconciled with pod-mounted
  files defined under `kubeadmconfig` in the OS layer of an AWS EKS cluster profile used to deploy workload clusters.

  Volumes and mounts derived from the OS layer are only added if their resolved `volumes.hostPath.path` or
  `volumeMounts.mountPath` do not already exist in the self-hosted PCG cluster configuration, preventing duplicate
  mounts when the same paths are specified in both locations. Volume and mount names are generated using a hash of the
  full path to ensure path-unique naming and avoid Kubernetes validation conflicts.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-9460 -->

- Fixed an issue that prevented some permissions available in
  [tenant roles](../user-management/palette-rbac/tenant-scope-roles-permissions.md) from being available during
  [custom role creation](../user-management/palette-rbac/create-custom-role.md).

<!-- https://spectrocloud.atlassian.net/browse/PCP-5756 -->

- Fixed an issue that caused the Palette controller to stop reconciling resources on
  [AWS clusters](../clusters/public-cloud/aws/aws.md) where pack uninstallation is stuck.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9788 -->

- Fixed an issue that caused Palette to fail to list or select
  [Zarf OCI](../registries-and-packs/registries/oci-registry/add-oci-zarf.md) packs with image tags do not conform to
  strict semantic versioning.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5949 -->

- Fixed an issue that caused [backups](../clusters/cluster-management/backup-restore/backup-restore.md) to failing
  unless `AWS_REGION` is set in the `kube2iam` DaemonSet.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9830 -->

- Fixed an issue that caused Palette [SMTP configuration](../enterprise-version/system-management/smtp.md) to ignore
  `noProxy` entries specified using leading-dot notation.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9843 -->

- Fixed an issue that caused [cluster profiles](../profiles/cluster-profiles/cluster-profiles.md) configured with
  [OCI Helm chart packs](../registries-and-packs/registries-and-packs.md) with missing `pack.namespace` fields to fail
  to publish.

<!-- https://spectrocloud.atlassian.net/browse/PEM-8604 -->

- Fixed an issue that caused the Palette UI to incorrectly display the **Enable Nodepool Customization** toggle as off
  for [EKS worker pools](../clusters/public-cloud/aws/eks.md) deployed with this configuration turned on.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.8.33 Palette release is 4.8.10.

:::

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PE-8192 -->

- [Two-node Edge clusters](../clusters/edge/architecture/two-node.md) have exited Tech Preview and are now ready for
  production workloads.

<!-- https://spectrocloud.atlassian.net/browse/PE-7783 -->

<!-- prettier-ignore-start -->

- The <VersionedLink text="Palette Optimized Canonical" url="/integrations/packs/?pack=edge-canonical" /> pack has exited Tech Preview and is now ready for production workloads.

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PE-7529 -->

- The [Palette Optimized Canonical distribution](../clusters/edge/architecture/architecture.md) now supports
  [network overlay](../clusters/edge/networking/vxlan-overlay.md).

<!-- https://spectrocloud.atlassian.net/browse/PE-7394 -->

- The [kube-vip](../clusters/edge/networking/kubevip.md) version used in Edge cluster deployments is now 1.0.3.

<!-- https://spectrocloud.atlassian.net/browse/PE-7991 -->

- The [Palette Agent installer](../deployment-modes/agent-mode/install-agent-host.md) now displays a progress bar during
  the download of the Palette agent binary.

<!-- https://spectrocloud.atlassian.net/browse/PE-5767 -->

- The Kubernetes boot time on [Edge clusters](../clusters/edge/edge.md) has now been reduced through the optimization of
  cache fetching.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-7531 -->

- Palette no longer reports errors when automatic certificate renewals are not configured on
  [Edge clusters](../clusters/edge/edge.md).

<!-- https://spectrocloud.atlassian.net/browse/PE-7727 -->

- Fixed an issue that prevented Palette from applying priority classes on critical upgrade pods, leading to scheduling
  errors during cluster upgrades.

<!-- https://spectrocloud.atlassian.net/browse/PE-7809 -->

- Fixed an issue that caused the automatic upgrades task to consume high memory and crash.

<!-- https://spectrocloud.atlassian.net/browse/PE-8018 -->

- Fixed an issue that prevented Palette from deleting some cluster artifacts and journal logs from Edge hosts that have
  been [reset](../clusters/edge/cluster-management/reset-host.md).

<!-- https://spectrocloud.atlassian.net/browse/PE-8064 -->

- Fixed an issue that prevented Palette from clearing NTP values and SSH keys after they have been removed in
  [LocalUI](../clusters/edge/local-ui/local-ui.md), causing the Edge cluster to fail to update successfully.

<!-- https://spectrocloud.atlassian.net/browse/PE-8075 -->

- Fixed an issue that caused JWT tokens issued in [LocalUI](../clusters/edge/local-ui/local-ui.md) to fail signature
  verification.

<!-- https://spectrocloud.atlassian.net/browse/PE-8130 -->

- Fixed an issue that caused Palette to print some sensitive information to the
  [LocalUI](../clusters/edge/local-ui/local-ui.md) audit logs.

### VerteX

#### Features

- Includes all Palette features, improvements, breaking changes, and deprecations in this release. Refer to the
  [Palette section](#palette-enterprise-4.8.b) for more details.

### Automation

:::info

Check out the [CLI Tools](/downloads/cli-tools/) page to find the compatible version of the Palette CLI.

:::

#### Features

- Terraform version 0.28.1 of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) is
  now available. For more details, refer to the Terraform provider
  [release page](https://github.com/spectrocloud/terraform-provider-spectrocloud/releases).
- Crossplane version 0.28.1 of the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) is
  now available.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PLT-2155 -->

- The cluster resources of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) now
  provide the `update_worker_pools_in_parallel`, which controls whether worker pool updates occur in parallel or
  sequentially.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2134 -->

- Fixed an issue that caused the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) to
  incorrectly resolve private registry pack UID for during cluster profile creation, resulting in errors.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2138 -->

- Fixed an issue that caused Terraform changes to be incorrectly detected when `cluster_profile` blocks were reordered
  on the
  [`spectrocloud_cluster_profile` Terraform resource](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_profile).

### Docs and Education

- The Spectro Cloud Ask AI bot is now configured to use a Model Context Protocol (MCP) server. You can integrate it with
  your IDEs and other AI tools to retrieve answers from the Spectro Cloud documentation site. Use the **Ask AI** widget
  and expand the **Use MCP** drop-down menu to get started.

### Packs

<!-- https://spectrocloud.atlassian.net/browse/PAC-3716 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3701 -->

| Pack Name         | Layer      | Non-FIPS           | FIPS               | New Version |
| ----------------- | ---------- | ------------------ | ------------------ | ----------- |
| Argo CD           | Add-on     | :white_check_mark: | :x:                | 9.4.1       |
| Azure Disk        | CSI        | :white_check_mark: | :x:                | 1.34.1      |
| ECK Stack         | Add-on     | :white_check_mark: | :x:                | 0.18.0      |
| ECK Operator      | Add-on     | :white_check_mark: | :x:                | 3.3.0       |
| External Secrets  | Add-on     | :white_check_mark: | :x:                | 2.0.0       |
| Flannel           | CNI        | :white_check_mark: | :x:                | 0.28.1      |
| Karpenter         | Add-on     | :white_check_mark: | :x:                | 1.9.0       |
| Kubernetes (GKE)  | Kubernetes | :white_check_mark: | :x:                | 1.35        |
| Longhorn          | CSI        | :x:                | :white_check_mark: | 1.10.1      |
| Open Policy Agent | Add-on     | :white_check_mark: | :x:                | 3.21.1      |

## February 13, 2026 - Component Updates {#component-updates-2026-07}

The following components have been updated for Palette version 4.8.6 - 4.8.27.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.28.0  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.28.0  |

### Breaking Changes

<!-- https://spectrocloud.atlassian.net/browse/PLT-1854 -->

- The `kubeconfig` and `adminKubeConfig` fields are now marked as sensitive across the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette)
  cluster CRDs . These fields were previously exposed in the resource status and are now protected to prevent unintended
  access.

  Users who require kubeconfig access must explicitly configure `writeConnectionSecretToRef` on the managed resource to
  retrieve the connection details in a secure and controlled manner.

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PCOM-166 -->

- [Artifact Studio](../downloads/artifact-studio.md) now implements AWS Key Management Service (AWS KMS) signing for
  image and artifact signatures. The public key file used for bundle verification has also been updated.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2118 -->

- The
  [`spectrocloud_cluster_aws` Terraform resource](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_aws)
  now provides the `skip_k8s_upgrade` configuration for machine pools. When enabled, the Kubernetes version upgrade for
  this worker pool will be skipped provided that it remains within the allowed N-3 version skew.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2134 -->

- Fixed an issue that caused the
  [`spectrocloud_cluster_profile` Terraform resource](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_profile)
  to fail to resolve the pack UID of Helm packs in OCI registries.

### Packs

<!-- https://spectrocloud.atlassian.net/browse/PAC-3643 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3687 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3670 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3640 -->

| Pack Name                    | Layer      | Non-FIPS           | FIPS               | New Version |
| ---------------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Amazon EBS CSI               | CSI        | :white_check_mark: | :x:                | 1.55.0      |
| Argo CD                      | Add-on     | :white_check_mark: | :x:                | 9.3.7       |
| AWS Application Loadbalancer | Add-on     | :white_check_mark: | :x:                | 3.0.0       |
| External Secrets             | Add-on     | :white_check_mark: | :x:                | 1.3.1       |
| Harbor                       | Add-on     | :white_check_mark: | :x:                | 1.18.1-rev1 |
| Karpenter                    | Add-on     | :white_check_mark: | :x:                | 1.8.6       |
| Kubernetes (EKS)             | Kubernetes | :white_check_mark: | :white_check_mark: | 1.35        |
| Longhorn                     | CSI        | :white_check_mark: | :x:                | 1.10.1      |
| Nginx                        | Add-on     | :white_check_mark: | :x:                | 1.14.3      |
| Prometheus Agent             | Add-on     | :white_check_mark: | :x:                | 28.6.1      |
| Prometheus Operator          | Add-on     | :white_check_mark: | :x:                | 81.3.1      |
| Traefik                      | Add-on     | :white_check_mark: | :x:                | 39.0.0      |

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PAC-3640 -->

- Fixed an issue where the Harbor Nginx service template did not honor the `expose.http.enabled: false` when
  `expose.type: nodePort` was set, resulting in the HTTP NodePort 30002 being created even when it was disabled.

## February 6, 2026 - Component Updates {#component-updates-2026-06}

The following components have been updated for Palette version 4.8.6 - 4.8.27.

| Component                                                                                             | Version |
| ----------------------------------------------------------------------------------------------------- | ------- |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) | 4.8.27  |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)        | 4.8.27  |

### Packs

#### Pack Notes

<!-- https://spectrocloud.atlassian.net/browse/PAC-3662 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3665 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3447 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3588 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3634 -->

| Pack Name                          | Layer      | Non-FIPS           | FIPS               | New Version |
| ---------------------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Amazon EFS                         | CSI        | :white_check_mark: | :x:                | 2.3.0       |
| Argo CD                            | Add-on     | :white_check_mark: | :x:                | 9.3.4       |
| Istio                              | Add-on     | :white_check_mark: | :x:                | 1.28.3      |
| MetalLB                            | Add-on     | :white_check_mark: | :x:                | 0.15.3      |
| Nginx                              | Add-on     | :white_check_mark: | :x:                | 1.13.7      |
| Palette eXtended Kubernetes        | Kubernetes | :white_check_mark: | :white_check_mark: | 1.32.11     |
| Palette eXtended Kubernetes - Edge | Kubernetes | :white_check_mark: | :white_check_mark: | 1.34.2      |
| Palette Optimized RKE2             | Kubernetes | :white_check_mark: | :white_check_mark: | 1.34.2      |
| Palette Optimized RKE2             | Kubernetes | :white_check_mark: | :white_check_mark: | 1.33.6      |
| Palette Optimized RKE2             | Kubernetes | :white_check_mark: | :white_check_mark: | 1.32.10     |
| Palette Optimized RKE2             | Kubernetes | :white_check_mark: | :white_check_mark: | 1.31.14     |
| K3s                                | Kubernetes | :white_check_mark: | :x:                | 1.34.2      |
| K3s                                | Kubernetes | :white_check_mark: | :x:                | 1.33.6      |
| K3s                                | Kubernetes | :white_check_mark: | :x:                | 1.32.10     |
| K3s                                | Kubernetes | :white_check_mark: | :x:                | 1.31.14     |

## February 5, 2026 - Release 4.8.27

The following component updates are applicable to this release:

- [February 6, 2026 - Component Updates](#component-updates-2026-06) <!-- omit in toc -->
- [February 13, 2026 - Component Updates](#component-updates-2026-07) <!-- omit in toc -->
- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Improvements

- The internal Palette Nginx controller has been upgraded to v1.13.7 to address multiple Nginx ingress vulnerabilities.
  Refer to
  [Security Advisory 008 - Nginx ingress Vulnerabilities](../security-bulletins/security-advisories/security-advisories.md#security-advisory-008---nginx-ingress-vulnerabilities)
  for further information.

## January 30, 2026 - Release 4.8.25

The following component updates are applicable to this release:

- [February 6, 2026 - Component Updates](#component-updates-2026-06) <!-- omit in toc -->
- [February 13, 2026 - Component Updates](#component-updates-2026-07) <!-- omit in toc -->
- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->

### Breaking Changes

<!-- https://spectrocloud.atlassian.net/browse/PEM-6205 -->

- The number of IP addresses allocated for autoscaling
  [VMware vSphere clusters](../clusters/data-center/vmware/vmware.md) is now based on the **Maximum size** of the worker
  pool instead of the number of worker nodes currently deployed. This ensures enough IP addresses are reserved upfront
  for the maximum possible scale of the cluster. As a result, updates to existing VMware vSphere clusters may fail if
  the IP pool cannot accommodate the **Maximum size**, and enabling autoscaling on new clusters may fail if the IP
  capacity is insufficient.

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-6205 -->

- Autoscaling is now supported for VMware vSphere clusters using an
  [IP Address Management (IPAM) node pool](../clusters/pcg/manage-pcg/create-manage-node-pool.md) with
  [static placement configured](../clusters/pcg/deploy-pcg/vmware.md#static-placement-configuration).

<!-- https://spectrocloud.atlassian.net/browse/PCP-5753 -->

- Resource limits for core system components can now be adjusted for Day-1 operations by editing the
  `palette-agent-config` ConfigMap in the cluster namespace.

- [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) and
  [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md) version 4.8.25 is now
  available.

<!-- https://https://spectrocloud.atlassian.net/browse/PCOM-160 -->

- Manual disk selection has been enabled for
  [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) and
  [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md) installations.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCP-5517 -->

- Fixed an issue where node groups in EKS clusters were configured with different Classless Inter-Domain Routing (CIDR)
  values in their launch templates.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5764 -->

- Fixed an issue where Azure and GCP clusters using Kubernetes version 1.34.2 and later experienced Kubelet failures due
  to the upstream removal of the `--cloud-config` flag.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5781 -->

- Fixed an issue where worker nodes in static AKS clusters were assigned IP addresses from the control plane subnet
  instead of worker subnet.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9653 -->

- Fixed an issue where self-hosted Palette and Palette VerteX users with the Tenant Viewer role could access password
  reset links via the Palette API.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9672 -->

- Fixed an issue where namespace-scoped RoleBindings could not be created in the Palette UI for clusters with Palette as
  an identity provider (IdP) and automatic role binding disabled.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9693 -->

- Fixed a UI issue where pagination did not work when attempting to replace a cluster profile on a cluster.

## January 30, 2026 - Component Updates {#component-updates-2026-05}

The following components have been updated for Palette version 4.8.6 - 4.8.24.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.27.2  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.27.2  |

<!-- https://spectrocloud.atlassian.net/browse/PLT-1972 -->

- The
  [`spectrocloud_registry_oci` Terraform resource](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/registry_oci)
  now supports registry imports using either the registry ID or the registry name.

### Packs

#### Pack Notes

<!-- https://spectrocloud.atlassian.net/browse/PAC-3587 -->
<!-- prettier-ignore-start -->

- The <VersionedLink text="Antrea" url="/integrations/?pack=antrea" /> pack version 2.5.1 is now Verified and available in the Palette Registry.

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PAC-3374 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3636 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3633 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3637 -->

| Pack Name                    | Layer      | Non-FIPS           | FIPS               | New Version |
| ---------------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Antrea                       | CNI        | :white_check_mark: | :x:                | 2.5.1       |
| Argo CD                      | Add-on     | :white_check_mark: | :x:                | 9.2.4       |
| AWS Application Loadbalancer | Add-on     | :white_check_mark: | :x:                | 2.17.1      |
| Azure Disk                   | CSI        | :white_check_mark: | :x:                | 1.34.0      |
| Flannel                      | CNI        | :white_check_mark: | :x:                | 0.28.0      |
| Flux2                        | Add-on     | :x:                | :white_check_mark: | 2.17.0      |
| Karpenter                    | Add-on     | :white_check_mark: | :x:                | 1.8.5       |
| Kong                         | Add-on     | :white_check_mark: | :x:                | 3.0.2       |
| Kubernetes (EKS)             | Kubernetes | :white_check_mark: | :x:                | 1.34        |
| Kubernetes (GKE)             | Kubernetes | :white_check_mark: | :x:                | 1.34        |
| Palette eXtended Kubernetes  | Kubernetes | :white_check_mark: | :white_check_mark: | 1.34.2      |
| Prometheus Agent             | Add-on     | :white_check_mark: | :x:                | 28.2.1      |
| Prometheus Operator          | Add-on     | :white_check_mark: | :x:                | 80.13.3     |
| Vault                        | Add-on     | :white_check_mark: | :x:                | 0.32.0      |

## January 23, 2026 - Component Updates {#component-updates-2026-04}

The following components have been updated for Palette version 4.8.6 - 4.8.24.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.27.1  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.27.1  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.8.23  |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.8.23  |

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PLT-2095 -->

- The
  [`spectrocloud_cluster_aws`](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_aws),
  [`spectrocloud_cluster_custom_cloud`](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_custom_cloud),
  and
  [`spectrocloud_cluster_maas`](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_maas)
  Terraform resources now provide the `cluster_type` field, which can be set during cluster provisioning. This
  improvement facilitates cluster migration between cloud providers.

<!-- https://spectrocloud.atlassian.net/browse/PLT-1954 -->

- The [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs)
  now provides the `spectrocloud_cluster_brownfield` resource to support cluster import operations.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2094 -->

- Fixed an issue that caused Terraform updates to fail on
  [EKS clusters](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_eks)
  configured with Karpenter managed machine pools.

### Packs

#### Pack Notes

<!-- https://spectrocloud.atlassian.net/browse/PAC-3360 -->

<!-- prettier-ignore-start -->

- The <VersionedLink text="Spectro Kubernetes Dashboard" url="/integrations/?pack=spectro-k8s-dashboard" /> pack version 7.14.0 now provides **Custom** access mode. This mode allows you to provide custom networking values.

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PAC-3374 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3605 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3175 -->

| Pack Name               | Layer      | Non-FIPS           | FIPS               | New Version |
| ----------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Argo CD                 | Add-on     | :white_check_mark: | :x:                | 9.2.0       |
| Amazon EBS CSI          | CSI        | :white_check_mark: | :x:                | 1.54.0      |
| Amazon EFS              | CSI        | :white_check_mark: | :x:                | 3.3.0       |
| Calico                  | CNI        | :x:                | :white_check_mark: | 3.31.3      |
| Calico Network Policy   | Add-on     | :white_check_mark: | :x:                | 3.31.3      |
| External DNS            | Add-on     | :white_check_mark: | :x:                | 1.20.0      |
| External Secrets        | Add-on     | :white_check_mark: | :x:                | 1.2.1       |
| GCE Persistent Disk CSI | CSI        | :white_check_mark: | :x:                | 1.23.3      |
| Karpenter               | Add-on     | :x:                | :white_check_mark: | 1.8.3       |
| Kong                    | Add-on     | :white_check_mark: | :x:                | 3.0.1       |
| Kubernetes Dashboard    | Add-on     | :white_check_mark: | :x:                | 7.14.0      |
| RKE2                    | Kubernetes | :white_check_mark: | :white_check_mark: | 1.33.6      |
| RKE2                    | Kubernetes | :white_check_mark: | :white_check_mark: | 1.32.10     |
| RKE2                    | Kubernetes | :white_check_mark: | :white_check_mark: | 1.31.14     |
| Prometheus Agent        | Add-on     | :white_check_mark: | :x:                | 27.52.0     |
| Prometheus Operator     | Add-on     | :white_check_mark: | :x:                | 80.6.0      |

## January 23, 2026 - Release 4.8.24

The following component updates are applicable to this release:

- [January 23, 2026 - Component Updates](#component-updates-2026-04) <!-- omit in toc -->
- [January 30, 2026 - Component Updates](#component-updates-2026-05) <!-- omit in toc -->
- [February 6, 2026 - Component Updates](#component-updates-2026-06) <!-- omit in toc -->
- [February 13, 2026 - Component Updates](#component-updates-2026-07) <!-- omit in toc -->
- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-9666 -->

- Fixed an issued the caused the `/clusterprofiles` [API](/api/introduction) endpoint to respond slowly.

## January 21, 2026 - Release 4.8.23

The following component updates are applicable to this release:

- [January 23, 2026 - Component Updates](#component-updates-2026-04) <!-- omit in toc -->
- [January 30, 2026 - Component Updates](#component-updates-2026-05) <!-- omit in toc -->
- [February 6, 2026 - Component Updates](#component-updates-2026-06) <!-- omit in toc -->
- [February 13, 2026 - Component Updates](#component-updates-2026-07) <!-- omit in toc -->
- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-9664 -->

- Fixed an issue that prevented
  [cluster role bindings](../clusters/cluster-management/cluster-rbac.md#create-role-bindings) configured with the
  **Group** subject type from being correctly applied.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9663 -->

- Fixed an issue that prevented the **Virtual Machines** tab on clusters configured with the
  [Virtual Machine Orchestrator](../vm-management/vm-management.md) from displaying correctly.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9665 -->

- Fixed an issue that prevented
  [cluster profile versions](../profiles/cluster-profiles/modify-cluster-profiles/version-cluster-profile.md) from being
  displayed correctly on the **Profile** tab of Palette clusters.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9656 -->

- Fixed an issue that prevented Palette from correctly loading the **Events** tab on
  [Edge hosts](../clusters/edge/edge.md) when the **Tenant Admin** scope is selected.

## January 19, 2026 - Release 4.8.22

The following component updates are applicable to this release:

- [January 23, 2026 - Component Updates](#component-updates-2026-04) <!-- omit in toc -->
- [January 30, 2026 - Component Updates](#component-updates-2026-05) <!-- omit in toc -->
- [February 6, 2026 - Component Updates](#component-updates-2026-06) <!-- omit in toc -->
- [February 13, 2026 - Component Updates](#component-updates-2026-07) <!-- omit in toc -->
- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Features

<!-- https://spectrocloud.atlassian.net/browse/PCOM-110 -->
<!-- prettier-ignore-start -->
- [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) and
  [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md) version 4.8.22 is now
  available. This version uses the following components internally:
  - <VersionedLink text="Palette eXtended Kubernetes" url="/integrations/packs/?pack=kubernetes" /> 1.33.5
  - <VersionedLink text="Calico" url="/integrations/packs/?pack=cni-calico" />  3.31.2
  - <VersionedLink text="Piraeus CSI" url="/integrations/packs/?pack=piraeus-csi" /> 2.10.1
  - <VersionedLink text="Zot Registry" url="/integrations/packs/?pack=zot-registry" /> 0.1.89

<!-- prettier-ignore-end -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCP-5856 -->

- Fixed an issue that caused Palette deployments and cluster updates to become stuck due to incorrectly configured
  default resource limits.

## January 18, 2026 - Release 4.8.21 {#release-notes-4.8.a}

The following component updates are applicable to this release:

- [January 23, 2026 - Component Updates](#component-updates-2026-04) <!-- omit in toc -->
- [January 30, 2026 - Component Updates](#component-updates-2026-05) <!-- omit in toc -->
- [February 6, 2026 - Component Updates](#component-updates-2026-06) <!-- omit in toc -->
- [February 13, 2026 - Component Updates](#component-updates-2026-07) <!-- omit in toc -->
- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Security Notices

- Review the [Security Bulletins](../security-bulletins/reports/reports.mdx) page for the latest security advisories.

### Palette Enterprise {#palette-enterprise-4.8.a}

#### Breaking Changes {#breaking-changes-4.8.a}

<!-- https://spectrocloud.atlassian.net/browse/PEM-6547 -->

- Users with the `cluster.delete` permission are no longer allowed to download the cluster
  [admin kubeconfig](../clusters/cluster-management/kubeconfig.md) file. This operation is now controlled using the
  `cluster.adminKubeconfigDownload` permission, giving system administrators fine-grained control over cluster admin
  access.

  The `cluster.adminKubeconfigDownload` permission is part of the following system roles:

  - [Tenant Admin](../user-management/palette-rbac/tenant-scope-roles-permissions.md#admin)
  - [Tenant Project Admin](../user-management/palette-rbac/tenant-scope-roles-permissions.md#project)
  - [Project Admin](../user-management/palette-rbac/project-scope-roles-permissions.md#project)
  - [Cluster Admin](../user-management/palette-rbac/project-scope-roles-permissions.md#cluster)
  - [Resource Cluster Admin](../user-management/palette-rbac/resource-scope-roles-permissions.md#cluster)

  Existing users with system roles that include the `cluster.delete` permission automatically receive the new
  `cluster.adminKubeconfigDownload` permission. System administrators must grant the new permission manually to existing
  users granted access through custom roles.

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PEM-8534 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-8796 -->

- [Cluster templates](../cluster-templates/cluster-templates.md) provide a new way to enforce consistent configurations
  and prevent drift across multiple clusters. With cluster templates, you define and enforce the desired state and
  lifecycle of clusters by combining [cluster profiles](../profiles/cluster-profiles/cluster-profiles.md) with
  operational [policies](../cluster-templates/create-cluster-template-policies/create-cluster-template-policies.md) into
  a single, reusable governance blueprint, allowing you to deploy, manage, and upgrade a synchronized fleet of clusters
  with minimal effort. Refer to our [Cluster Templates](../cluster-templates/cluster-templates.md) guide for more
  information.

<!-- https://spectrocloud.atlassian.net//browse/PCP-5625 -->

- [AWS Dedicated Hosts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html) are now
  supported for AWS IaaS clusters. This feature allows you to launch your cluster nodes on physical servers that are
  dedicated for your use, providing additional isolation and compliance benefits. Refer to the
  [Create and Manage AWS IaaS Cluster](../clusters/public-cloud/aws/create-cluster.md) and
  [AWS Architecture](../clusters/public-cloud/aws/architecture.md#dedicated-hosts) guides for more information.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5279 -->

- [Worker node pools](../clusters/cluster-management/node-pool.md#worker-node-pool) now support configuring custom
  `maxSurge` and `maxUnavailable` values for rolling updates, offering more flexibility in managing cluster capacity
  during updates.

<!-- https://spectrocloud.atlassian.net//browse/PEM-7283 -->

- [Zarf OCI registries](../registries-and-packs/registries/oci-registry/add-oci-zarf.md) now support synchronization,
  allowing public Zarf packages to be automatically imported into Palette. This setting is only available for new OCI
  registries and is disabled by default on existing registries. This setting is immutable and cannot be changed once the
  OCI registry is added to Palette.

<!-- https://spectrocloud.atlassian.net/browse/PCP-4241 -->

- Clusters now support using either the built-in Palette integrated cert-manager feature or the Cert Manager 1.19.1
  add-on pack. This provides a more flexible and modular approach to
  [certificate management](../clusters/cluster-management/cert-manager-addon.md).

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-6649 -->

- You can now add OCI Helm registries that do not require authentication to Palette. This allows you to leverage
  publicly available OCI Helm Charts in your cluster profiles. Refer to the
  [Add OCI Helm Registry](../registries-and-packs/registries/oci-registry/add-oci-helm.md) guide to learn more.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5284 -->

- [CloudStack Clusters](../clusters/data-center/cloudstack/create-manage-cloudstack-clusters.md) now support the
  template names for machine image configuration, allowing users to customize machine images for individual node pools,
  similar to how Amazon EKS clusters handle AMI selections.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5558 -->

- All infrastructure providers now support adding
  [annotations](https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/) to either control plane
  or worker nodes (infrastructure dependent), allowing system administrators to provide node-level customization.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5283 -->

- All infrastructure providers now support [kubeadm](https://kubernetes.io/docs/reference/setup-tools/kubeadm/)
  overrides for worker node pools, allowing workloads to meet specific operational or environmental requirements.

<!-- https://spectrocloud.atlassian.net//browse/PCP-5415 -->

- Velero has been upgraded to version 1.17, which is used internally by Palette for backing up and restoring clusters.
  Existing clusters with backups configured will be automatically updated to Velero version 1.17, ensuring continuous
  access to backup and restore functionality. Refer to the
  [Backup and Restore](../clusters/cluster-management/backup-restore/backup-restore.md) page to learn more about backup
  and restore tools in Palette.

<!-- https://spectrocloud.atlassian.net//browse/PEM-9468 -->

- Palette's internal database, MongoDB, has been upgraded to version 7.0.28.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9143 -->

- The `nginx.ingress.kubernetes.io/proxy-body-size` field allows you to configure the request body size limit of the
  Nginx ingress controller deployed by Palette.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCP-5372 -->

- Fixed an issue that caused the Palette API to fail to update the `metadata.machineUid` field after nodes are repaved
  during Kubernetes upgrades.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5440 -->

- Fixed an issue that caused Palette to fail to update the `controlPlaneEndpoint` field when applying updates on
  [MAAS](../clusters/data-center/maas/maas.md) clusters.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5490 -->

- Fixed an issue that prevented Palette from removing `cert-renewal-plan` resources that are no longer required for
  automatic resource upgrades.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5547 -->
<!-- prettier-ignore-start -->

- Fixed an issue that caused deployment failures for EKS clusters with both ImageSwap enabled and the <VersionedLink text="AWS VPC CNI (Helm)" url="/integrations/packs/?pack=cni-aws-vpc-eks-helm"  />.

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PEM-9426 -->

- Fixed an issue that prevented Palette from correctly assigning users to teams if the team was not listed on the first
  page in **Users & Teams > Teams**.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5753 -->

- Fixed an issue that prevented Palette from correctly applying configuration updates specified in manifest files for
  `ally` and `palette-controller-manager` resources on newly created clusters.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9484 -->

- Fixed an issue that prevented Palette from masking API responses containing cloud account fields.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9490 -->

- Fixed an issue that prevented AKS clusters with static placement from deploying with custom VNets.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9359  -->

- Fixed an issue where cluster profile changes were intermittently not propagated to workload clusters due to a race
  condition in the image resolution process.

<!-- https://spectrocloud.atlassian.net/browse/OPS-8332 -->

- The image `imageswap-init:v1.5.3-spectro-4.7.a` was recreated due to a missing dependency.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.8.21 Palette release is 4.8.8.

:::

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PE-7656 -->

- [Local UI](../clusters/edge/local-ui/local-ui.md) now supports network settings configuration without needing to
  restart the cluster. You can configure network interface controllers (NICs), virtual local area network (VLAN)
  interfaces, bonds, and bridges. Refer to the
  [Configure Network Interfaces in Local UI](../clusters/edge/local-ui/host-management/configure-network-interfaces.md)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-7647 -->

- The EdgeForge workflow now enables the creation of MAAS-compatible images. Refer to
  [Build MAAS Image](../clusters/edge/edgeforge-workflow/palette-canvos/build-maas-image.md) to learn how to create
  custom MAAS images for Palette Edge and
  [Deploy Edge Hosts on MAAS](../clusters/edge/site-deployment/maas-deployment.md) for step-by-step instructions on
  uploading images to MAAS and deploying Edge hosts using the MAAS UI.

<!-- https://spectrocloud.atlassian.net/browse/PE-5843 -->

- The EdgeForge workflow now supports the creation of images that support Edge cluster deployment on
  [Amazon EC2](https://aws.amazon.com/ec2/). The `aws-cloud-image` target takes a CanvOS raw disk image and imports it
  into AWS, creating and registering an Amazon Machine Image (AMI) that can be used to launch EC2 instances. Refer to
  the [Build AWS Cloud Images](../clusters/edge/edgeforge-workflow/palette-canvos/build-aws-cloud-image.md) guide for
  further information.

#### Improvements

<!-- https://spectrocloud.atlassian.net//browse/PE-7782 -->

- [Trusted Boot](../clusters/edge/trusted-boot/trusted-boot.md) has exited Tech Preview and is now ready for production
  workloads.

<!-- https://spectrocloud.atlassian.net//browse/PE-7472 -->

<!-- prettier-ignore-start -->

- The <VersionedLink text="Canonical Kubernetes" url="/integrations/packs/?pack=kubernetes-ck8s" /> versions 1.32.8 and 1.33.3 have been updated to use `etcd` as the datastore, replacing `k8s-dqlite`.

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net//browse/PE-7657 -->

- The Edge [Terminal User Interface (TUI)](../clusters/edge/site-deployment/site-installation/initial-setup.md) has been
  upgraded to Kairos version 3.5.9. The TUI now allows you to customize the color scheme and disable advanced settings,
  such as user accounts and SSH keys.

<!-- https://spectrocloud.atlassian.net/browse/PE-7856  -->

- The Edge [Terminal User Interface (TUI)](../clusters/edge/site-deployment/site-installation/initial-setup.md) now
  allows IP address updates after cluster creation, including changing from static IP to DHCP.

<!-- https://spectrocloud.atlassian.net/browse/PE-7828 -->

- Graphics Processing Unit (GPU) specifications for Edge hosts can now be retrieved for non-Nvidia devices and devices
  without the `nvidia-smi` command-line interface (CLI) installed. Palette automatically displays GPU information for
  Edge hosts with certain GPU vendor-model combinations; for other GPUs, Palette sources the information using the
  vendor-specific driver or CLI installed on the Edge host. If GPU information cannot be pulled automatically, users can
  provide GPU information manually via the `user-data` file (Appliance and Agent mode) or with a
  `custom-hardware-specs-lookup.json` file (Appliance mode only). Refer to
  [Prepare User Data and Argument Files](../clusters/edge/edgeforge-workflow/prepare-user-data.md#configure-gpu-specifications-optional)
  for more information.

<!-- https://spectrocloud.atlassian.net//browse/PE-7322 -->

- A new `FORCE_INTERACTIVE_INSTALL` flag has been added to the
  [`.arg` file](../clusters/edge/edgeforge-workflow/palette-canvos/arg.md). When enabled, the **Palette Edge Interactive
  Installer** is selected by default in the GRUB menu on first boot, allowing manual disk selection for ISO-based
  installations.

#### Deprecations and Removals

- The `stylus.installationMode`
  [Edge Installer Configuration](../clusters/edge/edge-configuration/installer-reference.md) flag is no longer
  available. Use the `stylus.managementMode` flag instead, which has two allowed values: `central`, which means the Edge
  host is connected to Palette, and `local`, which means the Edge host has no connection to a Palette instance. Refer to
  the [Prepare User Data](../clusters/edge/edgeforge-workflow/prepare-user-data.md) guide for further information.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCP-4938 -->

- Fixed an issue that caused [Local UI](../clusters/edge/local-ui/local-ui.md) to display a **Running** status while
  pack updates were still being applied.

<!-- https://spectrocloud.atlassian.net/browse/PE-7504 -->

- Fixed an issue that caused some CoreDNS pods to enter the `CrashLoopBackOff` state on Edge clusters whose hosts run
  Ubuntu 24.04 with a Unified Kernel Image (UKI).

<!-- https://spectrocloud.atlassian.net/browse/PE-7625 -->

- Fixed an issue that caused stale User Data Protocol (UDP) sessions to appear in the `conntrack` table on Edge hosts
  that have been disconnected and reconnected from the Local Area Network (LAN) cable.

<!-- https://spectrocloud.atlassian.net/browse/PE-7702 -->

- Fixed an issue that prevented
  [registry mapping rules](../clusters/edge/edge-configuration/installer-reference.md#registry-mapping-rules) from
  working with local registries.

<!-- https://spectrocloud.atlassian.net/browse/PE-7786 -->

- Fixed an issue that caused Edge reset operations to fail on nodes whose `COS_PERSISTENT` partition is LUKS-encrypted.

<!-- https://spectrocloud.atlassian.net/browse/PE-7862 -->

- Fixed an issue that caused the Edge
  [Terminal User Interface (TUI)](../clusters/edge/site-deployment/site-installation/initial-setup.md) to display the
  Local UI address with the `http` prefix instead of `https`.

### VerteX

#### Features

- Includes all Palette features, improvements, breaking changes, and deprecations in this release. Refer to the
  [Palette section](#palette-enterprise-4.8.a) for more details.

- <TpBadge /> Palette VerteX now supports deploying Azure IaaS clusters to [Azure Government Secret
  cloud](https://azure.microsoft.com/en-us/explore/global-infrastructure/government/national-security), providing
  flexibility for organizations that need to meet stringent security requirements. Refer to the [Register and Manage
  Azure Cloud Account](../clusters/public-cloud/azure/azure-cloud.md#azure-government-secret-cloud) and [Create and
  Manage Azure IaaS Cluster](../clusters/public-cloud/azure/create-azure-cluster.md) guides for more information.

### Virtual Machine Orchestrator (VMO)

#### Improvements

<!-- https://spectrocloud.atlassian.net//browse/PEM-9039 -->

- The KubeVirt version has been upgraded to v1.7. Other components of the VMO pack have also been upgraded, enhancing
  system reliability and security.

<!-- https://spectrocloud.atlassian.net//browse/PEM-8306 -->

- The Virtual Machine Orchestrator (VMO) now supports the persistent EFI parameter, enhancing support for airgapped use
  cases. Previously, VM creation only supported Secure Boot under bootloader.efi and omitted persistent.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-8574 -->

- Fixed an issue that caused [VM migration](../vm-management/vm-migration-assistant/create-migration-plans.md) to fail
  due to `Missing smm: true` errors on VMs with secure boot enabled.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9294 -->

- Fixed an issue that prevented [private CA Certificate](../vm-management/configure-private-ca-certificate.md)
  configurations from being correctly applied.

### Automation

:::info

Check out the [CLI Tools](/downloads/cli-tools/) page to find the compatible version of the Palette CLI.

:::

#### Features

- Terraform version 0.27.0 of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) is
  now available. For more details, refer to the Terraform provider
  [release page](https://github.com/spectrocloud/terraform-provider-spectrocloud/releases).
- Crossplane version 0.27.0 of the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) is
  now available.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PLT-2101 -->

- [Palette CLI](../automation/palette-cli/palette-cli.md) version 4.8.5 now includes the `--acknowledge-banner` flag on
  the [login](../automation/palette-cli/commands/login.md) command, allowing CI/CD environments to skip manual banner
  acceptance.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2092 -->
<!-- https://spectrocloud.atlassian.net/browse/PLT-2056 -->

- The cluster resources of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) now
  support configuring additional annotations and labels, as well machine pool update strategies. Additionally, the
  cluster resources now support time zone configuration, ensuring that maintenance tasks like upgrades execute at the
  appropriate local time for the cluster.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2073 -->

- The
  [`spectrocloud_cluster_apache_cloudstack` resource](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_apache_cloudstack)
  now supports template names for machine image configuration, allowing users to customize machine images for individual
  node pools.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2017 -->

- The
  [`spectrocloud_registry_oci` resource](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/registry_oci)
  now includes the `wait_for_sync` field, allowing you to wait for the OCI registry to complete its initial
  synchronization before marking the resource as created or updated. This operation is supported for Zarf and Helm
  registries.

### Packs

#### Pack Notes

<!-- https://spectrocloud.atlassian.net//browse/PEM-7631 -->

- The [Spectro Kubernetes Dashboard](../clusters/cluster-management/spectro-kubernetes-dashboard.md) pack is now
  supported on AWS EKS clusters.

<!-- https://spectrocloud.atlassian.net/browse/PAC-3418 -->

<!-- prettier-ignore-start -->

- <VersionedLink text="Kubernetes (AKS)" url="/integrations/packs/?pack=kubernetes-aks" /> version 1.34 now supports the configuration of pod CIDR and service ClusterIP ranges.

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PAC-2620 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3541 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3446 -->
<!-- https://spectrocloud.atlassian.net/browse/PCOM-150 -->

| Pack Name                          | Layer      | Non-FIPS           | FIPS               | New Version |
| ---------------------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Amazon EBS CSI                     | CSI        | :white_check_mark: | :x:                | 1.53.0      |
| AWS Application Loadbalancer       | Add-on     | :white_check_mark: | :x:                | 2.17.0      |
| AWS Cluster Autoscaler             | Add-on     | :white_check_mark: | :x:                | 1.35.0      |
| Argo CD                            | CSI        | :white_check_mark: | :x:                | 9.1.7       |
| Argo CD                            | CSI        | :white_check_mark: | :x:                | 9.1.6       |
| Argo CD                            | CSI        | :white_check_mark: | :x:                | 9.1.4       |
| Calico                             | CNI        | :white_check_mark: | :x:                | 3.31.3      |
| Cert Manager                       | Add-on     | :white_check_mark: | :x:                | 1.19.1      |
| Cilium                             | CNI        | :white_check_mark: | :x:                | 1.18.4      |
| Crossplane                         | Add-on     | :white_check_mark: | :x:                | 2.1.1       |
| External DNS                       | Add-on     | :white_check_mark: | :x:                | 0.19.0      |
| External Secrets                   | Add-on     | :white_check_mark: | :x:                | 1.2.0       |
| External Secrets                   | Add-on     | :white_check_mark: | :x:                | 1.1.1       |
| Flux2                              | Add-on     | :white_check_mark: | :x:                | 2.17.2      |
| GCE Persistent Disk CSI            | CSI        | :white_check_mark: | :x:                | 1.22.5      |
| Istio                              | Add-on     | :white_check_mark: | :x:                | 1.28.2      |
| Karpenter                          | Add-on     | :white_check_mark: | :x:                | 1.8.3       |
| Kubernetes (AKS)                   | Kubernetes | :white_check_mark: | :white_check_mark: | 1.34        |
| Local Path Provisioner             | CSI        | :white_check_mark: | :white_check_mark: | 0.0.32      |
| Reloader                           | Add-on     | :white_check_mark: | :x:                | 1.4.12      |
| Reloader                           | Add-on     | :white_check_mark: | :x:                | 1.4.11      |
| Nginx                              | Add-on     | :white_check_mark: | :x:                | 1.14.1      |
| Palette eXtended Kubernetes - Edge | Kubernetes | :white_check_mark: | :white_check_mark: | 1.33.6      |
| Palette eXtended Kubernetes - Edge | Kubernetes | :white_check_mark: | :white_check_mark: | 1.32.10     |
| Palette eXtended Kubernetes - Edge | Kubernetes | :white_check_mark: | :white_check_mark: | 1.31.14     |
| Prometheus Agent                   | Add-on     | :white_check_mark: | :x:                | 27.51.0     |
| Prometheus Operator                | Add-on     | :white_check_mark: | :x:                | 80.4.2      |
| Zot Registry                       | Add-on     | :white_check_mark: | :white_check_mark: | 0.1.89-rev1 |

#### Deprecations and Removals

<!-- prettier-ignore-start -->

- <VersionedLink text="Cert Manager" url="/integrations/packs/?pack=certmanager" /> pack versions 1.1.0, 1.7.1, and 1.9.1 are now deprecated. Upgrade your workloads to use Cert Manager pack version 1.19.1 or later.
- The <VersionedLink text="Spectro Kubernetes Dashboard" url="/integrations/packs/?pack=spectro-k8s-dashboard" /> and <VersionedLink text="Kubernetes Dashboard" url="/integrations/packs/?pack=k8s-dashboard" /> packs are now deprecated. This is due to the archiving of upstream projects.

<!-- prettier-ignore-end -->

## December 30, 2025 - Release 4.8.16

The following component updates are applicable to this release:

- [January 23, 2026 - Component Updates](#component-updates-2026-04) <!-- omit in toc -->
- [January 30, 2026 - Component Updates](#component-updates-2026-05) <!-- omit in toc -->
- [February 6, 2026 - Component Updates](#component-updates-2026-06) <!-- omit in toc -->
- [February 13, 2026 - Component Updates](#component-updates-2026-07) <!-- omit in toc -->
- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Improvements

<!-- prettier-ignore-start -->
<!-- PCP-5639 -->
- The process of deploying AWS EKS clusters using <VersionedLink text="Cilium" url="/integrations/packs/?pack=cni-cilium-oss" /> has been streamlined. Users no longer need to disable the `kube-proxy` and `aws-node` DaemonSets or update the `charts.cilium.k8sServiceHost` parameter during deployment. Refer to [Create and Manage AWS EKS Cluster](../clusters/public-cloud/aws/eks.md) for the updated deployment process.

<!-- prettier-ignore-end -->

<!-- PCP-5648 -->

- Two subnets can now be configured for MAAS LXD workload clusters using the Kubernetes layer of your MAAS cluster
  profile. One subnet is designed for the preboot execution environment (PXE), which is used for the initial booting and
  provisioning of LXD virtual machines. The other subnet is used to configure static IP addresses for workload traffic.
  Refer to
  [Create and Manage MAAS Clusters Using LXD VMs](../clusters/data-center/maas/create-manage-maas-lxd-clusters.md#deploy-a-workload-cluster-with-lxd-vms-as-control-plane-nodes)
  for more information.

### Bug Fixes

<!-- PCP-5701 -->

- Fixed an issue where cluster profile updates were not applied to clusters until restarting the
  `cluster-management-agent` pod.

<!-- PE-7738 -->

- Fixed an issue where CoreDNS entered a crash loop after node reboots in Rocky Linux RKE2 FIPS clusters.

<!-- prettier-ignore-start -->
<!-- PEM-9432 -->
- Fixed a compatibility issue between the <VersionedLink text="Virtual Machine Orchestrator (VMO)" url="/integrations/packs/?pack=virtual-machine-orchestrator" /> and <VersionedLink text="Palette eXtended Kubernetes - Edge (PXK-E)" url="/integrations/packs/?pack=edge-k8s" /> packs.
<!-- prettier-ignore-end -->

### Packs

#### Pack Notes

<!-- prettier-ignore-start -->
<!-- PAC-3145 -->
- <VersionedLink text="Kubernetes (EKS)" url="/integrations/packs/?pack=kubernetes-eks" /> pack version 1.33 is now available. Due to a [known issue](./known-issues.md), if configuring Palette as your Identity Provider (IdP), you must add `identityProviderConfigName: "eks-oidc"` to the Kubernetes layer of your cluster profile.

    ```yaml {3}
    managedControlPlane:
      oidcIdentityProvider:
        identityProviderConfigName: "eks-oidc"
    ```
<!-- prettier-ignore-end -->

## December 19, 2025 - Component Updates {#component-updates-2025-51}

The following components have been updated for Palette version 4.8.6 - 4.8.12.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.26.2  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.26.2  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.8.12  |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.8.12  |

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2068 -->

- Fixed an issue that caused duplicate cluster packs errors to appear when Terraform
  [`spectrocloud_cluster_profile`](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_profile)
  updates triggered API validation errors.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2069 -->

- Fixed an issue that caused certain Day-2 cluster operations to fail for clusters with the Terraform
  [`spectrocloud_addon_deployment`](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/addon_deployment)
  resource.

### Packs

#### Pack Notes

<!-- https://spectrocloud.atlassian.net/browse/PAC-3285 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3350 -->
<!-- prettier-ignore-start -->

- <VersionedLink text="Harbor" url="/integrations/packs/?pack=harbort"/> pack version 1.18.1 now supports configuring HTTP access. Refer to the pack <VersionedLink text="Additional Details" url="/integrations/packs/?pack=harbor&tab=custom"/> tab for further information. 

- Users can now use Ubuntu 22.04 on [VMware](../clusters/data-center/vmware/vmware.md), [Azure](../clusters/public-cloud/azure/azure-cloud.md), and [MAAS](../clusters/data-center/maas/maas.md) clusters using the FIPS <VersionedLink text="Palette eXtended Kubernetes" url="/integrations/packs/?pack=kubernetes" /> pack version 1.33.5.

<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PAC-3504 -->

| Pack Name                    | Layer  | Non-FIPS           | FIPS               | New Version |
| ---------------------------- | ------ | ------------------ | ------------------ | ----------- |
| Calico                       | CNI    | :x:                | :white_check_mark: | 3.31.2      |
| Harbor                       | Add-on | :white_check_mark: | :x:                | 1.18.1      |
| Istio                        | Add-on | :white_check_mark: | :x:                | 1.28.1      |
| Kong                         | Add-on | :white_check_mark: | :x:                | 3.0.0       |
| Prometheus Agent             | Add-on | :white_check_mark: | :x:                | 27.49.0     |
| Prometheus Operator          | Add-on | :white_check_mark: | :x:                | 79.11.0     |
| Spectro Kubernetes Dashboard | Add-on | :white_check_mark: | :x:                | 7.13.0      |
| Ubuntu (Azure)               | OS     | :x:                | :white_check_mark: | 22.04       |
| Ubuntu (MAAS)                | OS     | :x:                | :white_check_mark: | 22.04       |
| Ubuntu (vSphere)             | OS     | :x:                | :white_check_mark: | 22.04       |

## December 17, 2025 - Release 4.8.12

The following component updates are applicable to this release:

- [December 19, 2025 - Component Updates](#component-updates-2025-51) <!-- omit in toc -->
- [January 23, 2026 - Component Updates](#component-updates-2026-04) <!-- omit in toc -->
- [January 30, 2026 - Component Updates](#component-updates-2026-05) <!-- omit in toc -->
- [February 6, 2026 - Component Updates](#component-updates-2026-06) <!-- omit in toc -->
- [February 13, 2026 - Component Updates](#component-updates-2026-07) <!-- omit in toc -->
- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PCP-4786 -->

- <TpBadge /> Palette now supports the cluster provisioning and management of CloudStack clusters. Refer to the
  [CloudStack](../clusters/data-center/cloudstack/cloudstack.md) section for further information. Review the active
  known issues that affect CloudStack on the [Known Issues](./known-issues.md) page.

- Terraform version 0.26.1 of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) is
  now available. For more details, refer to the Terraform provider
  [release page](https://github.com/spectrocloud/terraform-provider-spectrocloud/releases).

- Crossplane version 0.26.1 of the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) is
  now available.

<!-- https://spectrocloud.atlassian.net/browse/PLT-1986  https://spectrocloud.atlassian.net/browse/PLT-1995 -->

- The [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs)
  and [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette)
  now support CloudStack.

  - The `spectrocloud_cloudaccount_apache_cloudstack` data source supports the creation of CloudStack cloud accounts.
  - The `spectrocloud_cluster_apache_cloudstack` resource supports configuration and deployment of CloudStack clusters.

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-8906 -->

- The KubeVirt version used by the Palette [Virtual Machine Orchestrator](../vm-management/vm-management.md) is now
  v1.6.2.

<!-- https://spectrocloud.atlassian.net/browse/PEM-8172 -->

- The `virt-v2v` version used by the Palette
  [Virtual Machine Migration Assistant](../vm-management/vm-migration-assistant/vm-migration-assistant.md) is now
  v2.9.0.

  As part of the upgrade, the
  [VMware Virtual Disk Development Kit (VDDK) image](https://developer.broadcom.com/sdks/vmware-virtual-disk-development-kit-vddk/latest)
  is now a requirement for migrations. This image was previously optional but is now necessary for the migration
  process. Refer to the [Create Source Providers](../vm-management/vm-migration-assistant/create-source-providers.md)
  guide for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-7479 -->

- The default timeout of [Local UI](../clusters/edge/local-ui/local-ui.md) JWT tokens has been reduced to 15 minutes.
  Additionally, tokens are now revoked upon log out.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5500 https://spectrocloud.atlassian.net/browse/PCP-5594 -->

- The dependencies of the `imageswap` and `imageswap-init` Palette images were updated to the latest versions, ensuring
  that they have the latest security patches. Additionally, the `ubuntu-systemd` image has been removed from Palette.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9158 -->

- The performance of the `/clusterprofiles` [Palette API](/api/introduction) endpoint has been improved.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCP-5551 -->

- Fixed an issue that caused [EKS clusters](../clusters/public-cloud/aws/eks.md) to fail to provision due to missing
  retry logic for trust policy ConfigMaps.

<!-- https://spectrocloud.atlassian.net/browse/PE-7790 -->
<!-- prettier-ignore-start -->
- Fixed an issue that caused Day-2 operations to fail on Palette [Edge clusters](../clusters/edge/edge.md) configured with
external provider registries in the <VersionedLink text="Palette eXtended Kubernetes Edge (PXK-E)
" url="/integrations/packs/?pack=edge-k8s"/> pack.
<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PLT-2026 -->
- Fixed an issue that caused add-on deployments provisioned through the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) to
  remain in an unrecoverable, unhealthy state following a deployment error, even after fixing the root cause.

<!-- https://spectrocloud.atlassian.net/browse/PAC-3502 -->
<!-- prettier-ignore-start -->
- Fixed an issue that prevented the <VersionedLink text="Bring Your Own OS (BYOOS)" url="/integrations/packs/?pack=generic-byoi"/> pack from being available to CloudStack clusters.
<!-- prettier-ignore-end -->

<!-- https://spectrocloud.atlassian.net/browse/PE-7871 -->
- Fixed an issue that prevented [agent mode](../deployment-modes/agent-mode/agent-mode.md) from retaining network configurations after boot.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9332 -->
- Fixed an issue that caused the [Virtual Machine Migration Assistant](../vm-management/vm-migration-assistant/vm-migration-assistant.md) plans to fail due to `PodSecurity` violation errors.

<!-- https://spectrocloud.atlassian.net/browse/PE-7817 -->
- Fixed an issue that caused [content bundle builds](../clusters/edge/edgeforge-workflow/palette-canvos/build-content-bundle.md) configured on encrypted partitions to become stuck.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5574 -->
- Fixed an issue that caused multiple versions of the `spectro-reach` image to be installed in [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) and [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md).

<!-- https://spectrocloud.atlassian.net/browse/PCP-5573 -->
- Fixed an issue that caused an incorrect version of the `palette-agent` image to be referenced by the Palette `ally` service.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9217 -->
- Fixed an issue that prevented the **Delete** action from correctly displaying for [cluster templates](../cluster-templates/cluster-templates.md) in the Palette UI.

<!-- https://spectrocloud.atlassian.net/browse/PEM-9350 -->
- Fixed an issue that caused Windows 25 server VMs to become inaccessible after being migrated using the [Virtual Machine Migration Assistant](../vm-management/vm-migration-assistant/vm-migration-assistant.md).

<!-- https://spectrocloud.atlassian.net/browse/PEM-9395 -->
- Fixed an issue that caused the [CloudStack](../clusters/data-center/cloudstack/cloudstack.md) PCG type to appear under **Tenant Settings** even though it was disabled using a system administration [feature flag](../enterprise-version/system-management/feature-flags.md).

### Packs

#### Pack Notes

<!-- https://spectrocloud.atlassian.net/browse/PAC-3334 -->
- The following packs support [CloudStack](../clusters/data-center/cloudstack/cloudstack.md) deployment:
  - Ubuntu 24.04
  - Palette eXtended Kubernetes versions 1.31.14, 1.32.10, and 1.33.6
  - Calico 3.30.3-rev1
  - CloudStack CSI 2.5.0

<!-- https://spectrocloud.atlassian.net/browse/PAC-3492 https://spectrocloud.atlassian.net/browse/PAC-3445 -->
| Pack Name                   | Layer      | Non-FIPS           | FIPS               | New Version |
| --------------------------- | ---------- | ------------------ | ------------------ | ----------- |
| Azure Disk                  | Storage    | :white_check_mark: | :x:                | 1.33.7      |
| External Secrets Operator   | Add-on     | :white_check_mark: | :x:                | 1.1.0       |
| GCE Persistent Disk CSI     | Storage    | :white_check_mark: | :x:                | 1.22.4      |
| Nvidia GPU Operator         | Add-on     | :white_check_mark: | :x:                | 25.10.1     |
| Palette eXtended Kubernetes | Kubernetes | :white_check_mark: | :white_check_mark: | 1.33.6      |
| Palette eXtended Kubernetes | Kubernetes | :white_check_mark: | :white_check_mark: | 1.32.10     |
| Palette eXtended Kubernetes | Kubernetes | :white_check_mark: | :white_check_mark: | 1.31.14     |
| Prometheus Agent            | Add-on     | :white_check_mark: | :x:                | 27.47.0     |
| Prometheus Operator         | Add-on     | :white_check_mark: | :x:                | 79.8.2      |
| Volume Snapshot Controller  | Add-on     | :white_check_mark: | :x:                | 8.4.0       |
| vSphere CSI                 | Storage    | :white_check_mark: | :white_check_mark: | 3.6.0       |

## December 12, 2025 - Component Updates {#component-updates-2025-50}

The following components have been updated for Palette version 4.8.6 - 4.8.9.

| Component                                                                                             | Version |
| ----------------------------------------------------------------------------------------------------- | ------- |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) | 4.8.10  |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)        | 4.8.10  |

Review the active known issues that affect this component update on the [Known Issues](./known-issues.md) page.

### Bug Fixes

- Fixed an issue that caused [`stylus`](../clusters/edge/edge-configuration/installer-reference.md) to incorrectly map
  some image references.

## December 5, 2025 - Component Updates {#component-updates-2025-49}

The following components have been updated for Palette version 4.8.6 - 4.8.9.

### Improvements

<!-- prettier-ignore-start -->

- The <VersionedLink text="Piraeus CSI" url="/integrations/?pack=piraeus-csi" /> version used in the [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) and [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md) has been upgraded to 2.10.1.

<!-- prettier-ignore-end -->

### Packs

#### Pack Notes

<!-- prettier-ignore-start -->

- The <VersionedLink text="Azure CNI" url="/integrations/packs/?pack=cni-azure"/> pack now supports the overlay networking model using the **Overlay** preset.
- The <VersionedLink text="Kubernetes (EKS)" url="/integrations/packs/?pack=kubernetes-eks"/> pack now supports the configuration of custom service CIDRs. Refer to the pack <VersionedLink text="Additional Details" url="/integrations/packs/?pack=kubernetes-eks&tab=custom"/> tab for further information.
- The <VersionedLink text="AWS VPC CNI (Helm)" url="/integrations/packs/?pack=cni-aws-vpc-eks-helm"/> pack now supports the configuration of custom pod CIDRs. Refer to the pack <VersionedLink text="Additional Details" url="/integrations/packs/?pack=cni-aws-vpc-eks-helm&tab=custom"/> tab for further information.

<!-- prettier-ignore-end -->

| Pack Name                    | Layer  | Non-FIPS           | FIPS               | New Version |
| ---------------------------- | ------ | ------------------ | ------------------ | ----------- |
| Amazon EFS                   | Add-on | :white_check_mark: | :x:                | 2.1.15      |
| AWS Application Loadbalancer | Add-on | :white_check_mark: | :x:                | 2.16.0      |
| AWS VPC CNI                  | Add-on | :x:                | :white_check_mark: | 1.20.4      |
| Azure Disk                   | CSI    | :white_check_mark: | :x:                | 1.33.6      |
| Calico                       | CNI    | :white_check_mark: | :x:                | 3.31.2      |
| Calico Network Policy        | Add-on | :white_check_mark: | :x:                | 3.31.2      |
| KAI Scheduler                | Add-on | :white_check_mark: | :x:                | 0.10.0      |
| KubeRay Operator             | Add-on | :white_check_mark: | :x:                | 1.5.1       |
| Open Policy Agent            | Add-on | :white_check_mark: | :x:                | 3.21.0      |
| Prometheus Agent             | Add-on | :white_check_mark: | :x:                | 27.45.0     |
| Prometheus Operator          | Add-on | :white_check_mark: | :x:                | 79.5.0      |
| Ubuntu (GCP)                 | OS     | :white_check_mark: | :x:                | 24.04       |
| Zot Registry                 | Add-on | :white_check_mark: | :white_check_mark: | 0.1.89      |

## December 5, 2025 - Release 4.8.9

The following component updates are applicable to this release:

- [December 5, 2025 - Component Updates](#component-updates-2025-49) <!-- omit in toc -->
- [December 12, 2025 - Component Updates](#component-updates-2025-50) <!-- omit in toc -->
- [December 19, 2025 - Component Updates](#component-updates-2025-51) <!-- omit in toc -->
- [January 23, 2026 - Component Updates](#component-updates-2026-04) <!-- omit in toc -->
- [January 30, 2026 - Component Updates](#component-updates-2026-05) <!-- omit in toc -->
- [February 6, 2026 - Component Updates](#component-updates-2026-06) <!-- omit in toc -->
- [February 13, 2026 - Component Updates](#component-updates-2026-07) <!-- omit in toc -->
- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Bug Fixes

- Fixed an issue that caused Palette's `cluster-management-agent` service to continually restart on
  [data center clusters](../clusters/data-center/data-center.md) due to a duplicate CloudStack cloud type introduced by
  Palette 4.8.6.

## November 28, 2025 - Component Updates {#component-updates-2025-48}

The following components have been updated for Palette version 4.8.6 - 4.8.8.

### Packs

| Pack Name                 | Layer  | Non-FIPS           | FIPS               | New Version |
| ------------------------- | ------ | ------------------ | ------------------ | ----------- |
| Amazon EFS                | CSI    | :white_check_mark: | :x:                | 2.1.14      |
| Argo CD                   | CSI    | :white_check_mark: | :x:                | 9.1.0       |
| External Secrets Operator | Add-on | :white_check_mark: | :x:                | 1.0.0       |
| GCE Persistent Disk CSI   | CSI    | :white_check_mark: | :x:                | 1.21.0      |
| GCE Persistent Disk CSI   | CSI    | :white_check_mark: | :x:                | 1.20.2      |
| Istio                     | Add-on | :white_check_mark: | :x:                | 1.28.0      |
| Karpenter                 | Add-on | :white_check_mark: | :x:                | 1.8.2       |
| Nginx                     | Add-on | :white_check_mark: | :x:                | 1.14.0      |
| Piraeus Operator          | CSI    | :white_check_mark: | :white_check_mark: | 2.10.1      |

## November 26, 2025 - Release 4.8.8

The following component updates are applicable to this release:

- [November 28, 2025 - Component Updates](#component-updates-2025-48) <!-- omit in toc -->
- [December 5, 2025 - Component Updates](#component-updates-2025-49) <!-- omit in toc -->
- [December 12, 2025 - Component Updates](#component-updates-2025-50) <!-- omit in toc -->
- [December 19, 2025 - Component Updates](#component-updates-2025-51) <!-- omit in toc -->
- [January 23, 2026 - Component Updates](#component-updates-2026-04) <!-- omit in toc -->
- [January 30, 2026 - Component Updates](#component-updates-2026-05) <!-- omit in toc -->
- [February 6, 2026 - Component Updates](#component-updates-2026-06) <!-- omit in toc -->
- [February 13, 2026 - Component Updates](#component-updates-2026-07) <!-- omit in toc -->
- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Improvements

- The [VerteX](../vertex/vertex.md) UI has been upgraded to use
  [Nginx](https://github.com/nginx/nginx/releases/tag/release-1.29.2) 1.29.2.

### Bug Fixes

- Fixed an issue that caused errors with the internal MongoDB database when upgrading the
  [self-hosted Palette](../enterprise-version/enterprise-version.md) or [VerteX](../vertex/vertex.md) installation from
  4.7.29 to 4.8.6.
- Fixed an issue that prevented [Edge cluster](../clusters/edge/edge.md) events from being displayed in the Palette
  Events tab.
- Fixed an issue that caused [VerteX](../vertex/vertex.md) 4.8.6 to fail to install due to crashing LINSTOR pods.
- Fixed an issue that caused a duplicate CloudStack cloud type to appear in the custom cloud types API endpoint after
  upgrading Palette to 4.8.6, resulting in API and validation conflicts.

## November 22, 2025 - Release 4.8.0 - 4.8.6 {#release-notes-4.8.0}

The following component updates are applicable to this release:

- [November 28, 2025 - Component Updates](#component-updates-2025-48) <!-- omit in toc -->
- [December 5, 2025 - Component Updates](#component-updates-2025-49) <!-- omit in toc -->
- [December 12, 2025 - Component Updates](#component-updates-2025-50) <!-- omit in toc -->
- [December 19, 2025 - Component Updates](#component-updates-2025-51) <!-- omit in toc -->
- [January 23, 2026 - Component Updates](#component-updates-2026-04) <!-- omit in toc -->
- [January 30, 2026 - Component Updates](#component-updates-2026-05) <!-- omit in toc -->
- [February 6, 2026 - Component Updates](#component-updates-2026-06) <!-- omit in toc -->
- [February 13, 2026 - Component Updates](#component-updates-2026-07) <!-- omit in toc -->
- [February 27, 2026 - Component Updates](#component-updates-2026-09) <!-- omit in toc -->
- [March 6, 2026 - Component Updates](#component-updates-2026-10) <!-- omit in toc -->
- [March 13, 2026 - Component Updates](#component-updates-2026-11) <!-- omit in toc -->
- [March 20, 2026 - Component Updates](#component-updates-2026-12) <!-- omit in toc -->
- [March 27, 2026 - Component Updates](#component-updates-2026-13) <!-- omit in toc -->
- [April 10, 2026 - Component Updates](#component-updates-2026-15) <!-- omit in toc -->
- [April 17, 2026 - Component Updates](#component-updates-2026-16) <!-- omit in toc -->
- [April 24, 2026 - Component Updates](#component-updates-2026-17) <!-- omit in toc -->

### Security Notices

- Review the [Security Bulletins](../security-bulletins/reports/reports.mdx) page for the latest security advisories.

### Palette Enterprise {#palette-enterprise-4.8.0}

#### Breaking Changes {#breaking-changes-4.8.0}

- Palette 4.8 upgrades MongoDB to 8.0, which requires a MongoDB Feature Compatibility Version (FCV) of 7.0 or later. If
  your MongoDB data was first created on Palette 4.5.x through 4.6.9, the FCV might still be at 6.0, which causes the
  upgrade to fail. The current Palette version does not indicate whether this applies; you must check the FCV directly
  and, if it is 6.0, raise it to 7.0 before upgrading. To learn how to check the FCV version and upgrade to FCV 7.0 if
  necessary, refer to
  [Scenario - MongoDB Feature Compatibility Version Mismatch after Palette Upgrade](/troubleshooting/enterprise-install#scenario---mongodb-feature-compatibility-version-mismatch-after-palette-upgrade).

- When creating EKS clusters, the default **Amazon Machine Image (AMI) Type** is now Amazon Linux 2023 (AL2023) Standard
  AMI. This change aligns with the [upcoming deprecation of Amazon Linux 2 (AL2) AMIs](./announcements.md#deprecations).
  A deprecation warning now appears for AL2 AMIs in the **Amazon Machine Image (AMI) Type** drop-down menu within
  [Cloud Configuration Settings](../clusters/public-cloud/aws/eks.md#cloud-configuration-settings).

- [System configuration API endpoints](/api/v1/system) can now only be accessed using privileged
  [authorization tokens](../user-management/authentication/authorization-token.md). These API endpoints expose critical
  system details, so access to them is strictly enforced. Users with general access authorization tokens are no longer
  able to access these endpoints.

- All Palette and VerteX [Clouds API endpoints](/api/v1/clouds) now require
  [authorization tokens](../user-management/authentication/authorization-token.md) for all requests. Existing
  integrations must be updated to provide valid authorization tokens, as unauthenticated API calls will now fail.

#### Features

- [EKS Pod Identity](https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html) is now a supported
  authentication method for AWS cloud accounts. This secure authentication mechanism allows Kubernetes pods to assume
  IAM roles with temporary, automatically refreshed credentials, eliminating the need for long-lived AWS credentials.

  This method is only available for self-hosted Palette and Palette VerteX instances deployed on Amazon EKS clusters.
  Refer to the [Add AWS Accounts](../clusters/public-cloud/aws/add-aws-accounts.md) guide for more information.

- [Cluster profile variables](../profiles/cluster-profiles/create-cluster-profiles/define-profile-variables/create-cluster-profile-variables.md)
  now support the multiline input type and the Base64 format. This improvement allows users to leverage cluster profile
  variables for use cases such as saving multiline YAML specifications and storing encoded keys for use during cluster
  creation.

#### Improvements

- Project tags are now displayed in the **Project Overview** page and the **Tenant Admin > Projects** page in Palette.
  This improvement allows users to identify projects based on their tags. Refer to the
  [Project Tags](../tenant-settings/projects/projects.md#project-tags) section for more information.

- Palette now provides the ability to upgrade the [vCluster version](https://www.vcluster.com/releases/en/changelog) of
  your virtual clusters, allowing you to leverage newly introduced features without having to create new cluster groups
  or migrate workloads. Refer to the [Upgrade Cluster Groups](../clusters/cluster-groups/vcluster-upgrades.md) guide for
  further information.

- Palette has now implemented a mechanism for evacuating and migrating the control planes for
  [MAAS clusters using LXD VMs](../clusters/data-center/maas/create-manage-maas-lxd-clusters.md), reducing
  high-availability risks during host repaves. This improvement is critical for Day-2 lifecycle operations such as
  upgrades or repaves.

- The [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) and
  [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md) now include the latest
  Terminal User Interface (TUI). For more details, refer to
  [Initial Edge Host Configuration with Palette TUI](../clusters/edge/site-deployment/site-installation/initial-setup.md).

<!-- prettier-ignore-start -->

- Certificate renewal for clusters provisioned using <VersionedLink text="Palette Optimized K3S" url="/integrations/packs/?pack=edge-k3s"/> and <VersionedLink text="RKE2" url="/integrations/packs/?pack=kubernetes-rke2"/> can now be triggered externally from Kubernetes. This is applicable for both Edge and public cloud clusters.

<!-- prettier-ignore-end -->

#### Bug Fixes

- Fixed an issue that caused
  [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) and
  [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md) to sometimes create an
  inconsistent number of LINSTOR resources.

- Fixed an issue that caused some [self-hosted Palette](../enterprise-version/enterprise-version.md) and
  [VerteX](../vertex/vertex.md) installations to fail to due to a Helm template rendering error.

<!-- prettier-ignore-start -->

 - Fixed an issue that caused Palette UI errors related to YAML marshalling when accepting cluster profile updates for cluster profiles configured using the <VersionedLink text="Spectro Proxy" url="/integrations/packs/?pack=spectro-proxy" /> pack.

<!-- prettier-ignore-end -->

- Fixed an issue that prevented `ipclaim` resources from being deleted when repaving
  [VMware clusters](../clusters/data-center/vmware/vmware.md).

- Fixed an issue that prevented the Palette UI from displaying metrics for
  [EKS clusters](../clusters/public-cloud/aws/eks.md) due to incorrect security group rules.

- Fixed an issue that prevented rotated IAM keys in
  [AWS cloud accounts](../clusters/public-cloud/aws/add-aws-accounts.md) from being updated on deployed
  [AWS clusters](../clusters/public-cloud/aws/aws.md).

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.8.6 Palette release is 4.8.1.

:::

#### Improvements

- The Terminal User Interface (TUI) is now always enabled and features a new landing page that displays system
  information. It also adds support for configuring Virtual Local Area Networks (VLANs). The `stylus.includeTui` flag in
  `user-data` has been deprecated as a result of these changes. For more details, refer to
  [Initial Edge Host Configuration with Palette TUI](../clusters/edge/site-deployment/site-installation/initial-setup.md).

- [CanvOS](https://github.com/spectrocloud/CanvOS) now provides support for FIPS-compiled Ubuntu 22.04. This is
  important for users who want to enforce FIPS 140-3 compliance.

#### Bug Fixes

- Fixed an issue that caused pack reconciliation to fail in
  [locally managed Edge clusters](../clusters/edge/local-ui/cluster-management/create-cluster.md#create-local-cluster)
  provisioned with cluster profiles containing duplicate packs.

### VerteX

#### Features

- Includes all Palette features, improvements, breaking changes, and deprecations in this release. Refer to the
  [Palette section](#palette-enterprise-4.8.0) for more details.

### Automation

:::info

Check out the [CLI Tools](/downloads/cli-tools/) page to find the compatible version of the Palette CLI.

:::

#### Features

- Terraform version 0.26.0 of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) is
  now available. For more details, refer to the Terraform provider
  [release page](https://github.com/spectrocloud/terraform-provider-spectrocloud/releases).
- Crossplane version 0.26.0 of the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) is
  now available.

- <TpBadge /> The [Spectro Cloud Terraform
  provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) now supports [cluster
  templates](../cluster-templates/cluster-templates.md).

  - The `spectrocloud_cluster_config_policy` data source implements
    [maintenance policies](../cluster-templates/create-cluster-template-policies/maintenance-policy.md).
  - The `spectrocloud_cluster_config_template` data source implements
    [cluster templates](../cluster-templates/create-cluster-templates.md).
  - Cluster resources now have the `cluster_template` field to support the configuration of cluster templates.

- The
  [`spectrocloud_cloudaccount_aws` Terraform resource](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cloudaccount_aws)
  now supports [EKS Pod Identities](https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html).

#### Bug Fixes

- Fixed an issue that caused the
  [`spectrocloud_cluster_group` Terraform resource](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs/resources/cluster_group)
  to fail to save cluster state when a Loadbalancer was configured.

### Docs and Education

- The new [Find Breaking Changes for Palette Upgrades](./breaking-changes.md) page contains an interactive component
  that allows users to list breaking changes between two Palette releases. Use it as guidance for upgrading dedicated
  SaaS or self-hosted Palette and Palette VerteX installations.

### Packs

<!-- prettier-ignore-start -->

#### Deprecations and Removals

- The Nginx pack is now deprecated. Use the Kgateway pack as an alternative. Refer to the [Ingress NGINX Retirement: What You Need to Know](https://www.kubernetes.dev/blog/2025/11/12/ingress-nginx-retirement/) blog for further information.

<!-- prettier-ignore-end -->

#### Pack Notes

<!-- prettier-ignore-start -->

- The <VersionedLink text="Spectro RBAC" url="/integrations/packs/?pack=spectro-rback" /> pack version 1.0.1 now supports CPU, memory, and storage resource quota specifications.

<!-- prettier-ignore-end -->

| Pack Name                 | Layer  | Non-FIPS           | FIPS               | New Version |
| ------------------------- | ------ | ------------------ | ------------------ | ----------- |
| Amazon EBS CSI            | CSI    | :white_check_mark: | :x:                | 1.51.0      |
| Calico                    | CNI    | :x:                | :white_check_mark: | 3.31.0      |
| Crossplane                | Add-on | :white_check_mark: | :x:                | 2.0.1       |
| External Secrets Operator | Add-on | :white_check_mark: | :x:                | 0.20.4      |
| Flux2                     | Add-on | :white_check_mark: | :x:                | 2.17.1      |
| Kgateway                  | Add-on | :white_check_mark: | :x:                | 2.2.1       |
| Prometheus Agent          | Add-on | :white_check_mark: | :x:                | 27.42.1     |
| Prometheus - Grafana      | Add-on | :white_check_mark: | :x:                | 79.0.1      |
| Reloader                  | Add-on | :white_check_mark: | :x:                | 1.4.10      |
| Spectro RBAC              | Add-on | :white_check_mark: | :x:                | 1.0.1       |
| Ubuntu (Azure)            | OS     | :white_check_mark: | :x:                | 24.04       |
| Ubuntu (vSphere)          | OS     | :white_check_mark: | :x:                | 24.04       |
