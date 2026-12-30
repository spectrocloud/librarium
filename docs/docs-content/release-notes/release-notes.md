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

## January 4, 2027 - Release 4.10.x

<!-- PATCH RELEASE TICKET: DOC-3696 -->
<!-- PATCH RELEASE VERSION: 4.10.x -->
<!-- PATCH RELEASE CANDIDATES: PEM-13214 PE-10085 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-13214 -->

- Applied security fixes to improve the platform's security posture.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-10085 -->

- Fixed an issue that could cause new Edge clusters to remain in the **Provisioning** state after all nodes became
  ready. The Edge hosts logged
  `spec.cloudConfigRef.namespace: Required value: must be set to the SpectroCluster namespace`, and the cluster's add-on
  packs did not deploy.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.x Palette release is
`VERSION PENDING`.

:::

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.10.x Palette release is
`VERSION PENDING`. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## December 24, 2026 - Component Updates {#component-updates-2026-52}

<!-- COMPONENT UPDATES TICKET: DOC-3670 -->
<!-- RELEASE DATE: December 24, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE:  -->
<!-- RELEASE ARTIFACT STUDIO:  -->
<!-- RELEASE TERRAFORM VERSION:  -->

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3670. DO NOT DELETE. -->

<!-- END COMPONENT UPDATES BODY: DOC-3670. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3670. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| `cni-cilium` | `cni` | :x: | :white_check_mark: | 1.20.5-shi |
| <VersionedLink text="cni-cilium-oss" url="/integrations/packs/?pack=cni-cilium-oss" /> | `cni` | :white_check_mark: | :x: | 1.20.5-shi |
| <VersionedLink text="csi-longhorn" url="/integrations/packs/?pack=csi-longhorn" /> | `csi` | :white_check_mark: | :x: | 1.13.1 |
| <VersionedLink text="csi-longhorn-addon" url="/integrations/packs/?pack=csi-longhorn-addon" /> | `addon` | :white_check_mark: | :x: | 1.13.1 |
| <VersionedLink text="external-secrets-operator" url="/integrations/packs/?pack=external-secrets-operator" /> | `addon` | :white_check_mark: | :x: | 3.0.0 |
| <VersionedLink text="harbor" url="/integrations/packs/?pack=harbor" /> | `addon` | :white_check_mark: | :x: | 1.20.0 |
| <VersionedLink text="karpenter" url="/integrations/packs/?pack=karpenter" /> | `addon` | :white_check_mark: | :x: | 1.15.5 |
| <VersionedLink text="keycloakx" url="/integrations/packs/?pack=keycloakx" /> | `addon` | :white_check_mark: | :white_check_mark: | 7.4.1-shi |
| <VersionedLink text="kgateway" url="/integrations/packs/?pack=kgateway" /> | `addon` | :white_check_mark: | :x: | 2.5.3 |
| <VersionedLink text="kubernetes-rke2" url="/integrations/packs/?pack=kubernetes-rke2" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.35.12-rke2r1-build20261209 |
| <VersionedLink text="kubernetes-rke2" url="/integrations/packs/?pack=kubernetes-rke2" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.36.8-rke2r1-build20261209 |
| <VersionedLink text="lb-metallb-helm" url="/integrations/packs/?pack=lb-metallb-helm" /> | `addon` | :x: | :white_check_mark: | 0.16.2-rev1 |
| <VersionedLink text="opentelemetry" url="/integrations/packs/?pack=opentelemetry" /> | `addon` | :x: | :white_check_mark: | 0.164.0-shi |
| <VersionedLink text="piraeus-netiface-builder" url="/integrations/packs/?pack=piraeus-netiface-builder" /> | `addon` | :white_check_mark: | :white_check_mark: | 0.1.3-shi |
| <VersionedLink text="zot-registry" url="/integrations/packs/?pack=zot-registry" /> | `addon` | :x: | :white_check_mark: | 0.2.1 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3670. DO NOT DELETE. -->

#### Pack Notes

- Pack versions that include `-shi` use security-hardened images. These versions are available only to clusters that
  connect to the Spectro Cloud registries, and Artifact Studio does not include them. Refer to
  [Security-Hardened Pack Versions](../clusters/cluster-management/hardened-images.md#security-hardened-pack-versions)
  to check the cluster requirements and switch a pack to a security-hardened version.

## December 18, 2026 - Release 4.10.60

<!-- PATCH RELEASE TICKET: DOC-3667 -->
<!-- PATCH RELEASE VERSION: 4.10.60 -->
<!-- PATCH RELEASE CANDIDATES: PS-3949 -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PS-3949 -->

- Fixed an issue that caused Argo CD to stop syncing Applications and ApplicationSets on clusters where Palette installs
  the metrics server. Applications remained in the `Unknown` sync status with a `ComparisonError`, and Argo CD reported
  `failed to load open api schema while syncing cluster cache`.

## December 18, 2026 - Component Updates {#component-updates-2026-51}

<!-- COMPONENT UPDATES TICKET: DOC-3639 -->
<!-- RELEASE DATE: December 18, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: 4.10.60 -->
<!-- RELEASE ARTIFACT STUDIO: 4.10.13 -->
<!-- RELEASE TERRAFORM VERSION:  -->

The following components have been updated for Palette version 4.10.13 - 4.10.59.

| Component                                                                                             | Version |
| ----------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio-v2.md)                                                 | 4.10.13 |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) | 4.10.60 |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)        | 4.10.60 |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3639. DO NOT DELETE. -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PAC-5469 -->

- Added Kubernetes 1.36.8 and 1.37.4 to the FIPS and non-FIPS variants of the `edge-k8s` pack for Edge clusters.
- Added Kubernetes 1.36.8 and 1.37.4 to the FIPS and non-FIPS variants of the `kubernetes` pack.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-576 -->

- Artifact Studio now supports keyboard shortcuts. Press **CMD + K** on macOS or **CTRL + K** on Windows and Linux to
  search artifacts from any page, and press **CMD + /** or **CTRL + /** to view and change all the shortcuts. Refer to
  [Keyboard Shortcuts](../downloads/artifact-studio-v2.md#keyboard-shortcuts) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-625 -->

- The Artifact Studio API now returns download history. You can list your own downloads, and organization admins can
  list the downloads of everyone in their organization. The same history appears on the **My downloads** tab of the
  **Account** page and on the **Downloads** tab of the **Organization settings** page.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PAC-5182 -->

- Fixed an issue in the FIPS variant of the `cni-aws-vpc-eks-helm` pack where the `aws-network-policy-agent` failed when
  you set `enableNetworkPolicy` to `true`. The agent image did not include the eBPF programs that the agent loads at
  startup. Pack versions 1.23.2-rev1 and 1.23.3-rev1 include the missing programs.

<!-- END COMPONENT UPDATES BODY: DOC-3639. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3639. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.20.12 |
| <VersionedLink text="aws-alb" url="/integrations/packs/?pack=aws-alb" /> | `addon` | :white_check_mark: | :x: | 3.8.0 |
| <VersionedLink text="cni-aws-vpc-eks-helm" url="/integrations/packs/?pack=cni-aws-vpc-eks-helm" /> | `cni` | :x: | :white_check_mark: | 1.23.2-rev1 |
| <VersionedLink text="cni-aws-vpc-eks-helm" url="/integrations/packs/?pack=cni-aws-vpc-eks-helm" /> | `cni` | :x: | :white_check_mark: | 1.23.3-rev1 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.70.0 |
| <VersionedLink text="csi-local-path-provisioner" url="/integrations/packs/?pack=csi-local-path-provisioner" /> | `csi` | :white_check_mark: | :white_check_mark: | 0.0.39 |
| <VersionedLink text="csi-local-path-provisioner-addon" url="/integrations/packs/?pack=csi-local-path-provisioner-addon" /> | `addon` | :white_check_mark: | :white_check_mark: | 0.0.39 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.36.8 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.37.4 |
| <VersionedLink text="karpenter" url="/integrations/packs/?pack=karpenter" /> | `addon` | :x: | :white_check_mark: | 1.15.4 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.36.8 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.37.4 |
| `piraeus-netiface-builder` | `addon` | :white_check_mark: | :x: | 0.1.3 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 31.2.0 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 96.2.2 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 43.2.0 |
| <VersionedLink text="zot-registry" url="/integrations/packs/?pack=zot-registry" /> | `addon` | :white_check_mark: | :x: | 0.2.1 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3639. DO NOT DELETE. -->

## December 18, 2026 - PaletteAI VM Launchpad 4.10.29 {#vm-launchpad-4.10.29}

<!-- VM LAUNCHPAD RELEASE NOTES TICKET: DOC-3664 -->

This release delivers version 4.10.29 of the PaletteAI VM Launchpad appliance, which runs on Palette 4.10.59.

### Breaking Changes {#breaking-changes-vm-launchpad-4.10.29}

<!-- https://spectrocloud.atlassian.net/browse/PVM-1396 -->

- The built-in auto-install scripts of PaletteAI VM Launchpad no longer contain a default password. When you build a
  golden image with a built-in auto-install script, the **Auto-install (Optional)** page shows an **Installer
  credentials** section that asks for the credentials that the script needs.

  - For Linux scripts, enter an **Admin password hash**, an **Admin SSH public key**, or both. The password hash must be
    a crypt hash, such as the output of `openssl passwd -6`, not a plaintext password.

  - For Windows scripts, enter an **Administrator password**. Change this password in each VM that you create from the
    golden image.

  - Golden image builds that you start through the PaletteAI VM Launchpad API with a built-in auto-install script fail
    unless the request includes the `adminPasswordHash` or `adminSSHPublicKey` field for Linux, or the `adminPassword`
    field for Windows.

  - Built-in auto-install scripts that you edited before the upgrade keep their content, including any password that an
    earlier version contained. Review these scripts and remove any hard-coded passwords.

  Refer to [Build the OS](../vm-management/vm-launchpad/virtual-machines/golden-images.md#build-the-os).

### Features {#features-vm-launchpad-4.10.29}

<!-- https://spectrocloud.atlassian.net/browse/PVM-1496 -->

- You can now reach PaletteAI VM Launchpad through a hostname, such as a Fully Qualified Domain Name (FQDN), instead of
  only through its platform IP address. Enter the hostname in the new **Platform Hostname** field of the **Networking**
  section when you create the cluster, or change it later from Local UI. Sign-in redirects, OIDC URLs, and the platform
  TLS certificate use this hostname. **Platform Hostname** defaults to the **Platform IP Address**, so clusters that you
  reach by IP address work as before. You can also provide your own certificate in the new **TLS Certificate** section.
  The certificate must include the platform hostname as a Subject Alternative Name (SAN). If users reach PaletteAI VM
  Launchpad by IP address, the certificate must also include the platform IP address. If you leave the **TLS
  Certificate** fields blank, PaletteAI VM Launchpad issues and renews a certificate automatically. Refer to
  [Create VM Launchpad Cluster](../vm-management/vm-launchpad/install.md#create-cluster).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1384 -->

- The Virtual Machine Orchestrator (VMO) pack now supports clusters with ARM64 nodes. You can create, start, stop, and
  delete ARM64 VMs from ARM64 guest images. For ARM64 VMs, the **Create Virtual Machine** wizard always turns on UEFI
  boot, does not apply Secure Boot, and uses the `virt` machine type instead of `q35`. CPU and memory hot-plug are not
  available for ARM64 VMs. Refer to [Environment Setup](../vm-management/vmo-pack/environment-setup.md#worker-nodes) and
  [Create a Virtual Machine](../vm-management/vm-launchpad/virtual-machines/creating.md#create-a-virtual-machine).

### Improvements {#improvements-vm-launchpad-4.10.29}

<!-- https://spectrocloud.atlassian.net/browse/PVM-1705 -->

- On the **Hardware** step of the **Create Virtual Machine** wizard, you now enter the **Hugepages** page size as a
  number and a unit (`Ki`, `Mi`, or `Gi`). Previously, you could choose only `2Mi` or `1Gi`. You can use sizes such as
  `512Mi` without editing the VM YAML. The wizard lists the page sizes that your schedulable nodes support and does not
  accept a size that no node supports. If your nodes support the size but none has hugepages of that size allocated, the
  wizard shows a warning. A VM's guest memory must be divisible by the page size. In the template wizard, a page size
  that no node supports shows a warning instead of an error. Refer to
  [Create a Virtual Machine](../vm-management/vm-launchpad/virtual-machines/creating.md#create-a-virtual-machine).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1679 -->

- The VM Migration Assistant service console on PaletteAI VM Launchpad appliances no longer runs with the
  `cluster-admin` role. It now uses a role that covers only the resources that migrations need, and it no longer shows
  pod pages or serves the pod API. The **Platform Admin** role now includes the permissions to manage providers,
  mappings, and migration plans, and to run migrations. Platform Admins can use the service console without another
  role.

### Bug Fixes {#bug-fixes-vm-launchpad-4.10.29}

<!-- https://spectrocloud.atlassian.net/browse/PVM-1396 -->

- Fixed a security issue that caused PaletteAI VM Launchpad to keep copies of the OIDC client secret, the session key,
  and the Keycloak admin client secret in its stored configuration. PaletteAI VM Launchpad now reads these values only
  from its deployment, and the upgrade removes the stored copies. You do not need to rotate these secrets after the
  upgrade.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1707 -->

- Fixed an issue that prevented users with the **Platform Admin** role who sign in through OIDC from saving the
  **KubeVirt Configuration** page. The save failed with an error that Kubernetes RBAC does not permit `update` or
  `patch` on `kubevirts.kubevirt.io`. Refer to
  [KubeVirt Configuration](../vm-management/vm-launchpad/kubevirt-configuration.md).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1659 -->

- Fixed an issue that prevented users whose cluster-wide custom role grants only the `vmo:roles:read` permission from
  viewing the **VMO Roles** page. The page showed the `forbidden: cluster-wide K8s access required for this Setting`
  error instead of the roles. Refer to
  [VMO Roles Page](../vm-management/vm-launchpad/access-management/vmo-roles.md#vmo-roles-page).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1697 -->

- Fixed an issue that caused VMs created from a Windows template in the **Create Virtual Machine** wizard to lose the
  template's ConfigDrive cloud-init data source, its `sysprep` answer file, and its disk bus. As a result, a Windows
  image that uses Cloudbase-Init with a ConfigDrive data source did not set the VM name as the hostname. VMs now keep
  these settings from the template. When the template uses a ConfigDrive data source, the wizard does not accept static
  IP addresses. **Save as Template** also no longer applies a Linux preference to a template created from a Windows VM
  that has no preference.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1109 -->

- Fixed an issue that prevented VMs created from Ubuntu golden images from resolving DNS names, because the images kept
  the name server configuration of the builder VM. Golden images that you build after the upgrade link
  `/etc/resolv.conf` to the systemd-resolved stub resolver. Golden images that you built earlier keep the issue, so
  rebuild them. To fix a VM created from an earlier golden image, run `sudo rm /etc/resolv.conf` and then
  `sudo ln --symbolic /run/systemd/resolve/stub-resolv.conf /etc/resolv.conf` in the VM.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1535 -->

- Fixed an issue that caused the **Cluster Metrics** page of a Portworx storage cluster to show the capacity of one node
  as the total and used capacity of the cluster. The page now adds up the capacity of all nodes, which matches the
  output of `pxctl status`. A single **Cluster Capacity Utilization** panel now replaces the duplicate capacity panels.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1526 -->

- Fixed an issue that prevented some users from creating, editing, or deleting a Portworx storage cluster when the
  cluster runs Portworx Operator 26.3.2 or later. This affected users who sign in with a local account, and users who
  sign in through OIDC against a Kubernetes API server that is not federated. Portworx rejects these writes with a `422`
  error from its `storagecluster-admin-gate.portworx.io` admission policy, because the PaletteAI VM Launchpad service
  account that sends them is not a cluster administrator.

  - On PaletteAI VM Launchpad appliances, PaletteAI VM Launchpad now grants its service account the `cluster-admin` role
    by default, so these writes succeed.

  - In the VMO pack, the new `features.localAuth.portworxAdminGateGrant` pack value controls the grant. The default is
    `false`. Set it to `auto` to allow the writes.

  With the grant on, VMO roles are the only limit on what local users can do in the cluster. Give local accounts only to
  users who would otherwise have cluster administrator rights.

  In the PaletteAI VM Launchpad UI, only users with the **Platform Admin** role can now create, edit, or delete a
  Portworx storage cluster. Users with the **Operator** role have read-only access. This applies to the PaletteAI VM
  Launchpad appliance and to the VMO pack.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1608 -->

- Fixed an issue that caused **Fetch certificate from URL** to fail with the `Cannot retrieve certificate` error when
  you created a source provider in the VM Migration Assistant service console. PaletteAI VM Launchpad now includes
  version 4.10.11 of the VM Migration Assistant pack. Refer to
  [Create Source Providers](../vm-management/vm-migration-assistant/create-source-providers.md).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1666 -->

- Fixed an issue that caused the **CPU** column of the **Virtual Machines** list and the **CPUS** column of the
  **Templates** list to show the cores per socket instead of the total vCPUs. This affected VMs and templates with more
  than one socket or thread. Both columns are now named **vCPUs** and show the number of sockets multiplied by the
  number of cores and then by the number of threads.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1510 -->

- Fixed an issue that showed an unclear, cut-off error message when you imported a template with the same name as an
  existing template. The **Import Template** dialog now marks the **Template Name** field and turns off **Import
  Template** until you enter a different name. Refer to
  [Import a Template](../vm-management/vm-launchpad/virtual-machines/templates.md#import-a-template).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1682 -->

- Fixed an issue that caused VMO pack installs and upgrades to fail on clusters that use a proxy when the `vm-dashboard`
  namespace enforces the `baseline` Pod Security Standard. The job that upgrades the KubeVirt and Containerized Data
  Importer (CDI) Custom Resource Definitions (CRDs) failed Pod Security admission because of a proxy-injected `hostPath`
  volume. This applies to the PaletteAI VM Launchpad appliance and to the VMO pack.

## December 17, 2026 - Release 4.10.59

<!-- PATCH RELEASE TICKET: DOC-3654 -->
<!-- PATCH RELEASE VERSION: 4.10.59 -->
<!-- PATCH RELEASE CANDIDATES: PEM-13037 PEM-13164 PEM-13108 PEM-13088 PE-10573 PE-10543 PE-10462 PE-10453 PCOM-1395 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-13037 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-13164 -->

- Applied security fixes to improve the platform's security posture.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-13088 -->

- Fixed an issue that could cause Palette to intermittently return the `Cluster '<uid>' is not found` error for up to an
  hour after you created a cluster.

<!-- https://spectrocloud.atlassian.net/browse/PEM-13108 -->

- Fixed an issue that caused cluster usage details to overlap the help and product tour icons in the Palette UI.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1395 -->

- Fixed an issue that could cause a new installation of the
  [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) or
  [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md) to remain in the
  **Provisioning** state. The `mongo-0` pod did not start and reported
  `secret hubble-system/spectro-mongodb-replicaset-key key mongo.key is empty`.

<!-- https://spectrocloud.atlassian.net/browse/PE-10453 -->

- Fixed an issue that caused [kube-vip](../clusters/edge/networking/kubevip.md) to restart repeatedly on IPv4-only Edge
  clusters that use a Fully Qualified Domain Name (FQDN) as the cluster's virtual IP (VIP). kube-vip logged
  `error getting IPv6 address: address not found` and did not claim the VIP, so nodes could not join the cluster.

<!-- https://spectrocloud.atlassian.net/browse/PE-10462 -->

- Fixed an issue that could cause CoreDNS pods on Edge clusters that use Canonical Kubernetes to enter the
  `CrashLoopBackOff` state after a host reboot or a Kubernetes upgrade. This occurred on Edge hosts that define network
  interfaces in
  [`stylus.site.network.interfaces`](../clusters/edge/edge-configuration/installer-reference.md#site-network-parameters).
  All Edge hosts, including hosts built from older installer and provider images, receive the fix when their Palette
  agent upgrades. For new Edge hosts, we recommend building installer and provider images with CanvOS 4.10.22.

<!-- https://spectrocloud.atlassian.net/browse/PE-10543 -->

- Fixed an issue that could cause Edge clusters to lose the Kubernetes Metrics API when an agent upgrade replaced the
  metrics server. `kubectl top` returned `Metrics API not available`.

<!-- https://spectrocloud.atlassian.net/browse/PE-10573 -->

- Fixed an issue that caused Edge hosts joining a cluster to restart registration repeatedly when Palette returned a
  `ResourceNotFound` error for that cluster. The host logged `invalid memory address or nil pointer dereference`.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.59 Palette release is 4.10.22.

:::

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.10.59 Palette release is
4.10.22. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## December 13, 2026 - Release 4.10.58 {#release-notes-4.10.c}

### Security Notices

- Review the [Security Bulletins](../security-bulletins/reports/reports.mdx) page for the latest security advisories.

### Palette Enterprise {#palette-enterprise-4.10.c}

#### Breaking Changes {#breaking-changes-4.10.c}

<!-- https://spectrocloud.atlassian.net/browse/PEM-12743 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3514 -->

- To improve security, Palette [API](/api/introduction) requests that use an unknown API key, such as a mistyped or
  deleted key, now fail with the `UnAuthorizedAccess` error code instead of `ResourceNotFound`. The response still has
  the HTTP 401 status code but no longer includes the unknown key. Update any automation that checks for the
  `ResourceNotFound` error code or the `API Key '<key>' is not found` message.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12440 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12774 -->

- To improve security, Palette now accepts only the external ID of your tenant for AWS Security Token Service (STS)
  credentials. An
  [external ID](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html) is a value
  that you set in the trust policy of an AWS IAM role and that Palette provides each time it assumes the role. Palette
  generates one external ID for each tenant and displays it when you add an AWS resource that uses STS. These resources
  are [AWS accounts](../clusters/public-cloud/aws/add-aws-accounts.md#dynamic-access-credentials), registries in Amazon
  Elastic Container Registry (ECR), Amazon S3 backup locations, and Amazon CloudWatch audit trail destinations. Palette
  checks the external ID when you create, update, or validate one of these resources, and each time it assumes the IAM
  role of the resource. Requests without an external ID fail with the `AwsStsExternalIdMissing` error code, and requests
  with a different external ID fail with `AwsStsExternalIdMismatch`.

  Palette does not change the external ID of existing resources, so operations that use a resource with a different or
  missing external ID fail. For clusters that use an affected AWS account, this includes Day-2 operations and cluster
  deletion. Resources that you created through the API or Terraform might have a different or missing external ID. For
  each one, update the trust policy of its IAM role to use the external ID of your tenant, and then update the resource
  in Palette. Use the `GET /v1/clouds/aws/account/sts` [API endpoint](/api/introduction) to retrieve the external ID of
  your tenant. If you add these resources only through the Palette UI, no action is required.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12440 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12443 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12774 -->

- To improve security, the `GET /v1/cloudaccounts/aws/{uid}` Palette [API endpoint](/api/introduction) now ignores the
  `assumeCredentials=true` query parameter and returns the stored credentials of the account. For STS cloud accounts,
  `spec.accessKey` is now empty, and `spec.secretKey` remains masked. Update any automation that reads `spec.accessKey`
  from this response.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12254 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12771 -->

- To improve security, the following Palette [API endpoints](/api/introduction) no longer connect to loopback,
  link-local, multicast, or unspecified addresses, including the cloud metadata address `169.254.169.254`. They also
  reject hostnames that do not resolve, unless Palette uses a proxy server. Palette SaaS, both multi-tenant and
  dedicated, also rejects private and carrier-grade NAT (CGNAT) addresses. Self-hosted Palette and Palette VerteX
  continue to accept private and CGNAT addresses. Palette checks the address before it connects, and rejected requests
  fail with the `InvalidEndpoint` error code. Cloud accounts that you validate through a Private Cloud Gateway (PCG) are
  not affected.

  | API                                                                    | Purpose                                                                  |
  | ---------------------------------------------------------------------- | ------------------------------------------------------------------------ |
  | `PUT /v1/system/config/smtp/validate`                                  | Validate the system Simple Mail Transfer Protocol (SMTP) server.         |
  | `POST /v1/system/config/ftp/validate`                                  | Validate the File Transfer Protocol (FTP) backup server.                 |
  | `PUT /v1/system/config/scar` and `GET /v1/system/config/scar/validate` | Update and validate the Spectro Cloud Artifact Registry (SCAR) endpoint. |
  | `POST /v1/clouds/vsphere/account/validate`                             | Validate a VMware vSphere account.                                       |
  | `POST /v1/clouds/maas/account/validate`                                | Validate a MAAS account.                                                 |
  | `POST /v1/clouds/apache-cloudstack/account/validate`                   | Validate an Apache CloudStack account.                                   |

  Palette checks saved addresses again when it uses them. If a saved FTP backup server or SCAR endpoint uses a rejected
  address, Palette skips scheduled FTP backups, and SCAR validation fails. Splunk
  [audit trail](../audit-logs/audit-logs.md#push-audit-trails-to-amazon-cloudwatch-or-splunk) destinations on
  self-hosted Palette and Palette VerteX now follow the same address rules. Palette SaaS already applies them. A
  rejected Splunk HTTP Event Collector (HEC) URL fails with the `InvalidParam` error code. Update any SMTP, FTP backup,
  SCAR, cloud account, or Splunk audit trail configuration that uses a rejected address.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12254 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12771 -->

- To improve security, the following system API endpoints on self-hosted Palette and Palette VerteX now require a root
  administrator or an operations administrator. Requests from an account administrator fail with the
  `RestrictedToOperationAdmin` error code. If you manage these settings only in the system console, no action is
  required. Update any automation that calls these endpoints as an account administrator to use an operations
  administrator instead. Refer to Account Management for
  [self-hosted Palette](../enterprise-version/system-management/account-management/account-management.md#operations-administrator)
  or [Palette VerteX](../vertex/system-management/account-management/account-management.md#operations-administrator).

  | Area               | Endpoints                                                         | Methods |
  | ------------------ | ----------------------------------------------------------------- | ------- |
  | System settings    | `/v1/system/config/smtp/validate`                                 | `PUT`   |
  | System settings    | `/v1/system/config/scar/validate`                                 | `GET`   |
  | Storage and backup | `/v1/system/config/ftp/validate`, `/v1/system/config/s3/validate` | `POST`  |
  | Registries         | `/v1/system/config/registries/{registryName}`                     | `GET`   |

#### Upgrade Notes {#upgrade-notes-4.10.c}

<!-- https://spectrocloud.atlassian.net/browse/PCP-7390 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-8109 -->

- Upgrading Palette does not change LXD on the existing nodes of MAAS host clusters with **Host LXD-Based Control
  Planes** enabled. [CVE-2026-28384](https://nvd.nist.gov/vuln/detail/CVE-2026-28384) affects LXD versions earlier than
  5.0.7. We recommend that you check the LXD version of each host cluster node and turn on the LXD refresh for host
  clusters with affected nodes. The refresh is one-way and restarts LXD on each node in turn, so review its
  prerequisites and turn it on during a maintenance window. Refer to
  [Refresh LXD on Host Cluster Nodes](../clusters/data-center/maas/create-manage-maas-lxd-clusters.md#refresh-lxd-on-host-cluster-nodes)
  for more information.

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PAC-4916 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-11915 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3515 -->

- Spectro Cloud now publishes security-hardened versions of many packs. These pack versions use security-hardened images
  to reduce the attack surface of your clusters. Their versions include `-shi` (for example, `42.4.0-shi`). Palette
  displays a **Hardened Images** (**HI**) indicator next to them. Security-hardened pack versions are optional, and the
  standard versions of each pack remain available. Refer to
  [Security-Hardened Pack Versions](../clusters/cluster-management/hardened-images.md#security-hardened-pack-versions)
  to check the cluster requirements and switch a pack to a security-hardened version. In this release, security-hardened
  pack versions are available only to clusters that connect to the Spectro Cloud registries. Artifact Studio does not
  include them in this release.

<!-- https://spectrocloud.atlassian.net/browse/PCP-4870 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-7838 -->

- You can now grant IAM principals access to EKS clusters with Amazon EKS access entries, which replace the `aws-auth`
  ConfigMap that AWS has deprecated. Set the authentication mode of a cluster to `api_and_config_map` or `api`, add
  access entries, and associate access policies at cluster or namespace scope. Configure access entries in the Cluster
  API (CAPI) override of a cluster or in the Kubernetes (EKS) pack values, on new or existing clusters. Changes do not
  repave nodes. Existing `iamAuthenticatorConfig` mappings in the Kubernetes (EKS) pack continue to work unless you
  switch a cluster to the `api` mode. Refer to
  [Grant Cluster Access with EKS Access Entries](../clusters/public-cloud/aws/eks-access-entries.md) for more
  information.

<!-- https://spectrocloud.atlassian.net/browse/PCP-2179 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-8076 -->

- You can now deploy AWS IaaS and Amazon EKS clusters on AWS Graviton instance types, which use the ARM64 architecture.
  Palette determines the architecture of each node pool from its instance type. On AWS IaaS clusters, Palette also
  selects the matching ARM64 image. On Amazon EKS clusters, select one of the new **AL2023_ARM_64_STANDARD** or
  **AL2023_ARM_64_NVIDIA** Amazon Machine Image (AMI) types. All node pools in a cluster must use the same architecture,
  including the control plane pool of an AWS IaaS cluster. AWS IaaS clusters with ARM64 node pools must use Palette
  eXtended Kubernetes (PXK). Refer to
  [ARM64 Instance Types](../clusters/public-cloud/aws/architecture.md#arm64-instance-types) for more information,
  including limitations.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PCP-7765 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-8079 -->

- You can now select a specific patch version of the Canonical Kubernetes pack when you create or update a cluster
  profile. If you select only a minor version, Palette continues to deploy the latest patch version of that minor
  version. Refer to [Cluster Profiles](../profiles/cluster-profiles/cluster-profiles.md#profile-layers) for more
  information about pack versions.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12565 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12775 -->

- You can now pause agent upgrades again on all clusters in a tenant or project in a single action, including clusters
  that override the tenant or project setting. While **Pause Agent Upgrades** is enabled, select **Re-pause agent
  upgrades on all clusters** in the tenant or project **Platform Settings**. Unlike disabling and re-enabling **Pause
  Agent Upgrades**, the re-pause does not resume agent upgrades at any point. Refer to
  [Re-Pause Agent Upgrades on All Clusters](../clusters/cluster-management/platform-settings/pause-platform-upgrades.md#re-pause-agent-upgrades-on-all-clusters)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12248 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3579 -->

- When you select **Add New Pack** in a cluster profile, Palette now displays a **Source** drop-down menu in place of
  the **Verified** checkbox. Select **Spectro Cloud (Verified)** or **Community** to filter packs by source. Refer to
  [Use Verified Packs](../integrations/verified_packs.md#use-verified-packs) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7390 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-8109 -->

- You can now refresh LXD in place on the existing nodes of MAAS host clusters with **Host LXD-Based Control Planes**
  enabled. Set `cloud.maas.lxd.autoRefresh` to `true` in the Kubernetes layer of the host cluster profile to refresh
  each node that runs an earlier LXD version to 5.0.10, or to the version that you set in
  `cloud.maas.lxd.targetVersion`. Palette refreshes one node at a time, and the control plane LXD VMs on the node keep
  running. New host cluster nodes that can reach the Snap Store now receive the target version, even if their OS image
  includes an earlier LXD version. Refer to
  [Refresh LXD on Host Cluster Nodes](../clusters/data-center/maas/create-manage-maas-lxd-clusters.md#refresh-lxd-on-host-cluster-nodes)
  for more information.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCP-7860 -->

- Fixed an issue that caused the API server load balancer of AWS IaaS clusters to stop accepting connections when its
  [custom security group ingress rules](../clusters/public-cloud/aws/architecture.md#custom-security-group-ingress-rules)
  contained duplicates. AWS treats rules with the same protocol, port range, and CIDR as duplicates, even when their
  descriptions differ. Palette now merges duplicate rules into one.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7927 -->

- Fixed an issue that caused AWS IaaS clusters deployed with a cloud account that uses
  [dynamic (STS) access credentials](../clusters/public-cloud/aws/add-aws-accounts.md#dynamic-access-credentials) to
  report repeated `CapacityQueryFailed` warning events with `UnauthorizedOperation` errors. As a result, the cluster
  autoscaler could not scale up a node pool whose **Minimum size** was `0`.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7946 -->

- Fixed an issue that caused [VMware vSphere cluster](../clusters/data-center/vmware/create-manage-vmware-clusters.md)
  deployments to fail with `unable to initialize control plane: vSphere cluster status not updated with Failure Domains`
  errors when the new cluster had the same name as a deleted cluster.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7952 -->

- Fixed an issue that caused Palette to delete an AKS or EKS [node pool](../clusters/cluster-management/node-pool.md)
  before its replacement was ready, even when the pool used the **Expand First** rolling update strategy. This occurred
  for changes that require a new node pool, such as a new instance type or disk size. Palette now keeps the existing
  node pool until its replacement is ready.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7953 -->

- Fixed an issue that caused AKS clusters with
  [local accounts disabled](../clusters/public-cloud/azure/enable-iam-features-aks/enable-microsoft-entra-id-aks.md) to
  remain in the **Deleting** state when you deleted them through a PCG. This occurred when Palette's Microsoft Entra ID
  access token for the cluster expired during the deletion. Palette now renews the expired token and completes the
  deletion.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7958 -->

- Fixed an issue that prevented Kubernetes from scheduling the cluster autoscaler pod on control plane nodes. When all
  worker [node pools](../clusters/cluster-management/node-pool.md) carried a `NoSchedule` taint, the pod stayed
  `Pending` after a node drain, repave, or upgrade, and node pool autoscaling stopped.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7962 -->

- Fixed an issue that caused the bastion node of [AWS IaaS](../clusters/public-cloud/aws/architecture.md) clusters to
  refuse SSH connections because Palette launched it from the cluster's node image. In AWS Commercial Cloud and AWS
  GovCloud regions, the bastion node now uses an unmodified Ubuntu image.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7983 -->

- Fixed an issue that caused IaaS clusters with **Update worker pools in parallel** turned on to update only one
  availability zone of a multi-zone [worker pool](../clusters/cluster-management/node-pool.md). This occurred after
  cluster profile changes that modified only pack values, such as commands or files added to the `kubeadmconfig` section
  of the OS or Kubernetes layer.

<!-- https://spectrocloud.atlassian.net/browse/PCP-8014 -->

- Fixed an issue that caused installations of the [Reach system](../clusters/pcg/architecture.md#reach-system) Helm
  chart to report `IssuerNotFound` events and Argo CD syncs of the chart to stall.

<!-- https://spectrocloud.atlassian.net/browse/PCP-8135 -->

- Fixed an issue that caused a cluster to remain in the **Deleting** state when it had a
  [repave](../clusters/cluster-management/node-pool.md#approve-cluster-repave) waiting for approval. The deletion now
  proceeds without repave approval.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12496 -->

- Fixed an issue that prevented the **Updates** dialog from opening on a cluster after you edited the values of a pack
  in place. This occurred when the pack name contained a slash (`/`), such as `bitnamicharts/nginx` from an OCI Helm
  registry.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12536 -->

- Fixed an issue that caused a self-hosted [PCG](../clusters/pcg/deploy-pcg-k8s.md) created through the Palette API with
  a `ProjectUid` header to be missing from the **Private Cloud Gateways** list. You also could not delete it. Palette
  now creates self-hosted PCGs at the tenant scope, even when the request includes a `ProjectUid` header.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12540 -->

- Fixed an issue that caused Palette API requests that create a self-hosted Azure
  [PCG](../clusters/pcg/deploy-pcg-k8s.md) to return only two of the three required install commands. Creating an Azure
  cloud account that uses a [managed identity](../clusters/public-cloud/azure/azure-managed-identities.md) through that
  PCG then failed with a `Private Cloud Gateway is not responding` error.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12572 -->

- Fixed an issue that caused the Palette API to reject valid [node pool](../clusters/cluster-management/node-pool.md)
  **Additional Labels** whose value is a single character, such as the `b` value in `upgrade:b`, in cluster create
  requests.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12578 -->

- Fixed an issue that caused the **Profile** and **Overview** tabs of a cluster to display version `1.0.0` for every
  manifest layer, instead of the version set in the [cluster profile](../profiles/cluster-profiles/cluster-profiles.md).

<!-- https://spectrocloud.atlassian.net/browse/PEM-12936 -->

- Fixed an issue that caused the `hashboard` pod of
  [self-hosted Palette and Palette VerteX](../architecture/palette-namespaces-pods.md#self-hosted-management-cluster-namespaces-and-pods)
  to restart repeatedly with out-of-memory errors when a large backlog of cluster resource usage data accumulated. The
  pod logged `TransactionExceededLifetimeLimitSeconds` errors.

#### Deprecations and Removals

<!-- https://spectrocloud.atlassian.net/browse/PEM-12145 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12769 -->

- Palette removes the `GET /v1/spectroclusters/{uid}/assets` [API endpoint](/api/introduction). Use
  `GET /v1/spectroclusters/{uid}/assets/manifest` to retrieve the cluster manifest instead. Other
  `/v1/spectroclusters/{uid}/assets` endpoints continue to work. Update any automation, script, or integration that
  calls `GET /v1/spectroclusters/{uid}/assets` before you upgrade, because those calls fail after the upgrade.

<!-- https://spectrocloud.atlassian.net/browse/PEM-5289 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12767 -->

- The Quickstart installation mode for self-hosted Palette and the migration from a Quickstart installation to an
  Enterprise Cluster are no longer available. Use the [`ec` command](../automation/palette-cli/commands/ec.md) of the
  [Palette CLI](../automation/palette-cli/palette-cli.md) or the
  [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) to install
  self-hosted Palette.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12353 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12357 -->

- The `POST /v1/users/summary` and `POST /v1/teams/summary` Palette [API endpoints](/api/introduction) are now
  deprecated. Use the paginated `POST /v2/users/summary` and `POST /v2/teams/summary` endpoints instead. They accept the
  same request body and return the same fields, one page at a time. If you use only the Palette UI, no action is
  required. Update any scripts and integrations that call the v1 endpoints directly. Refer to
  [Migrate to the v2 Users and Teams Summary Endpoints](/api/introduction#migrate-to-the-v2-users-and-teams-summary-endpoints)
  for the steps, and to the [Deprecations](./announcements.md#deprecations) table for the removal timeline.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12254 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12771 -->

- The `GET /v1/system/config/registries/{registryName}` system [API endpoint](/api/introduction) on self-hosted Palette
  and Palette VerteX is now deprecated and has no replacement. The `PUT` and `DELETE` operations on the same path are
  not deprecated. Remove any calls to the `GET` endpoint from your automation, scripts, and integrations. Refer to the
  [Deprecations](./announcements.md#deprecations) table for the removal timeline.

<!-- https://spectrocloud.atlassian.net/browse/PEM-7335 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12768 -->

- The `GET /v1/spectroclusters/{uid}/assets/kubeconfig` Palette [API endpoint](/api/introduction) is now deprecated. The
  `PUT` operation on the same path is not deprecated. Depending on the cluster's OIDC configuration and your Palette
  permissions, the deprecated endpoint returns either the admin kubeconfig file or the OIDC-based kubeconfig file. Use
  `GET /v1/spectroclusters/{uid}/assets/adminKubeconfig` for the admin kubeconfig file, which is intended for
  automation. Use `GET /v1/spectroclusters/{uid}/assets/kubeconfigclient` for the OIDC-based kubeconfig file. Unlike the
  deprecated endpoint, it does not fall back to the admin kubeconfig file. It returns an HTTP 404 error when the cluster
  has no OIDC-based kubeconfig file, such as when OIDC is not configured. Refer to
  [Kubeconfig](../clusters/cluster-management/kubeconfig.md#cluster-admin) for the permissions each file requires, and
  to the [Deprecations](./announcements.md#deprecations) table for the removal timeline.

<!-- https://spectrocloud.atlassian.net/browse/PFR-1173 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12931 -->

- The **Monthly On Demand** plan, which lets Palette SaaS tenants pay monthly by card, is now deprecated. The **Free
  Tier**, **Annual Subscription**, and **AWS Marketplace** plans are not affected. If your tenant uses the **Monthly On
  Demand** plan, contact your Spectro Cloud representative to move to a different plan. Refer to the
  [Deprecations](./announcements.md#deprecations) table for the removal timeline.

### Edge

<!-- release-notes-edge-callout-4.10.c-start -->

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.58 Palette release is 4.10.21.

:::

<!-- release-notes-edge-callout-4.10.c-end -->

#### Breaking Changes {#breaking-changes-edge-4.10.c}

<!-- https://spectrocloud.atlassian.net/browse/PE-10264 -->

- Connected Edge hosts with agent upgrades paused now keep their current Palette agent version when you add them to a
  cluster or use them to create one. Previously, the agent upgraded to the latest version in both cases. To install a
  specific agent version instead, set the `stylusPackage` parameter in the OS pack of the cluster profile. To upgrade
  the agent to the latest version, resume agent upgrades. Refer to
  [Pause Agent Upgrades](../clusters/cluster-management/platform-settings/pause-platform-upgrades.md#agent-upgrades-for-pcg-and-edge-hosts)
  for more information.

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PE-9878 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-10272 -->

- Edge hosts in centrally managed Edge Native clusters can now connect to the cluster network through a VLAN. When you
  assign an Edge host to a node pool in the Palette UI or through the [Palette API](/api/introduction), you can set a
  VLAN ID and secondary IP addresses for its NIC. The Edge host creates the VLAN sub-interface when it joins the cluster
  and removes it when it leaves the cluster. Refer to
  [VLAN Sub-Interfaces](../clusters/edge/site-deployment/cluster-deployment.md#vlan-sub-interfaces) for more
  information.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PE-9462 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-10271 -->

- When a cluster profile update changes the OS, Kubernetes, network, or storage layer of an Edge cluster, the Palette
  agent now holds the add-on layers until the infrastructure layers finish upgrading, so that add-on packs deploy on the
  upgraded infrastructure. The agent also waits for the network layer to finish rolling out before it upgrades the
  storage layer. Updates that change only add-on layers do not wait. Refer to
  [Edge Cluster Upgrade Behavior](../clusters/edge/cluster-management/upgrade-behavior.md#upgrade-order) for more
  information.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-9872 -->

- Fixed an issue that caused the Kubernetes resources created by an attached manifest to remain on Edge clusters after
  you removed the manifest from the [cluster profile](../profiles/cluster-profiles/cluster-profiles.md). This occurred
  when no other manifest was attached to the same pack layer.

<!-- https://spectrocloud.atlassian.net/browse/PE-10146 -->

- Fixed an issue that prevented Kubernetes upgrades of Edge clusters from starting when the tag of the cluster's
  [provider image](../clusters/edge/edgeforge-workflow/palette-canvos/build-provider-images/build-provider-images.md)
  was longer than 63 characters.

<!-- https://spectrocloud.atlassian.net/browse/PE-10216 -->

- Fixed an issue that caused pods on Edge clusters to fail with `ImagePullBackOff` errors when they referenced an image
  from a [content bundle](../clusters/edge/edgeforge-workflow/palette-canvos/build-content-bundle.md) by its digest
  instead of its tag. These pods now use the copy of the image that the content bundle loaded onto the Edge host.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12833 -->

- Fixed an issue that caused a node to remain in the **Deleting** state after you removed its Edge host from a node pool
  of an [Edge cluster](../clusters/edge/site-deployment/cluster-deployment.md). The Edge host also remained in use. This
  occurred when the Palette agent was updating the node's status at the same time.

#### Deprecations and Removals

<!-- https://spectrocloud.atlassian.net/browse/PEM-12289 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12772 -->

- The `PATCH /v1/edgehosts/{uid}/hostPairingKey` and `PATCH /v1/edgehosts/{uid}/hostCheckSum` Palette
  [API endpoints](/api/introduction) are now deprecated, along with the `hostPairingKey` and `hostChecksum` fields in
  Edge host API requests and responses. They belong to the original, manual Edge host pairing workflow and have no
  replacement. Remove any calls to these endpoints and any use of these fields from your automation, scripts, and
  integrations. Refer to the [Deprecations](./announcements.md#deprecations) table for the removal timeline.

### VerteX

#### Features

- Includes all Palette features, improvements, breaking changes, and deprecations in this release. Refer to the
  [Palette section](#palette-enterprise-4.10.c) for more details.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12359 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12773 -->

- Palette VerteX now supports several hundred additional Amazon EC2 instance types for AWS IaaS and Amazon EKS clusters
  deployed to the AWS GovCloud `us-gov-west-1` and `us-gov-east-1` regions. The additions include seventh-generation
  instance types, such as M7i, M7i-flex, C7i, and R7i. They also include eighth-generation instance types and AWS
  Graviton (ARM64) instance types, such as C8gn, M8g, and R8g. Previously, these instance types did not appear in the
  instance type list for these regions, and cluster create and update requests that used them failed. On self-hosted
  Palette VerteX installations, including airgap installations, the new instance types become available after the first
  daily instance type sync that follows the upgrade. The sync runs at 11:00 UTC.

### Automation

<!-- release-notes-automation-callout-4.10.c-start -->

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.10.58 Palette release is
4.10.21. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

<!-- release-notes-automation-callout-4.10.c-end -->

#### Features

<!-- release-notes-automation-features-4.10.c-start -->

- Terraform version 0.30.9 of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) is
  now available. For more details, refer to the Terraform provider
  [release page](https://github.com/spectrocloud/terraform-provider-spectrocloud/releases).
- Crossplane version 0.30.9 of the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) is
  now available.

<!-- release-notes-automation-features-4.10.c-end -->

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PLT-2579 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3583 -->

- You can now install the Palette CLI with the `apt`, `dnf`, `yum`, or `zypper` package manager on Linux AMD64 and ARM64
  hosts, instead of downloading the binary. Refer to
  [Install with a Package Manager](../automation/palette-cli/install-palette-cli.md#install-with-a-package-manager) for
  more information.

### December 13, 2026 - Component Updates {#component-updates-2026-50}

<!-- COMPONENT UPDATES TICKET: DOC-3580 -->
<!-- RELEASE DATE: December 13, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: 4.10.58 -->
<!-- RELEASE ARTIFACT STUDIO:  -->
<!-- RELEASE TERRAFORM VERSION: 0.30.9 -->

The following components have been updated for Palette version 4.10.58.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.30.9  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.30.9  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.10.58 |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.10.58 |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3580. DO NOT DELETE. -->

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PAC-5426 -->

- Added Kubernetes 1.35.11, 1.35.12, 1.36.7, and 1.37.3 to the FIPS and non-FIPS variants of the `edge-k8s` pack for
  Edge clusters.
- Added Kubernetes 1.35.11, 1.35.12, 1.36.7, and 1.37.3 to the FIPS and non-FIPS variants of the `kubernetes` pack.

<!-- END COMPONENT UPDATES BODY: DOC-3580. DO NOT DELETE. -->

#### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3580. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.20.4 |
| <VersionedLink text="aws-alb" url="/integrations/packs/?pack=aws-alb" /> | `addon` | :white_check_mark: | :x: | 3.7.1 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.69.0 |
| <VersionedLink text="csi-azure" url="/integrations/packs/?pack=csi-azure" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.36.3 |
| <VersionedLink text="csi-local-path-provisioner" url="/integrations/packs/?pack=csi-local-path-provisioner" /> | `csi` | :white_check_mark: | :white_check_mark: | 0.0.38 |
| <VersionedLink text="csi-local-path-provisioner-addon" url="/integrations/packs/?pack=csi-local-path-provisioner-addon" /> | `addon` | :white_check_mark: | :white_check_mark: | 0.0.38 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.35.11 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.35.12 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.36.7 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.37.3 |
| <VersionedLink text="karpenter" url="/integrations/packs/?pack=karpenter" /> | `addon` | :white_check_mark: | :x: | 1.15.4 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.35.11 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.35.12 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.36.7 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.37.3 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 31.0.2 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 94.5.0 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 43.1.0 |
| <VersionedLink text="zot-registry" url="/integrations/packs/?pack=zot-registry" /> | `addon` | :white_check_mark: | :white_check_mark: | 0.1.138 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3580. DO NOT DELETE. -->

## December 7, 2026 - Release 4.10.48-rev.2

<!-- PATCH RELEASE TICKET: DOC-3563 -->
<!-- PATCH RELEASE VERSION: 4.10.48-rev.2 -->
<!-- PATCH RELEASE CANDIDATES: PEM-12594 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12594 -->

- Applied security fixes to improve the platform's security posture.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.48-rev.2 Palette release is
4.10.17-rev.2.

:::

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.10.48-rev.2 Palette release
is 4.10.16-rev.3. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## December 4, 2026 - Component Updates {#component-updates-2026-49}

<!-- COMPONENT UPDATES TICKET: DOC-3530 -->
<!-- RELEASE DATE: December 4, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE:  -->
<!-- RELEASE ARTIFACT STUDIO: 4.10.11 -->
<!-- RELEASE TERRAFORM VERSION: 0.30.8 -->

The following components have been updated for Palette version 4.10.13 - 4.10.48.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio-v2.md)                                                             | 4.10.11 |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.30.8  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.30.8  |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3530. DO NOT DELETE. -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1326 -->

- The Artifact Studio header now shows **Cluster Profiles** and **Profile Bundles** as separate items. Each item opens
  the profiles catalog filtered to that profile type.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1358 -->

- Artifact Studio now shows its footer on every page, including the pages that you can open without signing in. The
  footer links to the Artifact Studio documentation and the API reference.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1359 -->

- Artifact Studio now offers **Copy as curl** and **Copy as wget** for downloads, so you can download an artifact
  directly to a remote machine without building the URL by hand.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1363 -->

- The Artifact Studio header now links to the Artifact Studio documentation and the API documentation.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2566 -->

- Fixed an issue in the Spectro Cloud Terraform and Crossplane providers where the providers did not detect Day-2
  changes to some machine pool fields, so `terraform plan` reported no changes and the update did not reach Palette. The
  fix covers `additional_security_groups` and `disk_size_gb` for the `spectrocloud_cluster_aws` resource, `azs` and
  `disk` for the `spectrocloud_cluster_azure` resource, and the `edge_host` fields `vlan_id`, `secondary_ips`,
  `additional_labels`, and `taints` for the `spectrocloud_cluster_edge_native` resource.

<!-- END COMPONENT UPDATES BODY: DOC-3530. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3530. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.20.2 |
| <VersionedLink text="aws-alb" url="/integrations/packs/?pack=aws-alb" /> | `addon` | :white_check_mark: | :x: | 3.7.0 |
| <VersionedLink text="aws-efs" url="/integrations/packs/?pack=aws-efs" /> | `addon` | :white_check_mark: | :x: | 4.0.0 |
| <VersionedLink text="cni-flannel" url="/integrations/packs/?pack=cni-flannel" /> | `cni` | :x: | :white_check_mark: | 0.28.11 |
| <VersionedLink text="csi-aws-efs" url="/integrations/packs/?pack=csi-aws-efs" /> | `csi` | :white_check_mark: | :x: | 4.0.0 |
| <VersionedLink text="csi-rook-ceph-helm" url="/integrations/packs/?pack=csi-rook-ceph-helm" /> | `csi` | :white_check_mark: | :x: | 1.21.3 |
| <VersionedLink text="csi-rook-ceph-helm-addon" url="/integrations/packs/?pack=csi-rook-ceph-helm-addon" /> | `addon` | :white_check_mark: | :x: | 1.21.3 |
| <VersionedLink text="csi-vsphere-csi" url="/integrations/packs/?pack=csi-vsphere-csi" /> | `csi` | :white_check_mark: | :white_check_mark: | 3.8.1 |
| <VersionedLink text="lb-metallb-helm" url="/integrations/packs/?pack=lb-metallb-helm" /> | `addon` | :x: | :white_check_mark: | 0.16.2 |
| <VersionedLink text="nvidia-gpu-operator-ai" url="/integrations/packs/?pack=nvidia-gpu-operator-ai" /> | `addon` | :white_check_mark: | :x: | 26.7.3 |
| `piraeus-netiface-builder` | `addon` | :x: | :white_check_mark: | 0.1.3-rev1 |
| <VersionedLink text="piraeus-operator" url="/integrations/packs/?pack=piraeus-operator" /> | `csi` | :white_check_mark: | :white_check_mark: | 2.12.1-rev1 |
| <VersionedLink text="piraeus-operator-addon" url="/integrations/packs/?pack=piraeus-operator-addon" /> | `addon` | :white_check_mark: | :white_check_mark: | 2.12.1-rev1 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 31.0.0 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 94.3.0 |
| <VersionedLink text="reloader" url="/integrations/packs/?pack=reloader" /> | `addon` | :x: | :white_check_mark: | 1.4.25 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 43.0.0 |
| <VersionedLink text="vault" url="/integrations/packs/?pack=vault" /> | `addon` | :white_check_mark: | :x: | 0.35.0 |
| <VersionedLink text="volume-snapshot-controller" url="/integrations/packs/?pack=volume-snapshot-controller" /> | `addon` | :white_check_mark: | :x: | 8.7.1 |
| <VersionedLink text="zot-registry" url="/integrations/packs/?pack=zot-registry" /> | `addon` | :white_check_mark: | :white_check_mark: | 0.1.135 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3530. DO NOT DELETE. -->

## December 4, 2026 - PaletteAI VM Launchpad 4.10.27 {#vm-launchpad-4.10.27}

<!-- VM LAUNCHPAD RELEASE NOTES TICKET: DOC-3411 -->

This release delivers version 4.10.27 of the PaletteAI VM Launchpad appliance, which runs on Palette 4.10.48.

### Breaking Changes {#breaking-changes-vm-launchpad-4.10.27}

<!-- https://spectrocloud.atlassian.net/browse/PVM-1016 -->

- PaletteAI VM Launchpad no longer stores uploaded package files and branding images on a persistent volume attached to
  its pod, and the upgrade does not copy them. Before you upgrade, keep a copy of every custom package and branding
  image that you uploaded, and upload them again after the upgrade. If you use the VMO pack, configure a package store
  before you upload them, or PaletteAI VM Launchpad loses those custom packages and branding images when its pod
  restarts. This applies to the PaletteAI VM Launchpad appliance and to VMO pack deployments that set
  `persistence.enabled` to `true`. Refer to
  [Upgrade Considerations](../vm-management/vm-launchpad/virtual-machines/packages.md#upgrade-considerations).

- PaletteAI VM Launchpad no longer includes the **System** > **Storage** page or its API endpoints, because it no longer
  uses the persistent volume that the page managed. Requests to these endpoints do not return an error. They return the
  PaletteAI VM Launchpad web interface with a `200` status code, so a removed call can appear to succeed. Remove the
  following calls from your automation.

  - `GET /api/v1/system/storage/status`

  - `POST /api/v1/system/storage/enable`

  - `PATCH /api/v1/system/storage/resize`

### Features

<!-- https://spectrocloud.atlassian.net/browse/PVM-451 -->

- Platform Admins can now create custom VMO roles that grant only the permissions they choose. They can assign custom
  roles to users and groups cluster-wide or in selected namespaces. Built-in roles stay read-only, but you can clone one
  as a starting point for a custom role. Refer to
  [Custom Roles](../vm-management/vm-launchpad/access-management/vmo-roles.md#custom-roles).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1313 -->

- <TpBadge /> The VM Migration Assistant can now migrate VMs from Nutanix AHV, as a Tech Preview. When you create a
  source provider, select **Nutanix AHV** and connect to Prism Element or Prism Central. Spectro Cloud has not verified
  migrations through Prism Central. Nutanix AHV migrations are cold migrations only. **Fetch certificate from URL** does
  not work in the VM Migration Assistant service console, so paste or upload the Prism CA certificate bundle instead.
  Refer to [Create Source Providers](../vm-management/vm-migration-assistant/create-source-providers.md).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1630 -->
<!-- https://spectrocloud.atlassian.net/browse/PVM-1637 -->
<!-- https://spectrocloud.atlassian.net/browse/PVM-1644 -->

- <TpBadge /> When you create a VMware vSphere source provider, the VM Migration Assistant now fills in the **VDDK init
  image** field with the OpenVDDK image, as a Tech Preview. OpenVDDK is an open source implementation of the VMware
  Virtual Disk Development Kit (VDDK) library, so you no longer need a Broadcom account or your own VDDK image.
  PaletteAI VM Launchpad appliances include the OpenVDDK image. You can still use your own VDDK image. Refer to [Create
  Source Providers](../vm-management/vm-migration-assistant/create-source-providers.md#prerequisites).

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PVM-1292 -->

- FIPS PaletteAI VM Launchpad appliances now run the Keycloak database as a CloudNativePG cluster. The upgrade migrates
  the data to the new cluster automatically and leaves the previous database in place. After you confirm that you can
  sign in to Keycloak, you can optionally delete the `postgres` StatefulSet and Service, the `pgdata-postgres-0`
  PersistentVolumeClaim, and the `keycloak-db-credentials` Secret from the `keycloak` namespace. The PersistentVolume
  bound to `pgdata-postgres-0` uses the `Retain` reclaim policy, so it keeps the previous database after you delete the
  claim. When you no longer need the previous database for a rollback, you can also delete the PersistentVolume.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1547 -->

- If you hold the `vmo:system:read` and `vmo:system:write` permissions, you can now discover, register, and unregister
  host devices for Peripheral Component Interconnect (PCI) and GPU passthrough from the **Host Devices** section of the
  **KubeVirt Configuration** page. Previously, you could manage host devices only from the **Hardware** step of the
  **Create Virtual Machine** wizard. Refer to
  [Host Devices](../vm-management/vm-launchpad/kubevirt-configuration.md#host-devices).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1520 -->

- PaletteAI VM Launchpad appliances now include version 1.4.23 of the Reloader pack, because version 0.1.128 of the Zot
  registry pack requires it.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PVM-1494 -->

- Fixed an issue that caused upgrades to leave the KubeVirt and Containerized Data Importer (CDI) Custom Resource
  Definitions (CRDs) at the version that was first installed on the cluster. On clusters first installed with a 4.8
  version of the VMO pack, the upgrade to KubeVirt 1.9.0 did not complete. On other clusters, saving a KubeVirt setting
  that was added after the cluster was first installed failed with the
  `KubeVirt apiserver unreachable or returned invalid response` error. Upgrades now update both CRDs, including on
  clusters whose CRDs are already out of date. This applies to the PaletteAI VM Launchpad appliance and to the VMO pack.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1483 -->

- Fixed an issue that could stall upgrades of non-FIPS PaletteAI VM Launchpad appliances when both replicas of the
  Keycloak database stored their data on the same node. The replicas now run on separate nodes, and the upgrade to
  version 4.10.27 first moves replicas that share a node to separate nodes.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1514 -->

- Fixed a security issue that allowed users who could reach a VM Migration Assistant service console configured without
  OIDC to open interactive sessions, such as a pod terminal or a VM console, through the service console's Kubernetes
  proxy. The service console now refuses these requests, including from users who sign in with OIDC, and migration
  workflows keep working.

  To require users to sign in to the service console, set `vm-migration-assistant-ui.console.deployment.env.userAuth` to
  `oidc` in your VM Migration Assistant profile. The default value is `disabled`. Refer to
  [Create the Profile](../vm-management/vm-migration-assistant/create-vm-migration-assistant-profile.md#create-the-profile).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1395 -->

- Fixed security issues that allowed users to read or change resources in namespaces outside their access through the
  PaletteAI VM Launchpad API, such as the Secrets of other namespaces and namespace policies. These requests now respect
  each user's namespace scope. Reading the `sysprep` configuration of a VM template now requires the `vmo:vm:create` or
  `vmo:vm:update` permission, so users with only the **Operator** or **Viewer** role can no longer read it.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1405 -->

- Fixed a security issue that caused API keys to keep the permissions of a group after an administrator removed the
  key's creator from the group. Group membership changes that you make in PaletteAI VM Launchpad now reach that user's
  API keys without waiting for the user to sign in again. Refer to
  [Edit a Group](../vm-management/vm-launchpad/access-management/groups.md#edit-a-group).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1397 -->

- Fixed a security issue that allowed every service account in the cluster to create pods and clone volumes in the
  `default` namespace, the golden images namespace (`vmo-golden-images` by default), and every namespace enabled for
  VMs. Only the PaletteAI VM Launchpad service account now holds this access.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1419 -->

- Fixed a security issue that bound the Headlamp service account on PaletteAI VM Launchpad appliances to the
  `cluster-admin` role. The service account now uses the read-only Kubernetes `view` role, and Headlamp users can do
  only what their own role allows.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1425 -->

- Fixed an issue that could fill the disk of the node that receives a content bundle upload, causing pod evictions and
  making the local registry unavailable. Uploads now confirm that the node has enough disk space for extraction before
  they write to disk. They also use less disk space during and after the import. The fix applies to content bundles that
  you upload after the upgrade, not to the bundle that you upload for this upgrade.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1565 -->

- Fixed an issue that caused each SeaweedFS pod on non-FIPS PaletteAI VM Launchpad appliances to request 5 GiB of
  memory, which left less memory for VMs. As a result, VMs and live migration target pods could fail to schedule with an
  `Insufficient memory` message. Each SeaweedFS pod now requests 1 GiB of memory, the same as on FIPS appliances, which
  frees about 4 GiB of memory on each node.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1549 -->

- Fixed an issue that caused package uploads from **Image Catalog** > **Packages** to fail with the
  `Upload failed: 504: Gateway Timeout` error when an upload took longer than 10 minutes. For example, the upload of a
  large ISO over a slow Virtual Private Network (VPN) connection could fail. PaletteAI VM Launchpad appliances now allow
  each upload to take up to 30 minutes.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1522 -->

- Fixed an issue that caused finalization of Ubuntu golden images to fail in airgap environments with the
  `the agent is not running in the installed image` error. The airgap variant of the built-in Ubuntu auto-install script
  no longer makes the builder VM wait for a cloud metadata service when it boots. Finalization now waits up to 6 minutes
  for the guest agent. If finalization fails, **Finalize** remains available so that you can try again. This applies to
  the PaletteAI VM Launchpad appliance and to the VMO pack.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1527 -->

- Fixed an issue with finalization of Windows golden images built with the built-in **Windows 11 / Server 2022+
  Autounattend** auto-install script. Finalization could fail, or capture an image that had already gone through Windows
  setup, because it restarted a builder VM that the script had already generalized with `sysprep`. For Windows builder
  VMs, the **Finalize Template** drop-down menu in the **Finalize** dialog now defaults to **None**, so finalization
  captures the generalized disk without restarting the VM. This applies to the PaletteAI VM Launchpad appliance and to
  the VMO pack.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1126 -->

- Fixed an issue that caused PaletteAI VM Launchpad to reset two KubeVirt settings each time the `vmo-manager` pod
  restarted, such as during an upgrade. It added **LiveMigrate** back to the **Workload update methods** field and set
  the **VM rollout strategy** field to **Live update**. As a result, VMs could start live migrating after an upgrade
  even though you had removed **LiveMigrate** on the **KubeVirt Configuration** page. Your **Workload update methods**
  and **VM rollout strategy** settings now persist across restarts and upgrades. This applies to the PaletteAI VM
  Launchpad appliance and to the VMO pack.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1586 -->

- Fixed an issue that allowed users of the VM Migration Assistant service console to open every pod in the cluster from
  a migration pod page. After a user selected **All Projects**, the **Pods** breadcrumb on a migration pod page listed
  the pods in all namespaces, and users could view and edit the YAML of those pods. Migration pod pages now show only a
  **Pod details** breadcrumb, with no link to a list of pods.

## November 27, 2026 - Component Updates {#component-updates-2026-48}

<!-- COMPONENT UPDATES TICKET: DOC-3496 -->
<!-- RELEASE DATE: November 27, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: 4.10.48 -->
<!-- RELEASE ARTIFACT STUDIO: 4.10.10 -->
<!-- RELEASE TERRAFORM VERSION:  -->

The following components have been updated for Palette version 4.10.13 - 4.10.48.

| Component                                                                                             | Version |
| ----------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio.md)                                                    | 4.10.10 |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) | 4.10.48 |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)        | 4.10.48 |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3496. DO NOT DELETE. -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PAC-5334 -->

- Added Canonical Kubernetes 1.34.12 and 1.35.10 to the non-FIPS variant of the `edge-canonical` pack for Edge clusters.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1283 -->

- Fixed an issue in Artifact Studio where the **Content Bundle** helper text in the **Download Options** drawer for
  Palette Enterprise referred to an ISO with content, which the drawer does not offer.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1284 -->

- Fixed an issue in Artifact Studio where some pages labeled the organization admin role **Org admin** and others
  labeled it **Admin**. All pages now label the role **Admin**.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1385 -->

- Fixed an issue in Artifact Studio where the profile bundle details drawer and details page made the app version and
  profile bundle version hard to find. Both now show these two versions for the selected build as labeled fields.

<!-- END COMPONENT UPDATES BODY: DOC-3496. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3496. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.18.3 |
| <VersionedLink text="cni-aws-vpc-eks-helm" url="/integrations/packs/?pack=cni-aws-vpc-eks-helm" /> | `cni` | :white_check_mark: | :white_check_mark: | 1.23.3 |
| <VersionedLink text="cni-cilium-oss" url="/integrations/packs/?pack=cni-cilium-oss" /> | `cni` | :white_check_mark: | :x: | 1.20.5 |
| <VersionedLink text="cni-flannel" url="/integrations/packs/?pack=cni-flannel" /> | `cni` | :white_check_mark: | :x: | 0.28.11 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.68.1 |
| <VersionedLink text="csi-gcp-driver" url="/integrations/packs/?pack=csi-gcp-driver" /> | `csi` | :white_check_mark: | :x: | 1.29.1 |
| <VersionedLink text="csi-portworx-generic" url="/integrations/packs/?pack=csi-portworx-generic" /> | `csi` | :white_check_mark: | :x: | 3.7.2 |
| <VersionedLink text="edge-canonical" url="/integrations/packs/?pack=edge-canonical" /> | `k8s` | :white_check_mark: | :x: | 1.34.12 |
| <VersionedLink text="edge-canonical" url="/integrations/packs/?pack=edge-canonical" /> | `k8s` | :white_check_mark: | :x: | 1.35.10 |
| <VersionedLink text="external-dns" url="/integrations/packs/?pack=external-dns" /> | `addon` | :white_check_mark: | :x: | 0.24.0 |
| <VersionedLink text="headlamp" url="/integrations/packs/?pack=headlamp" /> | `addon` | :white_check_mark: | :x: | 0.46.0 |
| <VersionedLink text="karpenter" url="/integrations/packs/?pack=karpenter" /> | `addon` | :white_check_mark: | :white_check_mark: | 1.15.3 |
| <VersionedLink text="kgateway" url="/integrations/packs/?pack=kgateway" /> | `addon` | :x: | :white_check_mark: | 2.5.2 |
| <VersionedLink text="portworx-add-on" url="/integrations/packs/?pack=portworx-add-on" /> | `addon` | :white_check_mark: | :x: | 3.7.2 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 30.0.0 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 93.9.0 |
| <VersionedLink text="reloader" url="/integrations/packs/?pack=reloader" /> | `addon` | :x: | :white_check_mark: | 1.4.24 |
| <VersionedLink text="reloader" url="/integrations/packs/?pack=reloader" /> | `addon` | :white_check_mark: | :x: | 1.4.25 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 42.4.1 |
| <VersionedLink text="zot-registry" url="/integrations/packs/?pack=zot-registry" /> | `addon` | :white_check_mark: | :white_check_mark: | 0.1.133 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3496. DO NOT DELETE. -->

## November 26, 2026 - Release 4.10.48

The following component updates are applicable to this release:

- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3512 -->
<!-- PATCH RELEASE VERSION: 4.10.48 -->
<!-- PATCH RELEASE CANDIDATES: PEM-12761 PEM-12813 PE-10295 PE-10267 PE-10239 PEM-12724 PEM-12730 PEM-12478 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12761 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12813 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-10295 -->

- Applied security fixes to improve the platform's security posture.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12724 -->

- Reduced MongoDB memory usage during the scheduled cleanup of cluster metrics. Palette now runs each cleanup job on one
  replica of its management services instead of on every replica.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-12730 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12478 -->

- Fixed an issue that caused [Headlamp](../clusters/cluster-management/headlamp.md) to stay on its loading screen when
  you opened it from a cluster's **Connect** link through Spectro Proxy. This occurred when Palette took longer than 15
  seconds to respond, for example, over a slow network connection.

<!-- https://spectrocloud.atlassian.net/browse/PE-10239 -->

- Fixed an issue that caused Palette to report an [Edge](../clusters/edge/edge.md) host as upgraded when its operating
  system and Kubernetes upgrade did not complete. For example, if the upgrade rolled back to the previous image, the
  host stayed on the previous Kubernetes version, and Palette did not retry the upgrade.

<!-- https://spectrocloud.atlassian.net/browse/PE-10267 -->

- Fixed an issue that caused pods on airgapped Edge clusters to enter the `ImagePullBackOff` state during a cluster
  profile upgrade. This occurred when a pod that used an image from the previous profile version restarted before its
  add-on pack finished upgrading.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.48 Palette release is 4.10.17.

:::

## November 23, 2026 - Release 4.10.47

The following component updates are applicable to this release:

- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3490 -->
<!-- PATCH RELEASE VERSION: 4.10.47 -->
<!-- PATCH RELEASE CANDIDATES: PEM-12742 -->

Palette 4.10.47 is a Helm-only release. It is available only for self-hosted Palette and Palette VerteX instances that
you install with Helm.

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12742 -->

- Added the `global.ipFamily` parameters to the Palette and Palette VerteX Helm charts. Use them to install self-hosted
  Palette or Palette VerteX on a Kubernetes cluster that uses IPv6 or dual-stack networking, such as an Amazon EKS
  cluster that uses the IPv6 IP family. Refer to
  [Install Palette on an IPv6 EKS Cluster](../enterprise-version/install-palette/install-on-kubernetes/install-ipv6-eks.md)
  and
  [Install Palette VerteX on an IPv6 EKS Cluster](../vertex/install-palette-vertex/install-on-kubernetes/install-ipv6-eks.md).

<!-- https://spectrocloud.atlassian.net/browse/PEM-12742 -->

- Added IPv6 support for centrally managed [Edge](../clusters/edge/edge.md) clusters. Edge clusters that use
  <VersionedLink text="Palette eXtended Kubernetes - Edge (PXK-E)" url="/integrations/packs/?pack=edge-k8s" /> and the
  Cilium Container Network Interface (CNI) can now use IPv6-only or dual-stack networking. Refer to [Deploy an IPv6 Edge
  Cluster](../clusters/edge/networking/ipv6.md) for the prerequisites and limitations.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.47 Palette release is 4.10.16.

:::

## November 20, 2026 - Release 4.10.45

The following component updates are applicable to this release:

- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3466 -->
<!-- PATCH RELEASE VERSION: 4.10.45 -->
<!-- PATCH RELEASE CANDIDATES: PE-10197 PCP-8019 PCP-8007 PCP-7991 -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCP-8019 -->

- Fixed an issue that caused the control plane nodes of self-hosted [Palette](../enterprise-version/upgrade/upgrade.md)
  and [Palette VerteX](../vertex/upgrade/upgrade.md) management clusters on VMware vSphere to stay on the previous
  Kubernetes version after an upgrade from version 4.9. The `palette-controller-manager` logs showed the error
  `no matches for kind "VSphereMachineTemplateList" in version "infrastructure.cluster.x-k8s.io/v1beta2"`.

<!-- https://spectrocloud.atlassian.net/browse/PE-10197 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-8007 -->

- Fixed an issue that caused the Kubelet to fail to start on [Edge](../clusters/edge/edge.md) control plane nodes that
  use <VersionedLink text="Palette eXtended Kubernetes - Edge (PXK-E)" url="/integrations/packs/?pack=edge-k8s" /> after
  a node ran for more than one year without a reboot or an upgrade. When the Kubelet restarted (for example, during a
  [certificate renewal](../clusters/edge/cluster-management/certificate-renewal.md)), it failed with the error
  `part of the existing bootstrap client certificate in /etc/kubernetes/kubelet.conf is expired`, and the node became
  `NotReady`.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7991 -->

- Fixed an issue that caused Palette to request a disk erase each time it released a machine back to MAAS, including
  when Storage Area Network (SAN) volumes were still attached to the node. Palette no longer requests a disk erase by
  default. To erase disks on release, set `eraseDisksOnRelease` in a cluster-level
  [Cluster API override](../architecture/override-capi-properties/maas-capi-override-reference.md#disk-erase-on-machine-release).
  MAAS still erases disks on release if your MAAS environment is configured to do so.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.45 Palette release is 4.10.15.

:::

## November 20, 2026 - Component Updates {#component-updates-2026-47}

<!-- COMPONENT UPDATES TICKET: DOC-3450 -->
<!-- RELEASE DATE: November 20, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: 4.10.45 -->
<!-- RELEASE ARTIFACT STUDIO: 4.10.9 -->
<!-- RELEASE TERRAFORM VERSION: 0.30.7 -->

The following components have been updated for Palette version 4.10.13 - 4.10.44.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio.md)                                                                | 4.10.9  |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.30.7  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.30.7  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.10.45 |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.10.45 |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3450. DO NOT DELETE. -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PAC-5247 -->

- Added K3s 1.34.13 to the non-FIPS variant of the `edge-k3s` pack for Edge clusters.
- Added RKE2 1.34.13, 1.35.10, 1.36.6, and 1.37.2 to the non-FIPS variant of the `edge-rke2` pack, and RKE2 1.36.6 to
  its FIPS variant, for Edge clusters.
- Added Kubernetes 1.36.6 and 1.37.2 to the FIPS and non-FIPS variants of the `edge-k8s` pack for Edge clusters.
- Added Kubernetes 1.36.6 and 1.37.2 to the FIPS and non-FIPS variants of the `kubernetes` pack, and Kubernetes 1.34.13
  to its FIPS variant.

<!-- https://spectrocloud.atlassian.net/browse/PAC-5326 -->

- Added the `calico/third-party-cni-plugins` image to the image list of the `tigera-operator` pack for Calico 3.33 and
  later.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1214 -->

- Updated the Artifact Studio member invite acceptance screen to show **Back to Artifact Studio** and shortened the
  invite card text.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1304 -->

- Artifact Studio sign-in records now store only a hash of the IP address, never the IP address in plain text.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1364 -->

- Removed the duplicate version switcher from the Artifact Studio v2 top navigation bar. The switcher in the top banner
  is now the only way to change versions.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1365 -->

- Made Artifact Studio v2 the default version. Version 1 is still available.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2441 -->

- Added the `spectrocloud_registry_pack` resource to the Spectro Cloud Terraform provider. Use it to create, update,
  delete, and import the pack registries listed under **Tenant Settings > Registries > Pack Registries**. It supports
  only pack registries that use basic authentication.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PAC-4831 -->

- Fixed an issue in Headlamp 0.45.0 where service account token authentication failed when accessing the Headlamp UI in
  Direct mode.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1368 -->

- Fixed an issue where pack version listings across Artifact Studio failed to distinguish between FIPS and non-FIPS
  builds of the same pack version.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1371 -->

- Fixed an issue where PaletteAI profile bundle downloads from Artifact Studio had a `.tar.tar` file extension instead
  of `.tar.gz`.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1373 -->

- Fixed an issue where the **Helm Chart** row for Palette Enterprise and VerteX on the Artifact Studio **Appliances**
  page listed a `.tgz` file, although the download is a `.zip` file.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1374 -->

- Fixed an issue where the **Machine Owner Key** row on the Artifact Studio **Appliances** page listed a `.mok` file,
  although the download is `mok.der`.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2206 -->

- Fixed an issue where changes to profile variable values in `spectrocloud_cluster_config_template` were accepted but
  not saved. The new values now persist and show up as drift.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2468 -->

- Fixed an issue where `terraform import` of a static EKS cluster left `cloud_config.az_subnets` empty when the control
  plane pool was not named `cp-pool`, as with clusters created in the Palette UI. Control plane subnets are now
  imported, so correcting them no longer forces Terraform to replace the cluster.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2495 -->

- Fixed an issue where a stalled API response kept the Spectro Cloud Terraform provider waiting until the resource
  timeout. Requests now time out after 300 seconds, and responses that stop sending data time out after 60 seconds. To
  change these limits, use the new `request_timeout` and `response_idle_timeout` provider settings or the
  `SPECTROCLOUD_REQUEST_TIMEOUT` and `SPECTROCLOUD_RESPONSE_IDLE_TIMEOUT` environment variables. A value of `-1` removes
  the limit. A stalled call now fails and is retried, except for write requests, which are not retried.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2497 -->

- Fixed an issue where `spectrocloud_cluster_profile` sent an empty pack UID for packs from ECR-type OCI registries,
  including the Palette Registry. The Spectro Cloud Terraform provider now looks up the pack UID itself.

<!-- END COMPONENT UPDATES BODY: DOC-3450. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3450. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="aws-alb" url="/integrations/packs/?pack=aws-alb" /> | `addon` | :white_check_mark: | :x: | 3.6.3 |
| <VersionedLink text="aws-efs" url="/integrations/packs/?pack=aws-efs" /> | `addon` | :white_check_mark: | :x: | 3.6.0 |
| <VersionedLink text="calico-network-policy" url="/integrations/packs/?pack=calico-network-policy" /> | `addon` | :white_check_mark: | :x: | 3.33.1 |
| <VersionedLink text="cni-calico" url="/integrations/packs/?pack=cni-calico" /> | `cni` | :white_check_mark: | :x: | 3.32.4 |
| <VersionedLink text="cni-calico" url="/integrations/packs/?pack=cni-calico" /> | `cni` | :white_check_mark: | :white_check_mark: | 3.33.1 |
| <VersionedLink text="cni-calico-azure" url="/integrations/packs/?pack=cni-calico-azure" /> | `cni` | :white_check_mark: | :x: | 3.32.4 |
| <VersionedLink text="cni-calico-azure" url="/integrations/packs/?pack=cni-calico-azure" /> | `cni` | :white_check_mark: | :white_check_mark: | 3.33.1 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.68.0 |
| <VersionedLink text="csi-aws-efs" url="/integrations/packs/?pack=csi-aws-efs" /> | `csi` | :white_check_mark: | :x: | 3.6.0 |
| <VersionedLink text="edge-k3s" url="/integrations/packs/?pack=edge-k3s" /> | `k8s` | :white_check_mark: | :x: | 1.34.13 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.36.6 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.37.2 |
| <VersionedLink text="edge-rke2" url="/integrations/packs/?pack=edge-rke2" /> | `k8s` | :white_check_mark: | :x: | 1.34.13 |
| <VersionedLink text="edge-rke2" url="/integrations/packs/?pack=edge-rke2" /> | `k8s` | :white_check_mark: | :x: | 1.35.10 |
| <VersionedLink text="edge-rke2" url="/integrations/packs/?pack=edge-rke2" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.36.6 |
| <VersionedLink text="edge-rke2" url="/integrations/packs/?pack=edge-rke2" /> | `k8s` | :white_check_mark: | :x: | 1.37.2 |
| <VersionedLink text="external-secrets-operator" url="/integrations/packs/?pack=external-secrets-operator" /> | `addon` | :white_check_mark: | :x: | 2.15.0 |
| <VersionedLink text="headlamp" url="/integrations/packs/?pack=headlamp" /> | `addon` | :x: | :white_check_mark: | 0.45.0 |
| <VersionedLink text="karpenter" url="/integrations/packs/?pack=karpenter" /> | `addon` | :white_check_mark: | :white_check_mark: | 1.15.2 |
| <VersionedLink text="kgateway" url="/integrations/packs/?pack=kgateway" /> | `addon` | :white_check_mark: | :x: | 2.5.2 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :x: | :white_check_mark: | 1.34.13 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.36.6 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.37.2 |
| <VersionedLink text="kyverno" url="/integrations/packs/?pack=kyverno" /> | `addon` | :white_check_mark: | :x: | 1.20.0 |
| <VersionedLink text="openobserve" url="/integrations/packs/?pack=openobserve" /> | `addon` | :white_check_mark: | :x: | 1.1.2 |
| <VersionedLink text="reloader" url="/integrations/packs/?pack=reloader" /> | `addon` | :white_check_mark: | :x: | 1.4.24 |
| <VersionedLink text="tigera-operator" url="/integrations/packs/?pack=tigera-operator" /> | `cni` | :white_check_mark: | :x: | 3.33.1 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 42.4.0 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3450. DO NOT DELETE. -->

## November 15, 2026 - Release 4.10.44 {#release-notes-4.10.b}

The following component updates are applicable to this release:

- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

### Security Notices

- Review the [Security Bulletins](../security-bulletins/reports/reports.mdx) page for the latest security advisories.

### Palette Enterprise {#palette-enterprise-4.10.b}

#### Breaking Changes {#breaking-changes-4.10.b}

<!-- https://spectrocloud.atlassian.net/browse/PEM-12191 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12377 -->

- To improve security, Palette now enforces new permission and credential checks on the registry APIs. Automation that
  calls the following endpoints must use a principal that holds the required permission. Otherwise, the request fails
  with an authorization error.

  | API                                                                     | Required permission                                                                                     |
  | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
  | `GET /v1/registries/oci/{uid}`                                          | `packRegistry.get` on the registry, and read permission on the cluster if the request sets `clusterUid` |
  | `GET /v1/registries/metadata`                                           | `packRegistry.list`                                                                                     |
  | `POST /v1/registries/pack/validate` with a saved password or token      | `packRegistry.update` on the registry that `registryUid` identifies                                     |
  | `POST /v1/registries/helm/validate` with a saved password or token      | `packRegistry.update` on the registry that `registryUid` identifies                                     |
  | `POST /v1/registries/oci/basic/validate` with a saved password or token | `packRegistry.update` on the registry that `registryUid` identifies                                     |

  Palette uses the saved password or token of a registry only with the saved endpoint of that registry. If you change
  the endpoint of a registry, re-enter its password or token. Otherwise, the validate and update requests fail with an
  HTTP 400 response and the `RegistryMaskedCredentialEndpointMismatch` error code.

  Palette also no longer validates a saved private Helm registry with its saved credentials, even for a principal with
  `packRegistry.update`. The `POST /v1/registries/helm/validate` request fails with an HTTP 400 response and the
  `HelmRegistryValidationForbidden` error code. Enter the credentials in the request instead.

  Registry API responses now return an empty string for a password, token, or secret key that was never set, instead of
  a masked value. A masked value indicates that the secret is set.

<!-- https://spectrocloud.atlassian.net/browse/DOC-3381 -->

- To improve security, Palette now validates the property names in the `filters` and `orderBy` query parameters of
  Palette API list endpoints. A request fails with an HTTP 400 response and the `FilterValidationFailure` error code if
  a property name meets any of the following conditions:

  - It is empty or longer than 256 characters.

  - It contains characters other than letters, numbers, underscores (`_`), hyphens (`-`), forward slashes (`/`), and
    periods (`.`).

  - It contains an empty segment, such as `metadata..name`, or a segment that begins with a hyphen.

  - It references a protected field, such as a field that stores a password, key, or token, or a field nested under a
    protected field.

  Filters and sort keys on other properties, such as `metadata.name`, are unaffected. Update any automation that filters
  or sorts on a property that meets these conditions.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12229 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12208 -->

- To improve security, system API responses now return stored secrets, such as passwords, access keys, and client
  secrets, as `********`. A secret that was never set still returns an empty string. Automation that reads a secret from
  the system APIs must take it from its source instead, such as the identity provider, cloud storage account, or
  registry. To keep a stored secret when you update a system configuration, send `********` in that field of the `PUT`
  request.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12229 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12207 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3525 -->

- To improve security, the following system API endpoints on self-hosted Palette and Palette VerteX now require a root
  administrator or an operations administrator. Requests from an account administrator fail with the
  `RestrictedToOperationAdmin` error code. For `PUT` and `DELETE` requests to
  `/v1/system/config/registries/{registryName}` and `PUT` requests to `/v1/system/config/registries/oci/image`,
  `RestrictedToOperationAdmin` replaces the `RestrictedToSysAdmin` error code. If you manage these settings only in the
  system console, no action is required. Update any automation that calls these endpoints as an account administrator to
  use an operations administrator instead. Refer to Account Management for
  [self-hosted Palette](../enterprise-version/system-management/account-management/account-management.md#operations-administrator)
  or [Palette VerteX](../vertex/system-management/account-management/account-management.md#operations-administrator).

  | Area                        | Endpoints                                                                                                                                                                                                                                                                                            | Methods              |
  | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
  | System settings             | `/v1/system/config/auth`, `/v1/system/config/domain/certificates`, `/v1/system/config/kubectl`, `/v1/system/config/logger`, `/v1/system/config/proxy`, `/v1/system/config/reverseproxy`, `/v1/system/config/scar`, `/v1/system/config/smtp`, `/v1/system/config/sso`, `/v1/system/config/timeseries` | `GET`, `PUT`         |
  | Preferences                 | `/v1/system/config/preferences/billing`, `/v1/system/config/preferences/cluster`                                                                                                                                                                                                                     | `GET`, `PUT`         |
  | Cloud accounts              | `/v1/system/config/aws/account`, `/v1/system/config/aws/marketplace/account`, `/v1/system/config/aws/sts/account`, `/v1/system/config/azure/account`, `/v1/system/config/gcp/account`                                                                                                                | `GET`, `PUT`         |
  | Cloud accounts              | `/v1/system/config/awsgov/sts/account`                                                                                                                                                                                                                                                               | `GET`, `POST`, `PUT` |
  | Images                      | `/v1/system/config/apache-cloudstack/image`, `/v1/system/config/aws/image`, `/v1/system/config/edgeNative/image`, `/v1/system/config/gcp/image`, `/v1/system/config/maas/image`, `/v1/system/config/vsphere/image`                                                                                   | `GET`, `PUT`         |
  | Storage and backup          | `/v1/system/config/azure/storage`, `/v1/system/config/storage/s3`, `/v1/system/config/database/backup/ftp`, `/v1/system/config/database/backup/s3`                                                                                                                                                   | `GET`, `PUT`         |
  | Registries                  | `/v1/system/config/registries/oci/image`                                                                                                                                                                                                                                                             | `GET`, `PUT`         |
  | Registries                  | `/v1/system/config/registries/{registryName}`                                                                                                                                                                                                                                                        | `PUT`, `DELETE`      |
  | Key-value store             | `/v1/system/config/keyValueStore`                                                                                                                                                                                                                                                                    | `PUT`                |
  | Key-value store             | `/v1/system/config/keyValueStore/{key}`                                                                                                                                                                                                                                                              | `GET`, `DELETE`      |
  | Database backup and restore | `/v1/system/database/backup`, `/v1/system/database/restore/{backupUid}`                                                                                                                                                                                                                              | `PATCH`              |
  | Database backup and restore | `/v1/system/database/backups/{backupUid}`                                                                                                                                                                                                                                                            | `DELETE`             |
  | Alerts                      | `/v1/system/alerts/{component}`                                                                                                                                                                                                                                                                      | `PUT`, `DELETE`      |
  | Encryption                  | `/v1/system/encrypt`                                                                                                                                                                                                                                                                                 | `POST`               |
  | Security                    | `/v1/system/password/policy/default`, `/v1/system/security/mode`                                                                                                                                                                                                                                     | `PUT`                |
  | Rate limits                 | `/v1/system/ratelimit`                                                                                                                                                                                                                                                                               | `PATCH`              |
  | Users                       | `/v1/system/users/email/verify/resend`                                                                                                                                                                                                                                                               | `PATCH`              |
  | Plans and billing           | `/v1/system/config/paymentsecrets`                                                                                                                                                                                                                                                                   | `PUT`                |
  | Plans and billing           | `/v1/system/plan`                                                                                                                                                                                                                                                                                    | `GET`                |
  | Plans and billing           | `/v1/system/plan/credits/{creditUid}`                                                                                                                                                                                                                                                                | `PUT`, `DELETE`      |
  | Plans and billing           | `/v1/system/plan/freeCredit`, `/v1/system/plan/slaCredit`                                                                                                                                                                                                                                            | `POST`               |
  | Plans and billing           | `/v1/system/plan/planLimit`                                                                                                                                                                                                                                                                          | `PUT`                |
  | Plans and billing           | `/v1/system/plan/startDate`                                                                                                                                                                                                                                                                          | `PATCH`              |

<!-- https://spectrocloud.atlassian.net/browse/PEM-12231 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12378 -->

- To improve security, Palette now restricts the following user and tenant API requests. Update any automation that
  sends them.

  - `GET /v1/users` and `GET /v1/tenants` no longer accept `status.login.mode` or `status.isActive` in the `filters` or
    `orderBy` query parameters. Requests that use these fields fail with an HTTP 400 response and the
    `FilterValidationFailure` error code.

  - `PATCH /v1/users/{uid}` accepts only the `add`, `replace`, `remove`, and `test` operations on the `/spec/firstName`,
    `/spec/lastName`, `/spec/emailId`, and `/spec/roles` paths. Requests to patch other paths fail with an HTTP 400
    response and the `UserPatchPathNotAllowed` error code. The `move` and `copy` operations fail with an HTTP 400
    response and the `UserPatchOpNotAllowed` error code.

  - On self-hosted Palette and Palette VerteX, `GET /v1/users/{uid}/activationlink` now requires the `user.create`
    permission to read another user's activation link. Requests from users without this permission fail with an HTTP 403
    response. Reading your own activation link is unchanged. To read other users' activation links, use an account that
    has the `user.create` permission.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12420 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3417 -->

- Palette now rejects `PUT /v1/clusterTemplates/{uid}/profiles` requests whose scope does not match the scope of the
  cluster template. For example, a request with a `ProjectUid` header targeting a tenant-scoped cluster template returns
  an HTTP 403 response and the `ResOperationForbidden` error code. Omit the `ProjectUid` header for a tenant-scoped
  template, and set it to the UID of the project that owns a project-scoped template. Refer to
  [Modify Cluster Templates](../cluster-templates/modify-cluster-templates.md#prerequisites).

<!-- https://spectrocloud.atlassian.net/browse/PEM-6294 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12368 -->

- Palette now rejects Kubernetes upgrades that skip a minor version or change the major version. Upgrade one minor
  version at a time, as the
  [Kubernetes version skew policy](https://kubernetes.io/releases/version-skew-policy/#supported-component-upgrade-order)
  requires, for example from 1.33 to 1.34 and then to 1.35. The check applies to the following changes:

  - Cluster updates, including pending and scheduled cluster template updates.

  - Updates to a cluster profile that clusters use. The profile cannot move more than one minor version ahead of the
    oldest Kubernetes version running on those clusters.

  - Cluster profile changes in a cluster template, and attaching a cluster to a cluster template.

  Rejected requests from the Palette UI, API, Terraform, and Crossplane fail with an HTTP 400 response and the
  `K8sUpgradeNotSupported` error code, and the cluster stays on its current version. Patch upgrades and imported
  clusters are not affected. Refer to [Update a Cluster](../clusters/cluster-management/cluster-updates.md#limitations)
  for more information.

#### Upgrade Notes {#upgrade-notes-4.10.b}

<!-- https://spectrocloud.atlassian.net/browse/PCP-7968 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3418 -->

- **User action required:** The AKS-managed CSI drivers on AKS clusters deployed with a service principal cloud account
  now use the
  [AKS control plane identity](https://learn.microsoft.com/en-us/azure/aks/managed-identity-overview#summary-of-managed-identities-used-by-aks)
  instead of the cloud account's service principal. This applies to the Azure Files, Azure Disk, and Azure Blob CSI
  drivers. If these clusters use storage outside the AKS node resource group, grant the AKS control plane identity
  access to that storage. This includes StorageClasses with a custom `resourceGroup` parameter, static persistent
  volumes in other resource groups, and disk encryption sets. Otherwise, provisioning or attaching these volumes fails
  with HTTP 403 errors. On self-hosted Palette and Palette VerteX, grant this access before you upgrade.

  After the upgrade, Palette restarts the enabled CSI drivers on each of these clusters, which takes a few minutes per
  cluster. Pods that start or move during the restart wait until the drivers are back, and running pods keep their
  volumes. If Palette cannot restart the drivers, it raises a warning event on the cluster. Refer to
  [AKS CSI Drivers Fail to Restart After Palette Upgrade](../troubleshooting/cluster-deployment.md#scenario---aks-csi-drivers-fail-to-restart-after-palette-upgrade)
  for more information.

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PEM-11804 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12372 -->

- Users who sign in to a Palette tenant with a password can now add a passkey as a second authentication factor from
  their **My Profile** > **Security** tab. After a user adds a passkey, Palette asks for it each time the user signs in
  with a password, in any tenant the user belongs to. Tenant administrators can also require every user who signs in to
  the tenant with a password to add a passkey within a configurable grace period (14 days by default). Palette does not
  ask for a passkey for SSO sign-ins or for API requests authenticated with API keys. For more information, refer to
  [Manage Passkeys](../user-management/authentication/passkeys.md) and
  [Passkey Enforcement](../tenant-settings/passkeys.md).

<!-- https://spectrocloud.atlassian.net/browse/PPD-510 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3370 -->

- You can now deploy the Headlamp dashboard to Palette Virtual Clusters that use the Kubernetes distribution, in
  **Proxied** or **Direct** access mode. Headlamp authenticates through the OIDC configuration of the virtual cluster or
  its host cluster, or through Palette OIDC if neither has one. For more information, refer to
  [Headlamp](../clusters/cluster-management/headlamp.md#virtual-clusters).

<!-- https://spectrocloud.atlassian.net/browse/PEM-11828 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12374 -->

- Palette now provides system macros that resolve to the OIDC configuration of a cluster, including the issuer URL,
  client ID, client secret, username and groups claims, and extra scopes. Reference them in pack values, for example
  `{{.spectro.system.oidc.issuerurl}}`, to place OIDC settings in the keys and format that your Kubernetes distribution
  requires. For more information, refer to [OIDC Macros](../registries-and-packs/pack-constraints.md#oidc-macros).

<!-- https://spectrocloud.atlassian.net/browse/PCP-3804 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-3806 -->

- You can now authenticate Azure cloud accounts with a user-assigned managed identity instead of a service principal and
  client secret. Managed identity cloud accounts store no secret and work through a self-hosted Private Cloud Gateway
  (PCG) deployed in Azure. You can also assign managed identities to Azure IaaS and AKS clusters, so that the clusters
  access Azure without static credentials. The
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) also
  supports managed identity cloud accounts. For more information, refer to
  [Use Azure Managed Identities](../clusters/public-cloud/azure/azure-managed-identities.md).

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-5953 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12367 -->

- When you add a GCP backup location, you can now upload the JSON key file of the service account instead of pasting its
  contents. This matches how you add a GCP cloud account. For more information, refer to
  [Add a Backup Location using Static Credentials](../clusters/cluster-management/backup-restore/add-backup-location-static.md#add-a-gcp-bucket).

<!-- https://spectrocloud.atlassian.net/browse/PEM-7459 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12369 -->

- Palette now records an audit log entry each time someone downloads a kubeconfig file for a cluster or virtual cluster
  from the Palette UI or the API, including failed and denied attempts. Each entry identifies the user, the cluster, and
  the kubeconfig file. For more information, refer to
  [Kubeconfig Downloads](../audit-logs/audit-logs.md#kubeconfig-downloads).

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-11844 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12375 -->

- Fixed an issue that caused [cluster cost](../clusters/cluster-management/cloud-cost.md), resource usage, and workload
  summary data to stop updating for clusters whose data grew past the 16 MB MongoDB document size limit.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7094 -->

- Fixed an issue that caused Palette to add an empty `auth` value, `Og==`, to the containerd configuration of
  self-hosted Palette and Palette VerteX nodes when the
  [custom image registry](../enterprise-version/system-management/registry-override.md) was configured with an empty
  username and password. Palette now leaves out the authentication configuration when both values are empty.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7534 -->

- Fixed an issue that stopped cluster creation before any worker nodes were provisioned. This occurred when CNI pack
  pods that cannot run on control plane nodes, such as Cilium Hubble Relay and Hubble UI, were still pending 30 minutes
  after the CNI pack was installed. Pending CNI pack pods no longer block worker node creation.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7588 -->

- Fixed an issue that left the deprecated `capa-eks-control-plane-controller-manager` Deployment in the cluster
  namespace of [EKS clusters](../clusters/public-cloud/aws/eks.md) without add-on packs. The Deployment's pod restarted
  repeatedly. Palette now removes the Deployment and its related namespace-scoped resources.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7732 -->

- Fixed an issue that caused a pack to stay in progress indefinitely when its Deployment rollout failed with
  `ProgressDeadlineExceeded`, for example, after a cluster profile update with incorrect pack values. Palette now
  reports the pack as failed and shows the error message from the Deployment.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7801 -->

- Fixed an issue that caused Palette and Cluster API controller pods to keep running on workload node pools after you
  [dedicated a node pool for system pods](../clusters/cluster-management/node-pool.md#dedicated-system-pod-pool) on an
  existing EKS cluster. Palette now labels the nodes in the dedicated node pool and schedules these controllers on them.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7888 -->

- Fixed an issue that caused the Palette agent on a workload cluster to delete and recreate the namespaces that Palette
  created through
  [cluster Role-Based Access Control (RBAC) settings](../clusters/cluster-management/namespace-management.md) or a
  workspace. This occurred when the Palette management plane briefly lost access to its database, and the recreated
  namespaces were empty.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7968 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3418 -->

- Fixed an issue that caused the AKS-managed CSI drivers on AKS clusters deployed with a service principal cloud account
  to use the cloud account's service principal instead of the AKS control plane identity. Dynamic volume provisioning
  failed with HTTP 403 errors when only the AKS control plane identity had storage permissions. Palette no longer
  creates the `azure-cloud-provider` secret in the `kube-system` namespace of AKS clusters. After the upgrade, Palette
  removes the secret that it created and restarts the drivers, and persistent volume claims stuck in `Pending` then bind
  automatically. Refer to the [Upgrade Notes](#upgrade-notes-4.10.b) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12109 -->

- Fixed an issue that caused repeated `Operation 'cloudconfig.get' is forbidden` errors after you switched projects
  while a cluster's details page was still loading. The errors appeared even though your role had the required
  permissions.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12447 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12452 -->

- Fixed issues that caused clusters attached to a
  [cluster template](../cluster-templates/modify-cluster-templates.md#update-cluster-profile-version) to revert to the
  default values of their profile variables after the template's cluster profile version changed. The issues occurred
  when you selected **Review & Save** on a tenant-scoped cluster template from a project, or when a Palette API or
  Terraform request did not list every profile variable.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12454 -->

- Fixed an issue that caused the Palette UI to reject valid [node pool](../clusters/cluster-management/node-pool.md)
  **Additional Labels** whose value is a single character, such as `workload:a`, and to highlight the wrong label.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12512 -->

- Fixed an issue that caused cluster profile creation through the Palette API or Terraform to fail with
  `ErrPackUidInvalid: Pack uid '<uid>' not found`, even though the requested pack version existed. This occurred when
  the request specified a pack by registry, name, and version without a pack UID.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12520 -->

- Fixed an issue that caused clusters to remain marked as cluster group hosts after their
  [cluster group](../clusters/cluster-groups/cluster-groups.md) was deleted. Palette now clears this state when a
  cluster group is deleted. Upgrading Palette also clears it from clusters that are already affected.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12582 -->

- Fixed an issue that caused clusters created from the Palette UI to have the **Update worker pools in parallel** option
  (`updateWorkerPoolsInParallel`) turned on, while clusters created through the Palette API or Terraform had it turned
  off. Clusters created from the Palette UI now have this option turned off by default.

#### Deprecations and Removals

<!-- https://spectrocloud.atlassian.net/browse/PEM-10575 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12371 -->

- Palette removes the deprecated `GET /v1/clusterprofiles` endpoint. Use `POST /v1/dashboard/clusterprofiles` to list
  cluster profiles instead. Other `/v1/clusterprofiles` endpoints, such as those that create, update, and publish
  cluster profiles, continue to work. Update any automation, script, or integration that calls `GET /v1/clusterprofiles`
  before you upgrade, because those calls fail after the upgrade.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12360 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12379 -->

- The `POST /v1/users/kubectl/session`, `GET /v1/users/kubectl/session/{sessionUid}`, and
  `DELETE /v1/users/kubectl/session/{sessionUid}` Palette [API endpoints](/api/introduction) are now deprecated. These
  endpoints supported web-based `kubectl`, which is no longer available in Palette, so they have no replacement. Remove
  any calls to these endpoints from your automation, scripts, and integrations. Refer to the
  [Deprecations](./announcements.md#deprecations) table for the removal timeline.

### Edge

<!-- release-notes-edge-callout-4.10.b-start -->

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.44 Palette release is 4.10.14.

:::

<!-- release-notes-edge-callout-4.10.b-end -->

#### Breaking Changes {#breaking-changes-edge-4.10.b}

<!-- https://spectrocloud.atlassian.net/browse/PE-9338 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9866 -->

- Local UI now rejects cluster updates that move Kubernetes more than one minor version ahead of the version last
  applied to the cluster or that downgrade Kubernetes after a successful upgrade. Local UI displays an error, and the
  cluster stays on its current configuration. To upgrade by more than one minor version, upload a cluster profile
  version for each minor version in turn. Requests to the Edge Management API fail with an HTTP 400 response and the
  `K8sMultiMinorUpgradeNotSupported` or `K8sDowngradeAfterUpgradeNotSupported` error code. Refer to
  [Update Local Cluster](../clusters/edge/local-ui/cluster-management/update-cluster.md#kubernetes-version-limits) for
  more information.

#### Upgrade Notes {#upgrade-notes-edge-4.10.b}

<!-- https://spectrocloud.atlassian.net/browse/PCP-5627 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-7841 -->

- After you upgrade the Palette agent on an existing Edge cluster, Palette manages its default Cert Manager installation
  with Helm so that you can replace it with the [Cert Manager](../clusters/cluster-management/cert-manager-addon.md)
  pack. The Cert Manager pods might restart once during the change. Certificates that Cert Manager has already issued
  remain valid.

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PCP-5627 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-7841 -->

- You can now add the Cert Manager pack to the cluster profiles of Edge clusters to customize Cert Manager, either when
  you deploy the cluster or later. The pack takes over the default Cert Manager installation from Palette, and Palette
  restores its default configuration if you remove the pack. Refer to
  [Cert Manager Add-On](../clusters/cluster-management/cert-manager-addon.md) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-4800 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9862 -->

- Edge clusters can now authenticate to a private Amazon Elastic Container Registry (ECR) repository without storing
  static AWS credentials on the Edge hosts. Palette issues short-lived ECR tokens that the Edge hosts use to pull
  provider images during cluster creation and upgrades. This feature is available only for centrally managed clusters in
  appliance mode. Refer to
  [Deploy Cluster with an Amazon ECR Provider Registry](../clusters/edge/site-deployment/deploy-custom-registries/deploy-ecr-provider-registry.md)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-9586 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9867 -->

- Centrally managed Edge Native clusters now support an update lock that holds cluster profile updates on the Edge hosts
  until an operator releases them in Local UI or through the Edge Management API. Each release lets one update through,
  and then the lock engages again. Turn on **Lock Profile Updates** when you create the cluster or later in the cluster
  settings. Refer to [Lock Profile Updates](../clusters/edge/cluster-management/lock-profile-updates.md) for more
  information.

<!-- https://spectrocloud.atlassian.net/browse/PE-9218 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9865 -->

- Local UI now lists the Local UI server certificate, the per-node mutual TLS (mTLS) certificates, and the registry
  certificates alongside the Kubernetes certificates of a cluster. For each certificate, Local UI shows the expiration
  date and whether Palette Edge renews it automatically. Local UI also warns you when certificates are close to their
  expiration date or have expired. Refer to
  [View Cluster Certificates](../clusters/edge/cluster-management/certificate-renewal.md#view-cluster-certificates) for
  more information.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PE-10061 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3429 -->

- You can now change how long each OS upgrade attempt can run on an Edge host with the `system.upgradeTimeoutMinutes`
  parameter in the OS layer of the cluster profile. The default limit is now 45 minutes, up from 15 minutes. Increase
  the limit for Edge hosts with slow network connections. Refer to
  [Configure the OS Upgrade Timeout](../clusters/edge/cluster-management/os-upgrade-timeout.md) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-8868 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9864 -->

- Local UI now displays an **OS upgrade failed** banner when an Edge host in appliance mode rolls back to its previous
  provider image after an OS upgrade fails. The banner appears on the **Edge Host** page and on the **Overview** tab of
  the **Cluster** page for both centrally managed and locally managed clusters. It stays until a later OS upgrade
  succeeds on the Edge host. Refer to
  [OS Upgrade Fails and Edge Host Rolls Back to Previous Image](../troubleshooting/edge/edge.md#scenario---os-upgrade-fails-and-edge-host-rolls-back-to-previous-image)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11827 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12373 -->

- When you sort the Edge host grid view by a column, Palette now orders all Edge hosts, so the order continues across
  pages instead of restarting on each page. This applies to the **Edge Hosts** tab and to the grid view that appears
  when you create an Edge cluster or add Edge hosts to an existing cluster. Refer to
  [Edge Host Grid View](../clusters/edge/site-deployment/edge-host-view.md) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-6925 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9863 -->

- Palette and Local UI now display a warning when you create an Edge cluster without an overlay network, because IP
  address changes in a Dynamic Host Configuration Protocol (DHCP) network can cause cluster instability. Refer to
  [Enable Overlay Network](../clusters/edge/networking/vxlan-overlay.md#when-should-you-consider-enabling-overlay-network)
  for guidance on when to enable an overlay network.

<!-- https://spectrocloud.atlassian.net/browse/PE-9630 -->

- The mTLS certificates that Edge hosts use to secure communication with each other are now valid for 10 years instead
  of 5 years. Refer to
  [Renew Certificates for Local Clusters](../clusters/edge/cluster-management/certificate-renewal.md) for more
  information.

<!-- https://spectrocloud.atlassian.net/browse/PE-9403 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-10270 -->

- During Edge cluster upgrades, the Palette agent now waits for each upgraded node to report a `Ready` status before it
  upgrades the next node. Upgrades take at least 2 minutes longer for each node in the cluster. Refer to
  [Edge Cluster Upgrade Behavior](../clusters/edge/cluster-management/upgrade-behavior.md#node-upgrades) for more
  information.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-9881 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9938 -->

- Fixed an issue that caused provider image downloads on Edge hosts with limited network bandwidth to fail repeatedly.
  The Palette agent now stops a download attempt only when it receives no data for 5 minutes, and the next attempt
  resumes the download. During a cluster update that changes the provider image, each download attempt still ends after
  15 minutes. To resume a download, the Edge host needs free disk space of about three times the compressed size of the
  provider image. Palette also displays Edge host events during cluster provisioning when a provider image download
  starts, resumes, retries, or completes. For more information, refer to
  [Troubleshooting - Edge](../troubleshooting/edge/edge.md#scenario---provider-image-download-times-out-on-slow-network-connections).

<!-- https://spectrocloud.atlassian.net/browse/PE-9251 -->

- Fixed an issue that caused the Palette agent to reset an Edge host removed from a node pool without draining it first,
  so Kubernetes did not enforce PodDisruptionBudgets. The Palette agent now drains each removed host before it resets
  the host. If a PodDisruptionBudget blocks the drain, the host stays cordoned in the cluster until the drain can
  complete, for example, after you move the blocking workload to another node.

<!-- https://spectrocloud.atlassian.net/browse/PE-9587 -->

- Fixed an issue that caused the
  [Palette Edge Interactive Installer](../clusters/edge/edgeforge-workflow/palette-canvos/arg.md) to offer to continue
  after the installation media, such as a virtual CD or USB drive, was disconnected. The disk wipe failed with
  `fork/exec /usr/sbin/wipefs: input/output error`, and the installation later failed with a `mount failed` error. The
  installer now stops the installation and prompts you to reconnect the installation media and reboot the host.

<!-- https://spectrocloud.atlassian.net/browse/PE-9779 -->

- Fixed an issue that prevented a control plane node from joining an Edge cluster that uses Palette eXtended
  Kubernetes - Edge (PXK-E) after a join attempt failed. The node kept the cluster's virtual IP (VIP) address from the
  failed attempt, so each retry failed with `connect: connection refused` errors for the VIP. This was most likely to
  occur when two control plane nodes joined the cluster at the same time. A control plane node no longer keeps the VIP
  after a failed join attempt.

<!-- https://spectrocloud.atlassian.net/browse/PE-9782 -->

- Fixed an issue that caused Local UI to display only the message `Client sent an HTTP request to an HTTPS server.` when
  you opened it with an `http://` address. Local UI now redirects HTTP requests on its port to HTTPS. Refer to
  [Access Local UI](../clusters/edge/local-ui/host-management/access-console.md#log-in-to-local-ui) for more
  information.

<!-- https://spectrocloud.atlassian.net/browse/PE-9927 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9928 -->

- Fixed issues that allowed a [Local UI](../clusters/edge/local-ui/local-ui.md) session to continue after it expired
  because of inactivity. Local UI sessions now end after the idle time set in
  `stylus.localUI.session.inactivityTimeoutInMinutes` plus a 2-minute grace period. The
  `stylus.localUI.session.refreshTimeoutInMinutes` parameter now sets the maximum session length from login. Each token
  renewal now returns a new refresh token, and each refresh token expires after the same idle time and grace period.
  Edge Management API clients must use the refresh token from the latest renewal response. Refer to
  [Edge Installer Configuration Reference](../clusters/edge/edge-configuration/installer-reference.md#palette-agent-parameters)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-9954 -->

- Fixed an issue that caused containerized workloads that use `sudo` or PAM to fail on Edge hosts built from Ubuntu
  24.04 [CanvOS](../clusters/edge/edgeforge-workflow/palette-canvos/palette-canvos.md) images with a hardened
  `/etc/shadow` file, for example, one with file mode `0000`. The workloads failed with
  `sudo: PAM account management error: Authentication service cannot retrieve authentication info`. Edge artifacts built
  with CanvOS version 4.10.14 or later include the fix.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12545 -->

- Fixed an issue that caused [audit log](../audit-logs/audit-logs.md) entries for cloud configuration updates on Edge
  clusters, such as NTP, VIP, or SSH key changes, to show the cluster UID instead of the cluster name in the **Resource
  Name** field.

### VerteX

#### Features

- Includes all Palette features, improvements, breaking changes, and deprecations in this release. Refer to the
  [Palette section](#palette-enterprise-4.10.b) for more details.

### Automation

<!-- release-notes-automation-callout-4.10.b-start -->

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.10.44 Palette release is
4.10.16. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

<!-- release-notes-automation-callout-4.10.b-end -->

#### Features

<!-- release-notes-automation-features-4.10.b-start -->

- Terraform version 0.30.6 of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) is
  now available. For more details, refer to the Terraform provider
  [release page](https://github.com/spectrocloud/terraform-provider-spectrocloud/releases).
- Crossplane version 0.30.6 of the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) is
  now available.

<!-- release-notes-automation-features-4.10.b-end -->

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2493 -->

- Fixed an issue in the [Spectro Cloud Terraform provider](../automation/terraform/terraform.md) that left an empty
  `cluster_profile` entry in the Terraform state of cluster resources, such as `spectrocloud_cluster_eks`, after an
  apply that changed a `cluster_profile` block with both `pack` overrides and `variables`. As a result, later
  `terraform plan` runs reported a cluster profile change when nothing had changed.

### November 15, 2026 - Component Updates {#component-updates-2026-46}

<!-- COMPONENT UPDATES TICKET: DOC-3428 -->
<!-- RELEASE DATE: November 15, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: 4.10.44 -->
<!-- RELEASE ARTIFACT STUDIO:  -->
<!-- RELEASE TERRAFORM VERSION: 0.30.6 -->

The following components have been updated for Palette version 4.10.44.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.30.6  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.30.6  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.10.44 |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.10.44 |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3428. DO NOT DELETE. -->

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PAC-5072 -->

- Added Kubernetes 1.34.13 and 1.35.10 to the FIPS and non-FIPS variants of the `edge-k8s` pack for Edge clusters.
- Added Kubernetes 1.36 to the non-FIPS variant of the `kubernetes-gke` pack for GKE clusters.

<!-- END COMPONENT UPDATES BODY: DOC-3428. DO NOT DELETE. -->

#### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3428. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.17.2 |
| <VersionedLink text="aws-cluster-autoscaler" url="/integrations/packs/?pack=aws-cluster-autoscaler" /> | `addon` | :white_check_mark: | :x: | 1.37.0 |
| <VersionedLink text="cert-manager" url="/integrations/packs/?pack=cert-manager" /> | `addon` | :white_check_mark: | :white_check_mark: | 1.21.3 |
| <VersionedLink text="cni-cilium-oss" url="/integrations/packs/?pack=cni-cilium-oss" /> | `cni` | :white_check_mark: | :x: | 1.20.4 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.34.13 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.35.10 |
| <VersionedLink text="falco" url="/integrations/packs/?pack=falco" /> | `addon` | :white_check_mark: | :x: | 9.2.2 |
| <VersionedLink text="flux-cd" url="/integrations/packs/?pack=flux-cd" /> | `addon` | :x: | :white_check_mark: | 2.20.0 |
| <VersionedLink text="headlamp" url="/integrations/packs/?pack=headlamp" /> | `addon` | :white_check_mark: | :x: | 0.45.0-rev1 |
| <VersionedLink text="karpenter" url="/integrations/packs/?pack=karpenter" /> | `addon` | :white_check_mark: | :white_check_mark: | 1.15.1 |
| <VersionedLink text="kubernetes-gke" url="/integrations/packs/?pack=kubernetes-gke" /> | `k8s` | :white_check_mark: | :x: | 1.36 |
| <VersionedLink text="lb-metallb-helm" url="/integrations/packs/?pack=lb-metallb-helm" /> | `addon` | :white_check_mark: | :x: | 0.16.2 |
| <VersionedLink text="opentelemetry" url="/integrations/packs/?pack=opentelemetry" /> | `addon` | :white_check_mark: | :x: | 0.162.0 |
| `piraeus-netiface-builder` | `addon` | :x: | :white_check_mark: | 0.1.2 |
| `piraeus-netiface-builder` | `addon` | :x: | :white_check_mark: | 0.1.3 |
| <VersionedLink text="piraeus-operator" url="/integrations/packs/?pack=piraeus-operator" /> | `csi` | :white_check_mark: | :white_check_mark: | 2.12.1 |
| <VersionedLink text="piraeus-operator-addon" url="/integrations/packs/?pack=piraeus-operator-addon" /> | `addon` | :white_check_mark: | :white_check_mark: | 2.12.1 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 29.47.1 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 93.2.0 |
| <VersionedLink text="reloader" url="/integrations/packs/?pack=reloader" /> | `addon` | :white_check_mark: | :x: | 1.4.23 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 42.3.0 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3428. DO NOT DELETE. -->

## November 15, 2026 - Release 4.10.34-rev.1

The following component updates are applicable to this release:

- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3446 -->
<!-- PATCH RELEASE VERSION: 4.10.34-rev.1 -->
<!-- PATCH RELEASE CANDIDATES: PE-10161 -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-10161 -->

- Fixed an issue that caused Edge hosts to lose their connection to Palette after registration and appear as
  **Unhealthy**. The issue affected hosts that use [Trusted Boot](../clusters/edge/trusted-boot/trusted-boot.md) and
  were installed from an Edge installer ISO with a Palette agent version earlier than 4.10. Upgrading Palette does not
  recover Edge hosts that are already affected. For the recovery steps, refer to
  [Troubleshooting - Edge](../troubleshooting/edge/edge.md#scenario---palette-agent-restarts-repeatedly-after-registration-on-trusted-boot-edge-hosts).

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.34-rev.1 Palette release is
4.10.11-rev.1.

:::

## November 6, 2026 - Component Updates {#component-updates-2026-45}

<!-- COMPONENT UPDATES TICKET: DOC-3404 -->
<!-- RELEASE DATE: November 6, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: 4.10.33 -->
<!-- RELEASE ARTIFACT STUDIO: 4.10.8 -->
<!-- RELEASE TERRAFORM VERSION: 0.30.5 -->

The following components have been updated for Palette version 4.10.13 - 4.10.34.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio.md)                                                                | 4.10.8  |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.30.5  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.30.5  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.10.33 |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.10.33 |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3404. DO NOT DELETE. -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PAC-5068 -->

- Added K3s 1.34.12, 1.35.9, 1.36.5, and 1.37.1 to the non-FIPS variant of the `edge-k3s` pack for Edge clusters.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2500 -->

- Fixed an issue in the Spectro Cloud Terraform and Crossplane providers that caused Day-2 `cloud_config` updates to the
  `spectrocloud_cluster_edge_native` resource to fail when `ssh_keys` was not set.

<!-- END COMPONENT UPDATES BODY: DOC-3404. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3404. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.11.7 |
| <VersionedLink text="aws-efs" url="/integrations/packs/?pack=aws-efs" /> | `addon` | :white_check_mark: | :x: | 3.5.4 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.67.2 |
| <VersionedLink text="csi-aws-efs" url="/integrations/packs/?pack=csi-aws-efs" /> | `csi` | :white_check_mark: | :x: | 3.5.4 |
| <VersionedLink text="csi-gcp-driver" url="/integrations/packs/?pack=csi-gcp-driver" /> | `csi` | :white_check_mark: | :x: | 1.28.1 |
| <VersionedLink text="edge-k3s" url="/integrations/packs/?pack=edge-k3s" /> | `k8s` | :white_check_mark: | :x: | 1.34.12 |
| <VersionedLink text="edge-k3s" url="/integrations/packs/?pack=edge-k3s" /> | `k8s` | :white_check_mark: | :x: | 1.35.9 |
| <VersionedLink text="edge-k3s" url="/integrations/packs/?pack=edge-k3s" /> | `k8s` | :white_check_mark: | :x: | 1.36.5 |
| <VersionedLink text="edge-k3s" url="/integrations/packs/?pack=edge-k3s" /> | `k8s` | :white_check_mark: | :x: | 1.37.1 |
| <VersionedLink text="flux-cd" url="/integrations/packs/?pack=flux-cd" /> | `addon` | :x: | :white_check_mark: | 2.19.1 |
| <VersionedLink text="flux-cd" url="/integrations/packs/?pack=flux-cd" /> | `addon` | :white_check_mark: | :x: | 2.19.1-rev1 |
| <VersionedLink text="flux-cd" url="/integrations/packs/?pack=flux-cd" /> | `addon` | :white_check_mark: | :x: | 2.20.0 |
| <VersionedLink text="kgateway" url="/integrations/packs/?pack=kgateway" /> | `addon` | :white_check_mark: | :white_check_mark: | 2.5.0 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 29.40.3 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 92.17.1 |
| <VersionedLink text="tetragon" url="/integrations/packs/?pack=tetragon" /> | `addon` | :white_check_mark: | :x: | 1.8.0 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 42.2.0 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3404. DO NOT DELETE. -->

## October 30, 2026 - Component Updates {#component-updates-2026-44}

<!-- COMPONENT UPDATES TICKET: DOC-3365 -->
<!-- RELEASE DATE: October 30, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: 4.10.33 -->
<!-- RELEASE ARTIFACT STUDIO: 4.10.6 -->
<!-- RELEASE TERRAFORM VERSION:  -->

The following components have been updated for Palette version 4.10.13 - 4.10.34.

| Component                                                                                             | Version |
| ----------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio.md)                                                    | 4.10.6  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) | 4.10.33 |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)        | 4.10.33 |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3365. DO NOT DELETE. -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/DOC-3257 -->

- <TpBadge /> Artifact Studio v2 is available as a Tech Preview. It adds self-service accounts, organization
  entitlements, and the Artifact Studio API. Your organization's entitlements determine which appliances, packs, and
  profiles you can download, and the API's `/v2/` endpoints support pagination. Artifact Studio v1 is the default. Refer
  to [Artifact Studio v2](../downloads/artifact-studio-v2.md) and the [Artifact Studio
  API](/api/introduction#artifact-studio-api) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PAC-4969 -->

- Added Kubernetes 1.37 to the FIPS and non-FIPS variants of the `kubernetes-eks` and `kubernetes-aks` packs for Amazon
  EKS and Azure AKS clusters.

<!-- END COMPONENT UPDATES BODY: DOC-3365. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3365. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.11.6 |
| <VersionedLink text="aws-alb" url="/integrations/packs/?pack=aws-alb" /> | `addon` | :white_check_mark: | :x: | 3.6.1 |
| <VersionedLink text="aws-alb" url="/integrations/packs/?pack=aws-alb" /> | `addon` | :white_check_mark: | :x: | 3.6.2 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.67.1 |
| <VersionedLink text="external-secrets-operator" url="/integrations/packs/?pack=external-secrets-operator" /> | `addon` | :white_check_mark: | :x: | 2.14.0 |
| <VersionedLink text="falco" url="/integrations/packs/?pack=falco" /> | `addon` | :white_check_mark: | :x: | 9.2.1 |
| <VersionedLink text="harbor" url="/integrations/packs/?pack=harbor" /> | `addon` | :white_check_mark: | :x: | 1.19.4 |
| <VersionedLink text="kubernetes-aks" url="/integrations/packs/?pack=kubernetes-aks" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.37 |
| <VersionedLink text="kubernetes-eks" url="/integrations/packs/?pack=kubernetes-eks" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.37 |
| <VersionedLink text="kyverno" url="/integrations/packs/?pack=kyverno" /> | `addon` | :white_check_mark: | :x: | 1.19.2 |
| <VersionedLink text="openobserve" url="/integrations/packs/?pack=openobserve" /> | `addon` | :white_check_mark: | :x: | 1.0.3 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 29.39.0 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 92.14.1 |
| <VersionedLink text="registry-connect" url="/integrations/packs/?pack=registry-connect" /> | `addon` | :white_check_mark: | :white_check_mark: | 0.2.3 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 42.1.3 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3365. DO NOT DELETE. -->

## October 29, 2026 - PaletteAI VM Launchpad 4.10.25 {#vm-launchpad-4.10.25}

<!-- VM LAUNCHPAD RELEASE NOTES TICKET: DOC-3345 -->

This release delivers version 4.10.25 of the PaletteAI VM Launchpad appliance, which runs on Palette 4.10.34.

### Breaking Changes {#breaking-changes-vm-launchpad-4.10.25}

<!-- https://spectrocloud.atlassian.net/browse/PVM-1306 -->
<!-- https://spectrocloud.atlassian.net/browse/PVM-1432 -->

- If you turned on **Restrict Allowed VLANs** (`vlanFiltering.enabled`) in an earlier release, review its settings
  before you upgrade. The **VM VLAN Range** (`vlanFiltering.env.allowedVlans`) replaces the
  `vlanFiltering.env.vlanRange` and `vlanFiltering.env.enforceVlanRange` settings, and VMO ignores the old values
  without a warning. After the upgrade, the VLAN filtering agent removes VLANs that no Network Attachment Definition
  (NAD) references. It also removes NAD VLANs that are outside the **VM VLAN Range**, including VLANs that NAD discovery
  added in an earlier release. Add every VLAN that your virtual machine networks use to the **VM VLAN Range** before you
  upgrade. The `vlanFiltering.env.nadDiscovery` and `vlanFiltering.env.vlanDesiredStateSync` parameters are deprecated.
  Refer to [Upgrade Considerations](../vm-management/vm-launchpad/infrastructure/networking.md#upgrade-considerations).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1444 -->

- Nodes on non-FIPS appliances now reserve memory for host services, and etcd and the Kubernetes API server now request
  memory on each control plane node of every appliance. This prevents a large virtual machine from taking the memory
  that the control plane needs. On non-FIPS appliances, the upgrade lowers the allocatable memory of each node by about
  4 GiB and its allocatable ephemeral storage by 10 GiB. A node that is already near its limit can reject or evict pods
  when the Kubelet restarts during the upgrade. Before you upgrade, confirm that each node has room for the reservation
  and the new memory requests. Refer to
  [Check Node Memory Before You Upgrade](../vm-management/vm-launchpad/vmo-overcommit-memory-optimization-appliance.md#check-node-memory-before-you-upgrade).

### Features

<!-- https://spectrocloud.atlassian.net/browse/PVM-952 -->
<!-- https://spectrocloud.atlassian.net/browse/PVM-1306 -->
<!-- https://spectrocloud.atlassian.net/browse/PVM-1432 -->

- PaletteAI VM Launchpad now supports VLAN filtering on Linux Bridge networks. Virtual machines receive only the VLANs
  that their NADs assign, and only when the **VM VLAN Range** permits them. The appliance protects the VLANs that the
  nodes use for their own traffic, and the **Networks** page shows a **VLAN filtering** panel when a node has a problem.
  Refer to [Bridge VLAN Filtering](../vm-management/vm-launchpad/infrastructure/networking.md#bridge-vlan-filtering).

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PVM-1188 -->

- VMO now uses KubeVirt 1.9.0, which turns on its Beta features by default. VMO disables the Beta features that it has
  not validated, on both new installations and upgrades, and lists them in the new **Disabled feature gates** field on
  the **KubeVirt Configuration** page. KubeVirt 1.9.0 also deprecates the `HotplugVolumes` feature gate in favor of
  `DeclarativeHotplugVolumes`, which is on by default. VMO still includes `HotplugVolumes` in **Feature gates** by
  default on both new installations and upgrades, so remove it from **Feature gates**. Disk hot-plug keeps working as
  long as `DeclarativeHotplugVolumes` stays on. Refer to
  [Feature Gate Considerations](../vm-management/vm-launchpad/kubevirt-configuration.md#feature-gate-considerations).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1259 -->

- VMO now uses Containerized Data Importer (CDI) 1.66.1, which fixes importing a disk image to a DataVolume on a block
  device with a 4K sector size.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1322 -->

- The **Forwarding Token** in the **Logs** section of the **Metrics and Logs** page now accepts a single `Key=Value`
  header, so you can forward logs to Datadog (`DD-API-KEY=<datadog-api-key>`), New Relic (`api-key=<license-key>`), or
  Grafana Cloud (`Authorization=Basic <credentials>`). Only the **Metrics** section accepts more than one
  comma-separated `Key=Value` pair. Refer to [Metrics and Logs](../vm-management/vm-launchpad/metrics-and-logs.md).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1335 -->

- Applied critical security fixes to improve the appliance's security posture.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PVM-1317 -->

- Fixed an issue that caused a blank disk hot-plugged to a running virtual machine to always use the `ReadWriteMany`
  access mode and the `Block` volume mode. On storage that allows only the `Filesystem` volume mode, the DataVolume
  never became ready. The **Create New Blank Disk** form now has **Access Mode** and **Volume Mode** settings. **Access
  Mode** defaults to `ReadWriteMany`, and **Volume Mode** defaults to **Auto (from StorageProfile)**, which uses the
  volume mode from the StorageProfile of the StorageClass.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1333 -->

- Fixed an issue that caused a DataVolume to show the **Unknown** phase, with no reason, when its PersistentVolumeClaim
  (PVC) could not be provisioned, such as when the storage backend was full or offline. The DataVolume now shows a
  warning with the reason, and its details list the DataVolume conditions and the PVC events. Uploads to a DataVolume in
  this state now fail with the reason instead of timing out after 2 minutes.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1305 -->

- Fixed an issue that caused the confirmation dialog to grow taller than the browser window when you deleted a resource
  that is in use, such as a Portworx StorageClass with attached DataVolumes. This cut off the warning, the list of
  attached resources, and the **OK** button. The dialog now fits the window, and long lists scroll.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1279 -->

- Fixed an issue that caused long error messages to overflow their notification and hide its close button. Error
  notifications now also stay visible for 5 seconds.

## October 28, 2026 - Release 4.10.34

The following component updates are applicable to this release:

- [October 30, 2026 - Component Updates](#component-updates-2026-44) <!-- omit in toc -->
- [November 6, 2026 - Component Updates](#component-updates-2026-45) <!-- omit in toc -->
- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3363 -->
<!-- PATCH RELEASE VERSION: 4.10.34 -->
<!-- PATCH RELEASE CANDIDATES: PE-9913 PE-9875 PEM-12433 -->

### Improvements

<!-- vale Vale.Spelling = NO -->

<!-- https://spectrocloud.atlassian.net/browse/PEM-12433 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9913 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9875 -->

- Applied further fixes for CVE-2026-111943, the eMudhra certificate authority (CA) compromise. Provider images and Edge
  installer ISOs that you build with CanvOS 4.10.11 no longer trust the affected root certificates. Refer to
  [Security Advisory 024](../security-bulletins/security-advisories/security-advisories.md#security-advisory-024---emudhra-certificate-authority-compromise-tls-trust-store-exposure)
  for the affected deployments and recommended actions. Appliance mode Edge hosts that use images built with an earlier
  CanvOS version can use the workaround in
  [Troubleshooting - Edge](../troubleshooting/edge/edge.md#scenario---appliance-mode-edge-hosts-trust-compromised-emudhra-certificate-authorities).
  The workaround applies to hosts that run Ubuntu, SUSE Linux Enterprise Micro, Red Hat Enterprise Linux, or Rocky
  Linux.

<!-- vale Vale.Spelling = YES -->

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.34 Palette release is 4.10.11.

:::

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.10.34 Palette release is
4.10.12. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## October 24, 2026 - Release 4.10.33

The following component updates are applicable to this release:

- [October 30, 2026 - Component Updates](#component-updates-2026-44) <!-- omit in toc -->
- [November 6, 2026 - Component Updates](#component-updates-2026-45) <!-- omit in toc -->
- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3358 -->
<!-- PATCH RELEASE VERSION: 4.10.33 -->
<!-- PATCH RELEASE CANDIDATES: PE-9889 PEM-12393 PE-9895 PEM-12400 -->

### Breaking Changes {#breaking-changes-4-10-33}

<!-- https://spectrocloud.atlassian.net/browse/PEM-12400 -->

- To improve security, the `GET /v1/spectroclusters/{uid}/assets/frpKubeconfig` API endpoint now requires the
  `cluster.adminKubeconfigDownload` permission, the same permission that the admin kubeconfig endpoint requires. Users
  who have only the `cluster.get` permission, such as users assigned the Cluster Viewer role, can no longer download a
  kubeconfig file through this endpoint. Their requests fail with the `OperationForbidden` error. If your automation
  calls this endpoint, use an API key that belongs to a user with the Cluster Admin role or a custom role that includes
  the `cluster.adminKubeconfigDownload` permission. Refer to
  [Kubeconfig](../clusters/cluster-management/kubeconfig.md#cluster-admin) for more information.

### Improvements

<!-- vale Vale.Spelling = NO -->

<!-- https://spectrocloud.atlassian.net/browse/PEM-12393 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9889 -->

- Applied fixes for CVE-2026-111943, the eMudhra certificate authority (CA) compromise. Refer to
  [Security Advisory 024](../security-bulletins/security-advisories/security-advisories.md#security-advisory-024---emudhra-certificate-authority-compromise-tls-trust-store-exposure)
  for the affected deployments and recommended actions. Appliance mode Edge hosts that run Ubuntu, SUSE Linux Enterprise
  Micro, Red Hat Enterprise Linux, or Rocky Linux can use the workaround in
  [Troubleshooting - Edge](../troubleshooting/edge/edge.md#scenario---appliance-mode-edge-hosts-trust-compromised-emudhra-certificate-authorities).

<!-- vale Vale.Spelling = YES -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-9895 -->

- Fixed an issue where provider image downloads on Edge hosts with limited network bandwidth repeatedly failed after 45
  minutes with the error `context deadline exceeded`. The cluster remained in the **Provisioning** state, or the agent
  upgrade did not complete. The time limit for each download and extraction attempt is now 6 hours. For more
  information, refer to
  [Troubleshooting - Edge](../troubleshooting/edge/edge.md#scenario---provider-image-download-times-out-on-slow-network-connections).

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.33 Palette release is 4.10.10.

:::

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.10.33 Palette release is
4.10.11. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## October 23, 2026 - Component Updates {#component-updates-2026-43}

<!-- COMPONENT UPDATES TICKET: DOC-3342 -->
<!-- RELEASE DATE: October 23, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: 4.10.27 -->
<!-- RELEASE ARTIFACT STUDIO: 4.10.5 -->
<!-- RELEASE TERRAFORM VERSION: 0.30.4 -->

The following components have been updated for Palette version 4.10.13 - 4.10.32.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio.md)                                                                | 4.10.5  |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.30.4  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.30.4  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.10.27 |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.10.27 |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3342. DO NOT DELETE. -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PLT-2475 -->

- Deprecated the `override_kubeadm_configuration` machine pool parameter for EKS, AKS, and GKE clusters in the Spectro
  Cloud Terraform and Crossplane providers. Palette does not support this parameter for managed Kubernetes clusters, so
  it has no effect. The Terraform provider now displays a warning when you set it.

<!-- https://spectrocloud.atlassian.net/browse/PSOPS-282 -->

- Built and published Launchpad AI model recipes as standalone content archives in Artifact Studio, allowing new model
  support and vLLM inference engine updates to ship independently of core product release cycles.

<!-- END COMPONENT UPDATES BODY: DOC-3342. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3342. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.10.5 |
| <VersionedLink text="aws-efs" url="/integrations/packs/?pack=aws-efs" /> | `addon` | :white_check_mark: | :x: | 3.5.2 |
| <VersionedLink text="cni-aws-vpc-eks-helm" url="/integrations/packs/?pack=cni-aws-vpc-eks-helm" /> | `cni` | :x: | :white_check_mark: | 1.23.2 |
| <VersionedLink text="cni-cilium-oss" url="/integrations/packs/?pack=cni-cilium-oss" /> | `cni` | :white_check_mark: | :x: | 1.20.3 |
| <VersionedLink text="cni-flannel" url="/integrations/packs/?pack=cni-flannel" /> | `cni` | :white_check_mark: | :white_check_mark: | 0.28.10 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.67.0 |
| <VersionedLink text="csi-aws-efs" url="/integrations/packs/?pack=csi-aws-efs" /> | `csi` | :white_check_mark: | :x: | 3.5.2 |
| <VersionedLink text="csi-longhorn" url="/integrations/packs/?pack=csi-longhorn" /> | `csi` | :x: | :white_check_mark: | 1.13.0 |
| <VersionedLink text="csi-longhorn-addon" url="/integrations/packs/?pack=csi-longhorn-addon" /> | `addon` | :x: | :white_check_mark: | 1.13.0 |
| <VersionedLink text="csi-vsphere-csi" url="/integrations/packs/?pack=csi-vsphere-csi" /> | `csi` | :white_check_mark: | :white_check_mark: | 3.8.0 |
| <VersionedLink text="external-secrets-operator" url="/integrations/packs/?pack=external-secrets-operator" /> | `addon` | :white_check_mark: | :x: | 2.13.0 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 29.37.1 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 92.11.0 |
| <VersionedLink text="volume-snapshot-controller" url="/integrations/packs/?pack=volume-snapshot-controller" /> | `addon` | :white_check_mark: | :x: | 8.7.0 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3342. DO NOT DELETE. -->

## October 22, 2026 - Release 4.10.32

The following component updates are applicable to this release:

- [October 23, 2026 - Component Updates](#component-updates-2026-43) <!-- omit in toc -->
- [October 30, 2026 - Component Updates](#component-updates-2026-44) <!-- omit in toc -->
- [November 6, 2026 - Component Updates](#component-updates-2026-45) <!-- omit in toc -->
- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3340 -->
<!-- PATCH RELEASE VERSION: 4.10.32 -->
<!-- PATCH RELEASE CANDIDATES: PEM-12317 PEM-12387 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12317 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12387 -->

- Improved the load times of the **Users** and **Teams** tabs on the **Users & Teams** page for tenants with a large
  number of [users and teams](../user-management/users-and-teams/users-and-teams.md). Palette now retrieves users and
  teams through the new paginated `POST /v2/users/summary` and `POST /v2/teams/summary` API endpoints. The
  `POST /v1/users/summary` and `POST /v1/teams/summary` endpoints continue to work as before.

## October 16, 2026 - Component Updates {#component-updates-2026-42}

<!-- COMPONENT UPDATES TICKET: DOC-3304 -->
<!-- RELEASE DATE: October 16, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: 4.10.25 -->
<!-- RELEASE ARTIFACT STUDIO:  -->
<!-- RELEASE TERRAFORM VERSION:  -->

The following components have been updated for Palette version 4.10.13 - 4.10.27.

| Component                                                                                             | Version |
| ----------------------------------------------------------------------------------------------------- | ------- |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) | 4.10.25 |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)        | 4.10.25 |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3304. DO NOT DELETE. -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PAC-4871 -->

- Added Kubernetes 1.37.0 to the Palette eXtended Kubernetes - Edge pack and updated the RKE2 pack to Kubernetes
  1.33.13, 1.34.10, 1.35.7, and 1.36.3.

<!-- END COMPONENT UPDATES BODY: DOC-3304. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3304. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.10.3 |
| <VersionedLink text="aws-alb" url="/integrations/packs/?pack=aws-alb" /> | `addon` | :white_check_mark: | :x: | 3.6.0 |
| <VersionedLink text="cni-calico" url="/integrations/packs/?pack=cni-calico" /> | `cni` | :x: | :white_check_mark: | 3.33.0 |
| <VersionedLink text="cni-calico-azure" url="/integrations/packs/?pack=cni-calico-azure" /> | `cni` | :x: | :white_check_mark: | 3.33.0 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.66.1 |
| <VersionedLink text="csi-gcp-driver" url="/integrations/packs/?pack=csi-gcp-driver" /> | `csi` | :white_check_mark: | :x: | 1.27.1 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.37.0 |
| <VersionedLink text="karpenter" url="/integrations/packs/?pack=karpenter" /> | `addon` | :white_check_mark: | :white_check_mark: | 1.15.0 |
| <VersionedLink text="kubernetes-rke2" url="/integrations/packs/?pack=kubernetes-rke2" /> | `k8s` | :white_check_mark: | :x: | 1.33.13-rke2r1-build20260612 |
| <VersionedLink text="kubernetes-rke2" url="/integrations/packs/?pack=kubernetes-rke2" /> | `k8s` | :white_check_mark: | :x: | 1.34.10-rke2r1-build20260723 |
| <VersionedLink text="kubernetes-rke2" url="/integrations/packs/?pack=kubernetes-rke2" /> | `k8s` | :white_check_mark: | :x: | 1.35.7-rke2r1-build20260723 |
| <VersionedLink text="kubernetes-rke2" url="/integrations/packs/?pack=kubernetes-rke2" /> | `k8s` | :white_check_mark: | :x: | 1.36.3-rke2r1-build20260723 |
| <VersionedLink text="opentelemetry" url="/integrations/packs/?pack=opentelemetry" /> | `addon` | :white_check_mark: | :x: | 0.159.0 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 29.36.1 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 92.3.0 |
| <VersionedLink text="tigera-operator" url="/integrations/packs/?pack=tigera-operator" /> | `cni` | :white_check_mark: | :x: | 3.33.0 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 41.7.1 |
| <VersionedLink text="zot-registry" url="/integrations/packs/?pack=zot-registry" /> | `addon` | :x: | :white_check_mark: | 0.1.125 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3304. DO NOT DELETE. -->

## October 15, 2026 - Release 4.10.27

The following component updates are applicable to this release:

- [October 16, 2026 - Component Updates](#component-updates-2026-42) <!-- omit in toc -->
- [October 23, 2026 - Component Updates](#component-updates-2026-43) <!-- omit in toc -->
- [October 30, 2026 - Component Updates](#component-updates-2026-44) <!-- omit in toc -->
- [November 6, 2026 - Component Updates](#component-updates-2026-45) <!-- omit in toc -->
- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3303 -->
<!-- PATCH RELEASE VERSION: 4.10.27 -->
<!-- PATCH RELEASE CANDIDATES: PEM-12187 PEM-12302 PEM-12301 PEM-12279 PCP-7779 PE-9761 PEM-12199 PE-9758 PEM-12197 PEM-12184 PEM-12183 PE-9700 PCP-7705 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12187 -->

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

<!-- https://spectrocloud.atlassian.net/browse/PEM-12184 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12183 -->

- Applied security fixes to improve the platform's security posture.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-12197 -->

- Fixed an issue where changing the number of nodes in a node pool from the cluster's **Nodes** tab turned off the
  [**Skip worker node update (Optional)**](../clusters/cluster-management/node-pool.md#skip-worker-node-update) option
  for that node pool. As a result, the next Kubernetes upgrade also upgraded the node pool's worker nodes. Changing the
  node count by editing the node pool configuration did not turn off the option.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12302 -->

- Fixed an issue where the **Teams** tab on the **Users & Teams** page did not load for tenants with 100 or more
  [teams](../user-management/users-and-teams/create-a-team.md). The tab stayed on a loading indicator, and the user
  service logs showed the error `BSONObj exceeds maximum nested object depth`.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7779 -->

- Fixed an issue where control plane updates failed on clusters whose Kubernetes pack `extraArgs` include an unquoted
  integer of 1,000,000 or greater, such as `quota-backend-bytes: 4294967296`. After an upgrade to Palette agent version
  4.10, the next cluster profile or pack change converted the value to scientific notation, such as `4.294967296e+09`.
  The new control plane nodes then failed to join the cluster with the error
  `etcd-join: the etcd member is not started`. Palette now preserves integer values. Affected clusters
  [repave](../clusters/cluster-management/node-pool.md#repave-behavior-and-configuration) their control plane nodes once
  after the upgrade to apply the corrected values.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12279 -->

- Fixed an issue where the Palette Management Appliance and VerteX Management Appliance could not deploy new clusters
  when an administrator turned on **Enable Certificate Rotation** for the internal Zot registry after upgrading from
  version 4.9. Cluster deployments failed with the error
  `failed to get in-cluster registry: in-cluster registry credential not found`. Palette and Palette VerteX now update
  the registry certificate authority (CA) automatically, so the registry CA update script is required only on version
  4.10.25. Refer to the Upgrade Notes for
  [Palette](../enterprise-version/upgrade/palette-management-appliance.md#upgrade-notes) and
  [Palette VerteX](../vertex/upgrade/vertex-management-appliance.md#upgrade-notes) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12199 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9758 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12301 -->

- Fixed an issue where Palette kept duplicate machine records for an Edge host after its node re-registered with a new
  Kubernetes node UID, for example, after running `kubectl delete node` and restarting the Kubelet. The duplicate
  records appeared as extra nodes in Palette, and removing an outdated record could release the Edge host from its
  cluster and reset it. Palette now rejects a second machine record for an Edge host that already has a running machine
  in the same node pool, and the Palette agent no longer deletes the machine record of a running node. Palette also
  removes existing duplicate machine records automatically after the upgrade.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7705 -->

- Fixed an issue on clusters that use a proxy server, including Edge clusters, where Palette task pods remained in the
  `Terminating` state and their tasks did not complete. Affected tasks include collecting node logs, applying OS
  patches, and updating NTP and SSH key settings, and the task jobs reported the error
  `pod updates may not change fields other than`. Palette now injects proxy settings, such as environment variables and
  CA certificates, only when a pod is created. Palette also keeps a pod's existing pod affinity and pod anti-affinity
  rules when it adds node affinity rules.

<!-- https://spectrocloud.atlassian.net/browse/PE-9700 -->

- Fixed an issue on [two-node](../clusters/edge/architecture/two-node.md) Edge clusters where, after a failover, a
  demoted node could stop replicating data from the leader while the cluster continued to report a healthy status. A
  later failover could then promote the node with out-of-date data. Palette now stops the node's local Kubernetes and
  datastore processes before demoting it. Palette also generates an Error audit event when replication stalls and an
  Info audit event when replication recovers.

<!-- https://spectrocloud.atlassian.net/browse/PE-9761 -->

- Fixed an issue on locally managed Edge clusters and Edge clusters that use Canonical Kubernetes where the node's
  `<node>-public-key` secret in the `spectro-system` namespace was not created if bootstrap hit a temporary failure,
  such as DNS or the Kubernetes API server not being ready. The task still reported success. Services that validate
  [Local UI](../clusters/edge/local-ui/local-ui.md) tokens then rejected users on that node, and
  `/var/log/public-key-manager.log` showed the error `Failed to create secret <node>-public-key`. The task now retries
  until the secret exists.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.27 Palette release is 4.10.9.

:::

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.10.27 Palette release is
4.10.10. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## October 9, 2026 - PaletteAI VM Launchpad 4.10.20 {#vm-launchpad-4.10.20}

<!-- VM LAUNCHPAD RELEASE NOTES TICKET: DOC-3285 -->

This release delivers version 4.10.20 of the PaletteAI VM Launchpad appliance, which runs on Palette 4.10.25.

### Breaking Changes {#breaking-changes-vm-launchpad-4.10.20}

<!-- https://spectrocloud.atlassian.net/browse/PVM-1220 -->

- Only the Platform Admin VMO role can now create, edit, and delete cluster-scoped instance types and preferences. Users
  with the Editor role can still view and select them, but can no longer change them. Assign the Platform Admin role to
  users who manage cluster-scoped instance types and preferences. Refer to
  [VMO Roles](../vm-management/vm-launchpad/access-management/vmo-roles.md).

### Features

<!-- https://spectrocloud.atlassian.net/browse/PVM-827 -->
<!-- https://spectrocloud.atlassian.net/browse/PVM-1256 -->

- PaletteAI VM Launchpad can now forward appliance metrics and logs to backends that accept the OpenTelemetry Protocol
  (OTLP) over HTTP, as well as to Splunk HTTP Event Collector (HEC). The **Forwarding URL** determines the protocol. The
  **Logs** section of the **Metrics and Logs** page now controls log delivery and has its own **Forwarding Token** and
  **CA Certificate** settings. Both sections have a new **Skip TLS Verification** setting, which is off by default. When
  **Metrics Forwarding** is enabled, the appliance also forwards its logs to the metrics receiver unless you configure
  the **Logs** section. Refer to [Metrics and Logs](../vm-management/vm-launchpad/metrics-and-logs.md).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1213 -->
<!-- https://spectrocloud.atlassian.net/browse/PVM-1297 -->

- Portworx appliances now support Everpure FlashArray as a storage backend for the Portworx storage cluster. Refer to
  [Storage](../vm-management/vm-launchpad/infrastructure/storage.md#storage-clusters).

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PVM-1236 -->

- Non-FIPS appliances now use hardened images for the MetalLB, Local Path Provisioner, Traefik, Piraeus, and Registry
  Connect packs, and for the VMO pack components where a hardened image is available.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PVM-1100 -->

- Fixed an issue that caused namespaces enabled for virtual machines to disappear from the VMO UI after an update to the
  VMO pack, leaving only the `default` namespace.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1221 -->

- Fixed an issue that caused the namespace list in the **Upload ISO** form to include namespaces that the user could not
  access, so the upload failed with a permission error after it started. The namespace lists in the **Upload ISO** and
  **Build Golden Image** forms now show only namespaces that the user can access.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1265 -->

- Fixed an issue that prevented single-node non-FIPS Piraeus appliances from storing images in the appliance registry,
  so cluster bootstrap failed and pods remained in `ImagePullBackOff`.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1268 -->

- Fixed an issue that hid the sub-steps and tips of a **Getting Started** wizard step after you completed the step. You
  can now reopen them.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1272 -->
<!-- https://spectrocloud.atlassian.net/browse/PVM-1266 -->

- Fixed an issue that caused VMO to delete uploaded images about 30 minutes after the upload started. VMO no longer
  deletes uploads that remain in the `UploadReady` phase, so remove abandoned uploads manually.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1278 -->

- Fixed an issue that caused the **Create VM** wizard to create a `Filesystem` PersistentVolumeClaim (PVC) instead of a
  `Block` PVC when the root disk of a virtual machine template imports from a container registry. The disk import failed
  with `qemu-img: Could not create '/data/disk.img': Permission denied`, or the PVC remained `Pending`.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1278 -->

- Fixed an issue that caused virtual machines created from an edited template to fail with
  `disks[0].Name 'datavolume-os' not found`.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1294 -->

- Fixed an issue that prevented virtual machines on non-FIPS Portworx appliances from attaching volumes from a
  ReadWriteMany (RWX) storage class, which also caused live migration to fail. The appliance image now includes the NFS
  packages that Portworx requires, for both new installations and upgraded appliances.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1301 -->

- Fixed an issue that marked the **Set Up a Storage Class** step of the **Getting Started** wizard as complete when you
  opened the **Create Storage Class** wizard and canceled it without creating a StorageClass.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1310 -->

- Fixed an issue that caused VMO Manager to run out of memory and restart when multiple users logged in at the same
  time. Each restart logged out every user.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1321 -->

- Fixed an issue that caused a stopped virtual machine to show **Stopping** indefinitely, with no error, when its disk
  could not be provisioned. The virtual machine now shows **Stopped**, and a banner explains why the disk cannot be
  provisioned.

## October 9, 2026 - Release 4.10.25 {#release-notes-4.10.a}

The following component updates are applicable to this release:

- [October 16, 2026 - Component Updates](#component-updates-2026-42) <!-- omit in toc -->
- [October 23, 2026 - Component Updates](#component-updates-2026-43) <!-- omit in toc -->
- [October 30, 2026 - Component Updates](#component-updates-2026-44) <!-- omit in toc -->
- [November 6, 2026 - Component Updates](#component-updates-2026-45) <!-- omit in toc -->
- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

### Security Notices

<!-- https://spectrocloud.atlassian.net/browse/PEM-11704 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3230 -->

- To improve the security posture of using Palette as an identity provider, Palette now validates the callback URL on
  every authentication request. Refer to
  [Register OIDC Callback URLs](../user-management/saml-sso/register-oidc-callback-urls.md) for more information.

- Review the [Security Bulletins](../security-bulletins/reports/reports.mdx) page for the latest security advisories.

### Palette Enterprise {#palette-enterprise-4.10.a}

#### Breaking Changes {#breaking-changes-4.10.a}

<!-- https://spectrocloud.atlassian.net/browse/PEM-11961 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-11997 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12202 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12377 -->

- Palette now enforces authorization checks on nine APIs that previously required no permission. Automation that calls
  these endpoints must use a principal that holds the required permission. Otherwise, the request fails with an
  authorization error.

  | API                                                   | Required permission                      |
  | ----------------------------------------------------- | ---------------------------------------- |
  | `PATCH /v1/cloudaccounts/{uid}/geoLocation`           | Update permission on the cloud account   |
  | `POST /v1/spectroclusters/{uid}/workloads/sync`       | Update permission on the cluster         |
  | `GET /v1/spectroclusters/{uid}/edge-native/edgeHosts` | Get permission on the cluster            |
  | `GET /v1/users/assets/vsphere/dnsMapping`             | Get permission on the DNS mapping object |
  | `GET /v1/users/assets/vsphere/dnsMappings`            | List permission on DNS mapping objects   |
  | `GET /v1/registries/oci/summary`                      | List permission on registries            |
  | `GET /v1/packs/{packName}/registries/{registryUid}`   | Get permission on the registry           |
  | `GET /v1/tenants/{tenantUid}/subscriptions/metadata`  | Tenant Admin role on the tenant          |
  | `GET /v1/tenants/{tenantUid}/subscriptions/aws/{uid}` | Tenant Admin role on the tenant          |

  The related endpoint `POST /v1/spectroclusters/{uid}/workloads/{kind}/sync`, which syncs a single workload kind,
  requires the same Update permission on the cluster as `POST /v1/spectroclusters/{uid}/workloads/sync` in the table
  above.

<!-- https://spectrocloud.atlassian.net/browse/PEM-12176 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12226 -->

- To improve security, virtual machine operations now also require the `cluster.get` permission on the cluster that
  hosts the virtual machine (`virtualCluster.get` for virtual clusters). Users who have a virtual machine role, such as
  Virtual Machine Power User or Virtual Machine User, but no role that includes `cluster.get` in the cluster's project
  can no longer view or manage the virtual machines on that cluster. Assign these users the Cluster Viewer role, or a
  custom role that includes `cluster.get`, in the cluster's project. If you upgrade from
  [Palette 4.10.17-patch.5](#breaking-changes-4-10-17-patch-5), operations other than viewing no longer require the
  `cluster.update` permission. Users who have the Cluster Editor role only for virtual machine operations now need only
  the Cluster Viewer role. Refer to [VM User Roles and Permissions](../vm-management/rbac/vm-roles-permissions.md) for
  more information.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11704 -->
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

<!-- https://spectrocloud.atlassian.net/browse/PEM-11651 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-11832 -->

- To improve security, Palette SaaS now rejects Splunk audit trail endpoints that point at private or reserved IP
  addresses. Palette checks the HTTP Event Collector (HEC) URL when you create, update, or validate a Splunk audit
  trail, and each time it sends audit logs to Splunk. Palette rejects a URL that is, or resolves to, a private (RFC
  1918), localhost, link-local, multicast, carrier-grade NAT (`100.64.0.0/10`), or unspecified address, including the
  cloud instance metadata address `169.254.169.254`, as well as a hostname that it cannot resolve. A rejected request
  returns the `InvalidParam` error code, and an existing audit trail that points at a blocked address stops delivering
  logs after the upgrade. Self-hosted Palette and Palette VerteX are not affected. If you use Palette SaaS with a Splunk
  instance on an internal IP address, expose a publicly routable HEC endpoint and update the audit trail to use it.
  Refer to
  [Push Audit Trails to Amazon CloudWatch or Splunk](../audit-logs/audit-logs.md#push-audit-trails-to-amazon-cloudwatch-or-splunk)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11701 -->

- Palette now requires a role name when you create, update, or clone a role. A request with an empty or whitespace-only
  `metadata.name` fails with an HTTP 400 response and the `InvalidName` error code. Palette does not modify existing
  roles, but you must add a name to any unnamed role the next time you update it. Update any automation that creates or
  modifies roles through the API and might pass an unset name. The Spectro Cloud Terraform provider already requires a
  role name, so this change does not affect Terraform configurations.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11955 -->

- Registry names must now be unique when you rename a pack or Helm registry, consistent with the existing check when you
  create a registry. Renaming a registry to a name that another registry in the same tenant already uses through
  `PUT /v1/registries/pack/{uid}` or `PUT /v1/registries/helm/{uid}` fails with an HTTP 409 response and the
  `ResourceNameAlreadyExists` error code. Name matching is case-insensitive and applies across all registry types, so a
  pack registry cannot take the name of a Helm or OCI registry. If two registries already share a name, rename one of
  them to a unique name. Update any automation or Terraform configuration that renames registries so that it uses unique
  names.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11848 -->

- The private and synchronization settings of a Helm registry are now fixed when you create the registry, because
  Palette determines synchronization support from the private setting at creation. The Palette UI no longer offers the
  **Synchronization** toggle when you edit an existing Helm registry. A `PUT /v1/registries/helm/{uid}` request that
  changes `spec.isPrivate` fails with an HTTP 400 response and the `HelmRegistryImmutableField` error code. A request
  that omits `isPrivate` is treated as public, so an update to a private registry must include `"isPrivate": true`. To
  change either setting, delete the registry, add it again with the setting you need, and update any cluster profiles
  that reference it. Refer to
  [Synchronization Behavior](../registries-and-packs/registries/helm-charts.md#synchronization-behavior) for more
  information.

<!-- https://spectrocloud.atlassian.net/browse/PPD-1605 -->
<!-- https://spectrocloud.atlassian.net/browse/PPD-1619 -->

- K3s is no longer a supported distribution for virtual clusters and cluster groups. You cannot create new K3s cluster
  groups, and you cannot upgrade existing K3s cluster groups to vCluster 0.36.x. Existing K3s virtual clusters continue
  to run on their current vCluster version. To move to vCluster 0.36.x, create a new Kubernetes-based cluster group and
  migrate your workloads. Refer to
  [Upgrade Cluster Groups](../clusters/cluster-groups/vcluster-upgrades.md#upgrade-cluster-group) for more information.

#### Upgrade Notes {#upgrade-notes-4.10.a}

<!-- https://spectrocloud.atlassian.net/browse/PCOM-934 -->
<!-- https://spectrocloud.atlassian.net/browse/PAC-3667 -->

- **User action required:** The Palette Management Appliance and VerteX Management Appliance can now rotate the TLS
  certificate of their internal Zot registry automatically. Rotation is turned off by default when you upgrade. After
  you upgrade, resume any paused agent upgrades, wait for the Palette agent upgrade to complete, turn on **Enable
  Certificate Rotation** in the Local UI, and then run the registry certificate authority (CA) update script. If you
  leave rotation turned off, the registry certificate eventually expires, unless you rotate it manually. Refer to the
  Upgrade Notes for [Palette](../enterprise-version/upgrade/palette-management-appliance.md#upgrade-notes) and
  [Palette VerteX](../vertex/upgrade/vertex-management-appliance.md#upgrade-notes) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-8756 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-11013 -->

- Self-hosted Palette and VerteX now warn you to configure the image pull secret before you upgrade or install. If your
  installation pulls images from the Spectro Cloud registry instead of a local registry and the secret is not
  configured, Local UI (for appliances) and the system console (for Enterprise Clusters) display a warning. The warning
  is not enforced and does not block the upgrade or installation: the installation stays available and existing workload
  clusters are unaffected. However, new cluster deployments and day-2 operations that pull Spectro Cloud images fail
  until you configure the pull secret. Airgapped installations and installations that use a mirrored registry are not
  affected. For more information, refer to
  [Configure Image Pull Secret](../enterprise-version/system-management/configure-image-pull-secret.md).

<!-- https://spectrocloud.atlassian.net/browse/PPD-1605 -->
<!-- https://spectrocloud.atlassian.net/browse/PPD-1619 -->

- If you have cluster groups on the K3s distribution, you cannot upgrade them to vCluster 0.36.x or later, because K3s
  is no longer a supported virtual cluster distribution. Existing K3s virtual clusters continue to run on their current
  vCluster version. Refer to [Upgrade Cluster Groups](../clusters/cluster-groups/vcluster-upgrades.md) for more
  information.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7756 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3288 -->

- If your EKS clusters use the `irsaRoles` field of the EKS pack, add the `iam:ListRoles` action to the
  **PaletteControllersEKSPolicy** AWS IAM policy. Palette requires this action to delete the IAM Roles for Service
  Accounts (IRSA) roles it manages when you delete an EKS cluster. IRSA roles of clusters deleted without this
  permission remain in your AWS account. You can identify them by the `palette.spectrocloud.com/cluster-uid` tag and
  delete them manually. Refer to
  [Controllers EKS Policy](../clusters/public-cloud/aws/required-iam-policies/additional-iam-policies-specific-use-cases.md#controllers-eks-policy)
  for the updated policy.

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PCP-5872 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-7379 -->

- EKS and GKE clusters now support dedicating a worker node pool for system pods, both Palette and non-Palette. Select
  **Dedicate node pool for system pods** in the pool configuration to keep non-system workloads off the pool, reserving
  the other node pools in the cluster for your own workloads. Refer to
  [Dedicated node pool for system pods](../clusters/cluster-management/node-pool.md#dedicated-system-pod-pool) for more
  information.

<!-- https://spectrocloud.atlassian.net/browse/PEM-10589 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-11993 -->
<!-- https://spectrocloud.atlassian.net/browse/PLT-2410 -->
<!-- https://spectrocloud.atlassian.net/browse/PLT-2428 -->

- You can now attach a running, Palette-provisioned cluster to an existing cluster template through the Palette UI or
  the Spectro Cloud Terraform provider, bringing the cluster under template governance for future upgrades and policy
  enforcement. Refer to
  [Attach an Existing Cluster to a Cluster Template](../cluster-templates/attach-cluster-to-template.md).

<!-- https://spectrocloud.atlassian.net/browse/PEM-8670 -->

- Self-hosted Palette and VerteX can now export platform metrics to an external observability stack, such as Splunk,
  using an OpenTelemetry collector. You configure and manage the export from the **Metrics** tab in the system console.
  For more information, refer to [Export Platform Metrics](../enterprise-version/system-management/export-metrics.md).

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-11745 -->

- Beneath the pull secret configuration field, the system console now shows who configured the image pull secret and
  when.

<!-- https://spectrocloud.atlassian.net/browse/PEM-4901 -->

- When adding a worker node pool to a running cluster, you can now click **Copy from Control Plane Pool** to reuse the
  control plane pool's configuration in the new pool. The copied fields remain editable.

<!-- https://spectrocloud.atlassian.net/browse/PCP-5295 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-5296 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-5297 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-5298 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-5299 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-7615 -->

- Palette upgraded the Cluster API providers that it uses internally, including the AWS, vSphere, Azure, and GCP
  providers. For the current provider versions, refer to
  [Cluster API Versions](../architecture/orchestration-spectrocloud.md#cluster-api-versions).

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PCP-3503 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-11990 -->

- Fixed an issue that caused [cluster backups](../clusters/cluster-management/backup-restore/create-cluster-backup.md)
  that Velero reported as `PartiallyFailed` to display as **Completed** in Palette. These backups now display as
  **Partially Failed** in the **Backups** tab, where you can still delete or restore them.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7402 -->

- Fixed an issue that caused **Additional Labels** configured on [EKS](../clusters/public-cloud/aws/eks.md) worker node
  pools to reach new nodes only after the nodes joined the cluster. Workloads that selected nodes by these labels could
  fail to schedule, and node pool updates could time out while draining nodes. Palette now applies the labels when it
  creates the nodes.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7403 -->

- Fixed an issue that caused the `AWSManagedMachinePool` resource of [EKS](../clusters/public-cloud/aws/eks.md) worker
  node pools to list each Availability Zone twice when the node pool specified both Availability Zones and subnets.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7458 -->

- Fixed an issue that could prevent Palette from applying
  [add-on pack changes](../clusters/cluster-management/cluster-updates.md) to EKS clusters and other clusters with
  managed worker node pools after a worker node pool recovered from a cloud provider failure, such as a deleted EC2
  launch template version.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7532 -->

- Fixed an issue that caused Palette to retry a [pack](../clusters/cluster-management/cluster-updates.md) uninstall
  indefinitely when the uninstall could not complete, for example, when removing the VMO pack from a cluster that still
  had virtual machines. Palette now stops after 12 failed attempts and reports a pack error with the reason
  `PackUninstallStalled`.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7662 -->

- Fixed an issue that caused Palette to unexpectedly
  [repave](../clusters/cluster-management/node-pool.md#repave-behavior-and-configuration) all control plane nodes after
  a cluster change that should not trigger a repave. This affected clusters first deployed with Palette 4.7 or earlier
  whose Palette agent was upgraded to version 4.8 or later. The agent upgrade itself did not trigger the repave.
  Instead, the repave started with the next cluster change, such as updating `clientConfig.oidc-client-secret` in the
  Kubernetes pack values. With this fix, these changes no longer repave control plane nodes.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7737 -->

- Fixed an issue that caused sustained high CPU usage by the `palette-controller-manager` pod in clusters with add-on
  packs from the legacy **Public Repo** [registry](../registries-and-packs/registries/registries.md),
  `registry.spectrocloud.com`. Palette reconciled these packs every few seconds even when their configuration had not
  changed. Add-on packs from OCI registries were not affected.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11972 -->

- Fixed an issue that caused [audit trail](../audit-logs/audit-logs.md#push-audit-trails-to-amazon-cloudwatch-or-splunk)
  events pushed to Splunk to omit the event time from the event body, so records exported or forwarded from Splunk did
  not show when the action occurred. The event body now includes a `timestamp` field in UTC.

#### Deprecations and Removals

<!-- https://spectrocloud.atlassian.net/browse/PEM-11589 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-11995 -->

- EKS Hybrid Nodes, deprecated in May 2026, are now disabled. Hybrid node configuration controls are greyed out in the
  Palette UI on imported EKS clusters, and API requests that enable or configure hybrid nodes are rejected. Existing
  clusters with hybrid nodes continue to operate, but you cannot add or modify hybrid configuration. Deploy your
  workloads to [EKS clusters](../clusters/public-cloud/aws/eks.md) instead.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7430 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-7616 -->
<!-- https://spectrocloud.atlassian.net/browse/PFR-946 -->

- The MicroK8s pack is no longer available in Palette and Palette VerteX. Use
  <VersionedLink text="Canonical Kubernetes (CK8s)" url="/integrations/packs/?pack=kubernetes-ck8s" /> instead.

<!-- https://spectrocloud.atlassian.net/browse/PPD-1605 -->
<!-- https://spectrocloud.atlassian.net/browse/PPD-1619 -->

- K3s is no longer a supported distribution for Palette and Palette VerteX virtual clusters or cluster groups. Palette
  and Palette VerteX virtual clusters now run on vCluster 0.36.x, and upstream vCluster removed K3s in 0.33. Existing
  K3s virtual clusters continue to run on their current vCluster version, but their cluster groups cannot be upgraded to
  newer vCluster versions. To move to a newer vCluster version, create a new Kubernetes-based cluster group and migrate
  your workloads.

### Edge

<!-- release-notes-edge-callout-4.10.a-start -->

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.25 Palette release is 4.10.8.

:::

<!-- release-notes-edge-callout-4.10.a-end -->

#### Breaking Changes {#breaking-changes-edge-4.10.a}

<!-- https://spectrocloud.atlassian.net/browse/PEM-10966 -->

- Palette now validates the control plane virtual IP (VIP) address of Edge Native clusters on cluster creation and day-2
  updates. When the control plane endpoint type is VIP, the host must be a valid IPv4 address or a Fully Qualified
  Domain Name (FQDN). Otherwise, the request fails with an HTTP 400 response and the `InvalidAddress` error code. After
  a cluster is provisioned, you cannot change its control plane endpoint type or host. A day-2 update through
  `PUT /v1/cloudconfigs/edge-native/{configUid}/clusterConfig` that changes either value fails with an HTTP 403 response
  and the `ControlPlaneEndpointUpdateForbidden` error code. The Palette UI already enforces these rules. Update any
  Terraform configuration or automation that passes an invalid VIP or changes the VIP of a provisioned Edge Native
  cluster.

<!-- https://spectrocloud.atlassian.net/browse/PE-8470 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9555 -->

- When you update an Edge Native node pool through the
  `PUT /v1/cloudconfigs/edge-native/{configUid}/machinePools/{machinePoolName}` endpoint, the number of entries in
  `cloudConfig.edgeHosts` must now match `poolConfig.size`. This safeguard prevents a partial host list from removing
  Edge hosts from the pool unintentionally, and applies to control plane and worker node pools. A request whose host
  count does not match the pool size fails with an HTTP 400 response and the `ShouldBeEqualToValue` error code. If your
  automation updates node-level taints or labels on some of the hosts in a pool, include every host in the pool in the
  request. To remove a host, reduce `poolConfig.size` and omit the host from `cloudConfig.edgeHosts`. Refer to
  [Node-level Taints and Labels for Edge Native](../clusters/cluster-management/node-pool.md#node-level-taints-and-labels-for-edge-native)
  for more information.

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PE-8470 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9523 -->

- On connected Edge Native clusters, you can now assign taints and labels to individual Edge hosts, so hosts in the same
  node pool can play different roles without needing separate pools. Set the values on each host row inside a pool's
  **Edge Hosts** section, either during cluster creation or when you edit a pool on an existing cluster. This supports
  patterns such as a three-node control plane where two hosts run application workloads and a third, lightweight host
  participates only in etcd quorum. Refer to
  [Node-level Taints and Labels for Edge Native](../clusters/cluster-management/node-pool.md#node-level-taints-and-labels-for-edge-native)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-9066 -->

- The Palette UI now supports adding a temporary fourth control plane host to an Edge cluster node pool, so you can
  replace a control plane Edge host by adding the replacement before you remove the original and maintain etcd quorum
  throughout the operation. While the node pool contains four control plane hosts, Palette displays a warning that the
  cluster is in a temporary intermediate state. Refer to
  [Replace a Control Plane Edge Host](../clusters/edge/cluster-management/control-plane-host-replacement.md) for the
  procedure, including how to verify etcd membership health before you remove the original host.

<!-- https://spectrocloud.atlassian.net/browse/PE-9194 -->

- <TpBadge /> Connected Edge clusters now support Hadron, Spectro Cloud's minimal, immutable Edge operating system built
  on the CNCF Kairos project. Use the EdgeForge workflow to build Hadron-based installer ISOs and provider images. Refer
  to [Build Hadron
  Images](../clusters/edge/edgeforge-workflow/palette-canvos/build-provider-images/build-hadron-image.md) for more
  information.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PE-9592 -->

- The HTTPS certificate that Edge hosts generate for [Local UI](../clusters/edge/local-ui/local-ui.md) is now valid for
  10 years instead of 5 years. Edge hosts that already have a Local UI certificate keep their existing certificate.

<!-- https://spectrocloud.atlassian.net/browse/PE-9521 -->

- The **Edge Hosts** page now shows the Palette agent version installed on each Edge host and indicates when a newer
  version is available, so you can determine which hosts are behind and the version they would upgrade to. Refer to
  [Identify the Latest Palette Agent Version](../clusters/edge/cluster-management/agent-upgrade-airgap.md#identify-the-latest-palette-agent-version)
  for more information.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-9109 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9526 -->

- Fixed an issue where the Edge [Local UI](../clusters/edge/local-ui/host-management/access-console.md) reported an
  expired OS password as incorrect credentials at login. The login page now detects an expired password, whether an
  administrator or a PAM policy expired it, and lets you change the password there instead of requiring SSH or Palette
  TUI console access.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7493 -->

- Fixed an issue that prevented add-on packs whose name contains a forward slash, such as packs sourced from a namespace
  in an [OCI registry](../registries-and-packs/registries/oci-registry/oci-registry.md), from deploying to Edge
  clusters. The cluster reported `FailedToDownloadPack` events with `failed to locate pack` errors.

<!-- https://spectrocloud.atlassian.net/browse/PE-9044 -->

- Fixed an issue that caused Kubernetes to fail to start, with errors such as `bind: cannot assign requested address`,
  after a single-node Edge cluster with an [overlay network](../clusters/edge/networking/vxlan-overlay.md) rebooted
  while the Edge host could not connect to Palette.

<!-- https://spectrocloud.atlassian.net/browse/PE-9196 -->

- Fixed an issue that prevented OS and Kubernetes [upgrades](../clusters/edge/cluster-management/upgrade-behavior.md)
  from starting on Edge clusters when the OS pack values in the cluster profile could not be parsed, for example,
  because of incorrect YAML indentation. The cluster now reports an `OSPackValuesValid` condition that includes the
  parsing error and line number.

<!-- https://spectrocloud.atlassian.net/browse/PE-9590 -->

- Fixed an issue that prevented Kubernetes upgrades on Edge clusters that do not use
  [Trusted Boot](../clusters/edge/trusted-boot/trusted-boot.md) and were first deployed with Palette agent version 4.8.8
  or earlier. The upgrade pods were rejected with the error
  `maximum memory usage per Container is 1Gi, but limit is 1536Mi`.

<!-- https://spectrocloud.atlassian.net/browse/PE-9598 -->

- Fixed an issue that could prevent Edge hosts from resetting and returning to registration mode after their
  [cluster was deleted](../clusters/cluster-management/remove-clusters.md), if a cleanup step failed during the reset.
  Affected hosts could not reconnect to Palette.

<!-- https://spectrocloud.atlassian.net/browse/PE-9600 -->

- Fixed an issue that caused the [certificate check](../clusters/edge/cluster-management/certificate-renewal.md) that
  runs during Edge cluster creation to restart control plane components, including `kube-apiserver`, on clusters that
  use Palette eXtended Kubernetes - Edge (PXK-E). The restart could interrupt add-on packs that were still installing.

<!-- https://spectrocloud.atlassian.net/browse/PE-9703 -->

- Fixed an issue that prevented automatic and manual
  [certificate renewal](../clusters/edge/cluster-management/certificate-renewal.md) on Edge clusters when any aggregated
  `APIService` in the cluster was unavailable, for example, when `metrics-server` was not ready or an `APIService`
  remained after uninstalling an add-on such as `prometheus-adapter`. Renewal failed with the error
  `unable to retrieve the complete list of server APIs`, and the certificates were not renewed.

<!-- https://spectrocloud.atlassian.net/browse/PE-9607 -->

- Fixed an issue that prevented kube-vip from starting on [agent mode](../deployment-modes/agent-mode/agent-mode.md)
  Edge hosts that were added to a new cluster after a reset, for example, after their previous cluster was deleted. The
  control plane VIP of the new cluster was not claimed, and cluster provisioning did not complete.

### VerteX

#### Features

- Includes all Palette features, improvements, breaking changes, and deprecations in this release. Refer to the
  [Palette section](#palette-enterprise-4.10.a) for more details.

### Virtual Machine Orchestrator (VMO)

#### VMO Pack

##### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PVM-918 -->
<!-- https://spectrocloud.atlassian.net/browse/PVM-1182 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3019 -->

- VM migrations now support VDDK 9 for source VMs on VMware vSphere 7.0 and 8.0. Because Broadcom has removed public
  VDDK downloads, downloading VDDK requires a Broadcom account with the appropriate product entitlements and an active
  vSphere subscription.

##### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PVM-1133 -->

- Fixed an issue that caused the removal of the [VMO pack](../vm-management/vmo-pack/vmo-pack.md) to delete the
  Containerized Data Importer (CDI) even when KubeVirt blocked the removal because virtual machines still existed on the
  cluster and the uninstall strategy was `BlockUninstallIfWorkloadsExist`. The removal now stops before it deletes any
  components, so disk imports, cloning, and VM provisioning continue to work.

### Automation

<!-- release-notes-automation-callout-4.10.a-start -->

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.10.25 Palette release is
4.10.9. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

<!-- release-notes-automation-callout-4.10.a-end -->

#### Features

<!-- release-notes-automation-features-4.10.a-start -->

- Terraform version 0.30.3 of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) is
  now available. For more details, refer to the Terraform provider
  [release page](https://github.com/spectrocloud/terraform-provider-spectrocloud/releases).
- Crossplane version 0.30.3 of the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) is
  now available.

<!-- release-notes-automation-features-4.10.a-end -->

### Docs and Education

<!-- https://spectrocloud.atlassian.net/browse/PCP-7756 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3288 -->

- The documented
  [Controllers EKS Policy](../clusters/public-cloud/aws/required-iam-policies/additional-iam-policies-specific-use-cases.md#controllers-eks-policy)
  now includes the `iam:ListRoles` action, which Palette uses to delete the IRSA roles it manages when you delete an EKS
  cluster. Refer to the [Upgrade Notes](#upgrade-notes-4.10.a) for the action required on existing EKS clusters.

### October 9, 2026 - Component Updates {#component-updates-2026-41}

<!-- COMPONENT UPDATES TICKET: DOC-3276 -->
<!-- RELEASE DATE: October 9, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE:  -->
<!-- RELEASE ARTIFACT STUDIO:  -->
<!-- RELEASE TERRAFORM VERSION: 0.30.3 -->

The following components have been updated for Palette version 4.10.25.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.30.3  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.30.3  |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3276. DO NOT DELETE. -->

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PAC-4794 -->

- Updated Kubernetes core and edge pack distributions across supported minor versions to include pause image
  enhancements and upgrade constraints.

<!-- https://spectrocloud.atlassian.net/browse/PAC-4830 -->

- Updated Kubernetes pack distributions with the latest maintenance releases and configuration improvements.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1156 -->

- Added support for deploying the `spectro-mgmt-plane` management chart on Amazon EKS 1.36 clusters.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PAC-4795 -->

- Fixed an issue in MetalLB 0.16.1 Helm packs where liveness and readiness probe ports could not be customized.

<!-- https://spectrocloud.atlassian.net/browse/PAC-4834 -->

- Fixed an issue in Piraeus where RWX (NFS) volumes remained unmountable on single-node clusters when creating multiple
  RWX persistent volume claims simultaneously.

<!-- END COMPONENT UPDATES BODY: DOC-3276. DO NOT DELETE. -->

#### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3276. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.9.2 |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.9.6 |
| <VersionedLink text="aws-efs" url="/integrations/packs/?pack=aws-efs" /> | `addon` | :white_check_mark: | :x: | 3.5.1 |
| <VersionedLink text="calico-network-policy" url="/integrations/packs/?pack=calico-network-policy" /> | `addon` | :white_check_mark: | :x: | 3.33.0 |
| <VersionedLink text="cni-aws-vpc-eks-helm" url="/integrations/packs/?pack=cni-aws-vpc-eks-helm" /> | `cni` | :white_check_mark: | :x: | 1.23.0 |
| <VersionedLink text="cni-aws-vpc-eks-helm" url="/integrations/packs/?pack=cni-aws-vpc-eks-helm" /> | `cni` | :white_check_mark: | :x: | 1.23.2 |
| <VersionedLink text="cni-calico" url="/integrations/packs/?pack=cni-calico" /> | `cni` | :white_check_mark: | :x: | 3.33.0 |
| <VersionedLink text="cni-calico-azure" url="/integrations/packs/?pack=cni-calico-azure" /> | `cni` | :white_check_mark: | :x: | 3.33.0 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.66.0-rev1 |
| <VersionedLink text="csi-aws-efs" url="/integrations/packs/?pack=csi-aws-efs" /> | `csi` | :white_check_mark: | :x: | 3.5.1 |
| <VersionedLink text="csi-azure" url="/integrations/packs/?pack=csi-azure" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.36.0 |
| <VersionedLink text="csi-longhorn" url="/integrations/packs/?pack=csi-longhorn" /> | `csi` | :white_check_mark: | :x: | 1.13.0 |
| <VersionedLink text="csi-longhorn-addon" url="/integrations/packs/?pack=csi-longhorn-addon" /> | `addon` | :white_check_mark: | :x: | 1.13.0 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.34.11 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.36.4 |
| <VersionedLink text="external-dns" url="/integrations/packs/?pack=external-dns" /> | `addon` | :white_check_mark: | :x: | 0.23.0 |
| <VersionedLink text="external-secrets-operator" url="/integrations/packs/?pack=external-secrets-operator" /> | `addon` | :white_check_mark: | :x: | 2.11.0 |
| <VersionedLink text="falco" url="/integrations/packs/?pack=falco" /> | `addon` | :white_check_mark: | :x: | 9.2.0 |
| <VersionedLink text="harbor" url="/integrations/packs/?pack=harbor" /> | `addon` | :white_check_mark: | :x: | 1.19.2-rev2 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.34.11 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.35.8 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.36.4 |
| <VersionedLink text="kubernetes" url="/integrations/packs/?pack=kubernetes" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.37.0 |
| <VersionedLink text="lb-metallb-helm" url="/integrations/packs/?pack=lb-metallb-helm" /> | `addon` | :white_check_mark: | :x: | 0.16.1-rev2 |
| <VersionedLink text="nvidia-gpu-operator-ai" url="/integrations/packs/?pack=nvidia-gpu-operator-ai" /> | `addon` | :white_check_mark: | :x: | 26.7.1 |
| <VersionedLink text="openobserve" url="/integrations/packs/?pack=openobserve" /> | `addon` | :white_check_mark: | :x: | 1.0.2 |
| <VersionedLink text="piraeus-operator" url="/integrations/packs/?pack=piraeus-operator" /> | `csi` | :white_check_mark: | :x: | 2.12.0 |
| <VersionedLink text="piraeus-operator-addon" url="/integrations/packs/?pack=piraeus-operator-addon" /> | `addon` | :white_check_mark: | :x: | 2.12.0 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 29.35.0 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 91.8.1 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 91.9.0 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 41.6.1 |
| <VersionedLink text="zot-registry" url="/integrations/packs/?pack=zot-registry" /> | `addon` | :white_check_mark: | :x: | 0.1.125 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3276. DO NOT DELETE. -->

## October 6, 2026 - Release 4.10.17-patch.5

The following component updates are applicable to this release:

- [October 16, 2026 - Component Updates](#component-updates-2026-42) <!-- omit in toc -->
- [October 23, 2026 - Component Updates](#component-updates-2026-43) <!-- omit in toc -->
- [October 30, 2026 - Component Updates](#component-updates-2026-44) <!-- omit in toc -->
- [November 6, 2026 - Component Updates](#component-updates-2026-45) <!-- omit in toc -->
- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3275 -->
<!-- PATCH RELEASE VERSION: 4.10.17-patch.5 -->
<!-- PATCH RELEASE CANDIDATES: PEM-12176 PEM-12175 PEM-12174 -->
<!-- DOC-3286 folded the earlier 4.10.17 security patches into this section: 4.10.17-patch.4 (DOC-3272), 4.10.17-patch.2 (DOC-3271), and 4.10.17-patch.1 (DOC-3263). -->

Palette 4.10.17-patch.5 is a cumulative security update for Palette 4.10.17. It includes every fix from the earlier
4.10.17 security patches, so upgrading to 4.10.17-patch.5 also applies those fixes. The patch suffix is a build sequence
number. It is not a severity rating or a count of fixes.

The following table lists the release date of each patch in this update.

| Version         | Release Date    |
| --------------- | --------------- |
| 4.10.17-patch.5 | October 6, 2026 |
| 4.10.17-patch.4 | October 3, 2026 |
| 4.10.17-patch.2 | October 2, 2026 |
| 4.10.17-patch.1 | October 1, 2026 |

### Breaking Changes {#breaking-changes-4-10-17-patch-5}

<!-- https://spectrocloud.atlassian.net/browse/PEM-12176 -->

- To improve security, virtual machine operations now also require permissions on the cluster that hosts the virtual
  machine. Viewing virtual machines and snapshots requires the `cluster.get` permission, and all other operations, such
  as starting, stopping, cloning, migrating, and creating snapshots, require the `cluster.update` permission
  (`virtualCluster.get` and `virtualCluster.update` for virtual clusters). Users assigned the Virtual Machine Power User
  or Virtual Machine User role together with the Cluster Viewer role can still view virtual machines but can no longer
  perform other operations on them. Assign these users the Cluster Editor role, or a custom role that includes
  `cluster.update`, in the cluster's project. Refer to
  [VM User Roles and Permissions](../vm-management/rbac/vm-roles-permissions.md) for more information.

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-12176 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12175 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12174 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12166 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12162 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12158 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12152 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12151 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-12137 -->

- Applied security fixes to improve the platform's security posture.

## September 25, 2026 - PaletteAI VM Launchpad 4.10.13 {#vm-launchpad-4.10.13}

<!-- VM LAUNCHPAD RELEASE NOTES TICKET: DOC-3241 -->

This release delivers version 4.10.13 of the PaletteAI VM Launchpad appliance, which runs on Palette 4.10.17.

### Features

<!-- https://spectrocloud.atlassian.net/browse/PVM-1016 -->
<!-- https://spectrocloud.atlassian.net/browse/PVM-1017 -->

- PaletteAI VM Launchpad now ships as high-availability appliance variants backed by either Piraeus/LINSTOR or Portworx
  storage. The Piraeus/LINSTOR variant is available in both FIPS and non-FIPS builds; the Portworx variant is available
  as non-FIPS only. Refer to [Install PaletteAI VM Launchpad](../vm-management/vm-launchpad/install.md) and
  [Storage](../vm-management/vm-launchpad/infrastructure/storage.md) for variant selection and storage configuration.

<!-- https://spectrocloud.atlassian.net/browse/PVM-852 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3234 -->

- The appliance UI now includes a **Force Stop** action for virtual machines. Use **Force Stop** to immediately power
  off a virtual machine whose guest operating system does not respond to a graceful **Stop**. Refer to
  [Manage Virtual Machines](../vm-management/vm-launchpad/virtual-machines/managing.md).

<!-- https://spectrocloud.atlassian.net/browse/PVM-787 -->

- PaletteAI VM Launchpad can now forward appliance metrics to Splunk, so you can retain metrics longer and view them in
  your own tooling. Refer to [Metrics and Logs](../vm-management/vm-launchpad/metrics-and-logs.md).

<!-- https://spectrocloud.atlassian.net/browse/PVM-779 -->

- The CDI upload proxy and KubeVirt export proxy are now exposed, so `virtctl image-upload` and virtual machine disk
  exports work through the appliance.

<!-- https://spectrocloud.atlassian.net/browse/PVM-327 -->

- The appliance now generates the OIDC client secrets for VMO, Headlamp, and the Keycloak admin account per appliance,
  instead of setting them through hidden profile variables.

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PVM-1101 -->

- The virtual machine resource configuration form now includes a **Memory Limits** field, corrects a misleading CPU
  request placeholder, and allows editing CPU and memory requests and limits on day 2.

<!-- https://spectrocloud.atlassian.net/browse/PVM-914 -->

- The Local UI installation wizard now includes a verify-password field for the VMO password.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1189 -->

- You can now set the Portworx activation ID from the appliance Local UI during Portworx storage setup. Refer to
  [Install PaletteAI VM Launchpad](../vm-management/vm-launchpad/install.md).

<!-- https://spectrocloud.atlassian.net/browse/PVM-1216 -->

- The ephemeral-storage warning banner can now be dismissed.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1187 -->

- The appliance now bundles Palette VMM version 4.10.x.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1093 -->

- All Helm hook workloads now run as non-root, with the exception of the privileged Multus cleanup job.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1094 -->

- The `spectro-kubectl` images have been rebuilt on Go 1.26.7 to address security vulnerabilities.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PVM-1159 -->

- Fixed an issue that caused the CDI upload proxy and KubeVirt export proxy ingress to unconditionally render a Traefik
  configuration, which broke the Nginx reference architecture. This affected VMO pack versions 4.10.2 through 4.10.6.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1122 -->

- Fixed an issue that caused failures when editing a virtual machine's CPU configuration.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1088 -->

- Fixed an issue that caused cloud-init `networkData` to be silently dropped. The appliance now sets
  `networkDataSecretRef` so the network configuration is applied.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1064 -->

- Fixed an issue that caused the virtual machine creation wizard to skip a network interface with `bootOrder=2` when
  UEFI, Secure Boot, and TPM were enabled.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1012 -->

- Fixed an issue that prevented Windows virtual machines using `windows.*` cluster preferences from scheduling on nodes
  that did not have Hyper-V enlightenment labels.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1199 -->

- Fixed an issue that prevented creating Windows virtual machines from a template.

<!-- https://spectrocloud.atlassian.net/browse/PVM-631 -->

- Fixed an issue that prevented `Sysprep` from running when the QEMU guest agent installation was enabled on Windows.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1033 -->

- Fixed an issue that caused golden images to build non-bootable disks, produce an invalid template, or ignore the EFI
  boot checkbox.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1079 -->

- Fixed an issue that caused the Golden Image Builder to mis-detect the guest operating system from the ISO filename.
  Refer to [Golden Images](../vm-management/vm-launchpad/virtual-machines/golden-images.md).

<!-- https://spectrocloud.atlassian.net/browse/PVM-687 -->

- Fixed an issue that caused DataVolumes to display `ImportScheduled` instead of `ImportInProgress` while an import was
  running.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1107 -->

- Fixed an issue that caused image upload in Direct mode to fail on MAAS and Edge clusters.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1194 -->

- Fixed an issue that caused registry (zot) images to disappear from the UI after a pod restart.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1081 -->

- Fixed an issue that caused the **Storage HA Not Available** banner to appear on clusters that do not use LINSTOR.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1171 -->

- Fixed an issue that caused some Traefik routes to be inaccessible.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1063 -->

- Fixed an issue that caused Headlamp SSO to land on a 404 `tenantApps` URL after Keycloak login through direct load
  balancer access.

<!-- https://spectrocloud.atlassian.net/browse/PVM-822 -->

- Fixed an issue that caused the Keycloak configure hook to extract the wrong client ID, which caused a
  `CrashLoopBackOff`.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1114 -->

- Fixed an issue that caused the namespace list to include namespaces a user could not access. VMO Manager now scopes
  the namespace list to the user's Kubernetes token.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1127 -->

- Fixed an issue that prevented cAdvisor metrics from reaching Victoria Metrics, which caused missing dashboard
  telemetry. This was a regression introduced in 4.9.16.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1075 -->

- Fixed an issue that caused the audit cleanup pod to error out.

<!-- https://spectrocloud.atlassian.net/browse/PVM-988 -->

- Fixed an issue that caused the **Resource Summary** to show usage against allocated resources instead of against
  cluster capacity.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1001 -->

- Fixed an issue that caused the **Total vCPUs** count to be miscalculated. The count now multiplies cores, sockets, and
  threads.

<!-- https://spectrocloud.atlassian.net/browse/PVM-994 -->

- Fixed an issue that caused the node CPU history chart to drop to false 0% values.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1002 -->

- Fixed an issue that caused the dashboard **Issues** count to apply an incorrect virtual machine status filter when
  selected.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1074 -->

- Fixed an issue that prevented dashboard widget changes from persisting in Palette mode.

<!-- https://spectrocloud.atlassian.net/browse/PVM-714 -->

- Fixed an issue that caused transitional states, such as `Stopping`, to be counted under **Provisioning**.

<!-- https://spectrocloud.atlassian.net/browse/PVM-989 -->

- Fixed an issue that caused edit modals to show a false unsaved-changes prompt when pressing Escape.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1102 -->

- Fixed an issue that caused incorrect breadcrumb labels and a stale **System** > **Storage** reference.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1080 -->

- Fixed an issue that prevented special characters and uppercase letters from pasting correctly in the VNC console.

## September 24, 2026 - Component Updates {#component-updates-2026-39}

<!-- COMPONENT UPDATES TICKET: DOC-3231 -->
<!-- RELEASE DATE: September 24, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE:  -->
<!-- RELEASE ARTIFACT STUDIO:  -->
<!-- RELEASE TERRAFORM VERSION: 0.30.2 -->

The following components have been updated for Palette version 4.10.16 - 4.10.17.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.30.2  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.30.2  |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3231. DO NOT DELETE. -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2438 -->

- Fixed an issue in the Spectro Cloud Terraform provider where concurrent resource reconciliation could leak the
  `ProjectUid` header across tenant and project scopes, leading to permission errors when managing mixed-scope
  resources.

<!-- END COMPONENT UPDATES BODY: DOC-3231. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3231. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="aws-efs" url="/integrations/packs/?pack=aws-efs" /> | `addon` | :white_check_mark: | :x: | 3.5.0 |
| <VersionedLink text="cert-manager" url="/integrations/packs/?pack=cert-manager" /> | `addon` | :white_check_mark: | :white_check_mark: | 1.21.2 |
| <VersionedLink text="cni-cilium-oss" url="/integrations/packs/?pack=cni-cilium-oss" /> | `cni` | :white_check_mark: | :x: | 1.20.2 |
| <VersionedLink text="csi-aws-efs" url="/integrations/packs/?pack=csi-aws-efs" /> | `csi` | :white_check_mark: | :x: | 3.5.0 |
| <VersionedLink text="csi-azure" url="/integrations/packs/?pack=csi-azure" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.35.0 |
| <VersionedLink text="edge-canonical" url="/integrations/packs/?pack=edge-canonical" /> | `k8s` | :white_check_mark: | :x: | 1.35.8 |
| <VersionedLink text="edge-k8s" url="/integrations/packs/?pack=edge-k8s" /> | `k8s` | :white_check_mark: | :white_check_mark: | 1.35.8 |
| <VersionedLink text="flux-cd" url="/integrations/packs/?pack=flux-cd" /> | `addon` | :white_check_mark: | :x: | 2.19.1 |
| <VersionedLink text="kyverno" url="/integrations/packs/?pack=kyverno" /> | `addon` | :white_check_mark: | :x: | 1.19.1 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 29.31.1 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 91.4.1 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 41.6.0 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3231. DO NOT DELETE. -->

## September 18, 2026 - Component Updates {#component-updates-2026-38}

<!-- COMPONENT UPDATES TICKET: DOC-3215 -->
<!-- RELEASE DATE: September 18, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: 4.10.17 -->
<!-- RELEASE ARTIFACT STUDIO: 4.10.4 -->
<!-- RELEASE TERRAFORM VERSION: 0.30.1 -->

The following components have been updated for Palette versions 4.10.16 - 4.10.17 and 4.9.51 - 4.10.17.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Artifact Studio](../downloads/artifact-studio.md)                                                                | 4.10.4  |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.30.1  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.30.1  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.10.17 |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.10.17 |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3215. DO NOT DELETE. -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1061 -->

- Palette now blocks access to production SaaS, Artifact Studio, and product downloads from comprehensively sanctioned
  jurisdictions at the network edge, to meet export control compliance requirements.

<!-- END COMPONENT UPDATES BODY: DOC-3215. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3215. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.9.1 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.66.0 |
| <VersionedLink text="csi-longhorn" url="/integrations/packs/?pack=csi-longhorn" /> | `csi` | :white_check_mark: | :x: | 1.12.1 |
| <VersionedLink text="csi-longhorn-addon" url="/integrations/packs/?pack=csi-longhorn-addon" /> | `addon` | :white_check_mark: | :x: | 1.12.1 |
| <VersionedLink text="csi-portworx-generic" url="/integrations/packs/?pack=csi-portworx-generic" /> | `csi` | :white_check_mark: | :x: | 3.7.0 |
| <VersionedLink text="external-dns" url="/integrations/packs/?pack=external-dns" /> | `addon` | :white_check_mark: | :x: | 0.22.0 |
| <VersionedLink text="kgateway" url="/integrations/packs/?pack=kgateway" /> | `addon` | :x: | :white_check_mark: | 2.2.2 |
| <VersionedLink text="portworx-add-on" url="/integrations/packs/?pack=portworx-add-on" /> | `csi` | :white_check_mark: | :x: | 3.7.0 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 29.30.0 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 91.4.0 |
| <VersionedLink text="reloader" url="/integrations/packs/?pack=reloader" /> | `addon` | :white_check_mark: | :x: | 1.4.22 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3215. DO NOT DELETE. -->

## September 17, 2026 - Release 4.10.17

The following component updates are applicable to this release:

- [September 18, 2026 - Component Updates](#component-updates-2026-38) <!-- omit in toc -->
- [September 24, 2026 - Component Updates](#component-updates-2026-39) <!-- omit in toc -->
- [October 16, 2026 - Component Updates](#component-updates-2026-42) <!-- omit in toc -->
- [October 23, 2026 - Component Updates](#component-updates-2026-43) <!-- omit in toc -->
- [October 30, 2026 - Component Updates](#component-updates-2026-44) <!-- omit in toc -->
- [November 6, 2026 - Component Updates](#component-updates-2026-45) <!-- omit in toc -->
- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3224 -->
<!-- PATCH RELEASE VERSION: 4.10.17 -->
<!-- PATCH RELEASE CANDIDATES: OPS-11308 PCOM-1071 PLT-2408 PLT-2409 -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PLT-2408 -->

- Added FIPS provider images to the content bundle when building content with the `--fips` flag in Palette CLI.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/OPS-11308 -->

- Fixed an issue where mixed compression formats in `spectro-ui` container image manifests caused unpack failures in
  containerd.

<!-- https://spectrocloud.atlassian.net/browse/PCOM-1071 -->

- Fixed an issue where airgapped Enterprise Cluster installations failed to pull cert-manager images because the
  generated manifest referenced the upstream registry and an unpublished image tag instead of the local registry.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2409 -->

- Fixed an issue that caused the Palette CLI shell completion command to fail.

### Automation

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.10.17 Palette release is
4.10.4. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

## September 11, 2026 - Component Updates {#component-updates-2026-37}

<!-- COMPONENT UPDATES TICKET: DOC-3191 -->
<!-- RELEASE DATE: September 11, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: 4.10.14 -->
<!-- RELEASE ARTIFACT STUDIO:  -->
<!-- RELEASE TERRAFORM VERSION: 0.30.1 -->

The following components have been updated for Palette version 4.10.13 - 4.10.16.

| Component                                                                                                         | Version |
| ----------------------------------------------------------------------------------------------------------------- | ------- |
| [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) | 0.30.1  |
| [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) | 0.30.1  |
| [Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md)             | 4.10.14 |
| [VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md)                    | 4.10.14 |

<!-- BEGIN COMPONENT UPDATES BODY: DOC-3191. DO NOT DELETE. -->

### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PAC-4686 -->

- Added support for deploying the NVIDIA GPU operator in airgapped Edge clusters using provider images with
  pre-installed NVIDIA drivers.

<!-- https://spectrocloud.atlassian.net/browse/PAC-4179 -->

- Deprecated Portworx pack versions 3.3 and older to align with upstream vendor support lifecycle policies.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2355 -->

- Made `admin_kube_config` reads during cluster `Read()` operations conditional, gracefully handling 403 forbidden
  responses when users lack download permissions.

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PAC-4497 -->

- Fixed an issue in the Harbor pack where Palette-managed projects were created as public without a configuration
  setting to set them to private.

<!-- https://spectrocloud.atlassian.net/browse/PLT-1970 -->

- Fixed an issue where running the Palette CLI shell completion command failed if the user had not first executed
`palette login`.
<!-- END COMPONENT UPDATES BODY: DOC-3191. DO NOT DELETE. -->

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3191. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.8.2 |
| <VersionedLink text="cni-antrea" url="/integrations/packs/?pack=cni-antrea" /> | `cni` | :white_check_mark: | :x: | 2.7.0 |
| <VersionedLink text="cni-calico" url="/integrations/packs/?pack=cni-calico" /> | `cni` | :white_check_mark: | :white_check_mark: | 3.32.2 |
| <VersionedLink text="cni-calico-azure" url="/integrations/packs/?pack=cni-calico-azure" /> | `cni` | :white_check_mark: | :white_check_mark: | 3.32.2 |
| <VersionedLink text="cni-cilium-oss" url="/integrations/packs/?pack=cni-cilium-oss" /> | `cni` | :white_check_mark: | :x: | 1.20.1 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.65.0 |
| <VersionedLink text="external-secrets-operator" url="/integrations/packs/?pack=external-secrets-operator" /> | `addon` | :white_check_mark: | :x: | 2.10.0 |
| <VersionedLink text="prometheus-agent" url="/integrations/packs/?pack=prometheus-agent" /> | `addon` | :white_check_mark: | :x: | 29.27.2 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 90.0.0 |
| <VersionedLink text="tigera-operator" url="/integrations/packs/?pack=tigera-operator" /> | `cni` | :white_check_mark: | :x: | 3.32.2 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 41.5.0 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3191. DO NOT DELETE. -->

## September 10, 2026 - Release 4.10.16

The following component updates are applicable to this release:

- [September 11, 2026 - Component Updates](#component-updates-2026-37) <!-- omit in toc -->
- [September 18, 2026 - Component Updates](#component-updates-2026-38) <!-- omit in toc -->
- [September 24, 2026 - Component Updates](#component-updates-2026-39) <!-- omit in toc -->
- [October 16, 2026 - Component Updates](#component-updates-2026-42) <!-- omit in toc -->
- [October 23, 2026 - Component Updates](#component-updates-2026-43) <!-- omit in toc -->
- [October 30, 2026 - Component Updates](#component-updates-2026-44) <!-- omit in toc -->
- [November 6, 2026 - Component Updates](#component-updates-2026-45) <!-- omit in toc -->
- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3205 -->
<!-- PATCH RELEASE VERSION: 4.10.16 -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-9345 -->

- Fixed an issue where `stylus-operator` did not retry the registry connection when the `zot-secret` appeared late,
  which left pack images missing from Zot.

<!-- https://spectrocloud.atlassian.net/browse/PE-9378 -->

- Fixed an issue where Edge Kubernetes upgrades to version 1.33.5 stalled following a hostname-validation reboot due to
  x509 certificate verification failures during Stylus pack download and edge login.

<!-- https://spectrocloud.atlassian.net/browse/PE-9382 -->

- Fixed an issue on two-node Edge clusters where PostgreSQL failed to start after a provider image swap, because the TLS
  key pair paths were split across persistent and ephemeral storage.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11869 -->

- Fixed an issue where Private Cloud Gateway (PCG) migrations did not transfer IP pool ownership.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7543 -->

- Fixed an issue where Ally upgrades retriggered on-boot operating system patching drains across nodes, causing nodes
  with failed drains to remain cordoned indefinitely.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11890 -->

- Fixed an issue during vSphere Private Cloud Gateway (PCG) migrations where the cloud account's overlord UID was not
  transferred, preventing migrated clusters from being deleted.

<!-- https://spectrocloud.atlassian.net/browse/PE-9367 -->

- Fixed an issue where two-node cluster creation deadlocked permanently when the API VIP was unavailable due to nodes
  mutually fencing each other and evicting kube-vip.

### Edge

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.16 Palette release is 4.10.4.

:::

## September 8, 2026 - Release 4.10.14

The following component updates are applicable to this release:

- [September 11, 2026 - Component Updates](#component-updates-2026-37) <!-- omit in toc -->
- [September 18, 2026 - Component Updates](#component-updates-2026-38) <!-- omit in toc -->
- [October 16, 2026 - Component Updates](#component-updates-2026-42) <!-- omit in toc -->
- [October 23, 2026 - Component Updates](#component-updates-2026-43) <!-- omit in toc -->
- [October 30, 2026 - Component Updates](#component-updates-2026-44) <!-- omit in toc -->
- [November 6, 2026 - Component Updates](#component-updates-2026-45) <!-- omit in toc -->
- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- PATCH RELEASE TICKET: DOC-3193 -->
<!-- PATCH RELEASE VERSION: 4.10.14 -->

### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-11942 -->

- Fixed an issue where some OIDC sign-ins failed with an `OidcRedirectUriNotAllowed` error. This affected
  `kubectl oidc-login` authentication from headless hosts and access to the Virtual Machine Orchestrator (VMO) console.

## September 6, 2026 - Release 4.10.13 {#release-notes-4.10.0}

The following component updates are applicable to this release:

- [September 11, 2026 - Component Updates](#component-updates-2026-37) <!-- omit in toc -->
- [September 18, 2026 - Component Updates](#component-updates-2026-38) <!-- omit in toc -->
- [October 16, 2026 - Component Updates](#component-updates-2026-42) <!-- omit in toc -->
- [October 23, 2026 - Component Updates](#component-updates-2026-43) <!-- omit in toc -->
- [October 30, 2026 - Component Updates](#component-updates-2026-44) <!-- omit in toc -->
- [November 6, 2026 - Component Updates](#component-updates-2026-45) <!-- omit in toc -->
- [November 20, 2026 - Component Updates](#component-updates-2026-47) <!-- omit in toc -->
- [November 27, 2026 - Component Updates](#component-updates-2026-48) <!-- omit in toc -->

<!-- COMPONENT UPDATES TICKET: DOC-3171 -->
<!-- RELEASE DATE: September 6, 2026 -->
<!-- RELEASE MANAGEMENT APPLIANCE: NA -->
<!-- RELEASE ARTIFACT STUDIO: NA -->
<!-- RELEASE TERRAFORM VERSION: 0.30.0 -->

### Security Notices

- Review the [Security Bulletins](../security-bulletins/reports/reports.mdx) page for the latest security advisories.

### Palette Enterprise {#palette-enterprise-4.10.0}

#### Breaking Changes {#breaking-changes-4.10.0}

<!-- https://spectrocloud.atlassian.net/browse/PEM-11143 -->

- Palette now validates user-supplied cluster profile and app profile versions against the
  [Semantic Versioning](https://semver.org) specification when a profile is created or updated through the Palette UI,
  API, Terraform provider, or Crossplane provider. Values such as `1.2.3` and `1.2.3-rc.1` are accepted; values such as
  `2.2.2.develop` or `V0.0.1` that earlier releases accepted are now rejected whenever a version is set (on create, on
  clone, when creating a new profile version, or when changing the version of an existing profile). Existing profiles
  carrying a malformed version continue to function, and no pre-upgrade or post-upgrade action is required. If you
  update a profile's version to a valid value, later attempts to set a malformed value on that profile fail, including
  reverting to the original value. These new requirements do not apply to external registry and chart tags, including
  Zarf UDS tags. For the accepted format, refer to
  [Version a Cluster Profile](../profiles/cluster-profiles/modify-cluster-profiles/version-cluster-profile.md) and
  [Version an App Profile](../profiles/app-profiles/modify-app-profiles/version-app-profile.md).

<!-- https://spectrocloud.atlassian.net/browse/PEM-11430 -->

- The OCI Helm registry validation endpoint now returns an error code that reflects the actual failure. Previously, any
  validation failure (including request timeouts, DNS failures, and TLS errors) returned `InvalidRegistryCredentials`.
  Timeout and cancellation failures now return a timeout error, connectivity failures return an unreachable error, and
  `InvalidRegistryCredentials` is reserved for authentication failures. Existing registries and credentials are
  unaffected, and no pre-upgrade or post-upgrade action is required. If you have automation that treats
  `InvalidRegistryCredentials` as the catch-all validation failure, narrow it to authentication failures and handle
  timeout and connectivity errors with a retry instead. Refer to
  [Registries](../registries-and-packs/registries/registries.md) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11127 -->

- Palette removes the deprecated `GET /v1/projects` endpoint. Use `POST /v1/dashboard/projects` instead, which supports
  the filtering and sorting that the removed endpoint lacked. Update any automation, script, or integration that calls
  `GET /v1/projects` before you upgrade, because those calls fail after the upgrade.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11633 -->

- Creating or updating a registry now requires a non-empty `metadata.name`. Palette validates the field at the API layer
  and rejects a missing or empty name with an HTTP 400 response that identifies `metadata.name`. Earlier releases
  performed no field-level check, so you could create a registry with an empty name, and only the uniqueness constraint
  on the tenant and name pair rejected it later, which surfaced as a misleading duplicate-name error. The validation
  applies to pack, Helm, basic OCI, and ECR OCI registries. Existing registries are unaffected, and no pre-upgrade or
  post-upgrade action is required. Update any automation or Terraform configuration that templates a registry payload
  and might pass an unset name. Refer to [Registries](../registries-and-packs/registries/registries.md) for more
  information.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11534 -->

- Updating an OCI registry that uses the Helm or Zarf provider no longer accepts a change to the synchronization
  setting. Palette treats synchronization as a create-only setting for these registries, and the Palette UI does not
  offer the toggle after creation. The update API accepted the change and returned success without applying it. The API
  now rejects the request with an HTTP 400 response and the message
  `Registry synchronization setting cannot be changed after the registry is created`. This applies to both basic and ECR
  OCI registries. If you manage registries with the Terraform provider, remove any change to `is_synchronization` on an
  existing `spectrocloud_registry_oci` resource. Such a change previously produced persistent `terraform plan` drift,
  because each apply reported success without taking effect. Refer to
  [Registries](../registries-and-packs/registries/registries.md) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11675 -->

- The Edge host search API, `POST /v1/dashboard/edgehosts/search`, now has its own sort field contract. The accepted
  sort fields are `name`, `state`, `healthState`, `creationTimestamp`, and `lastModifiedTimestamp`. Palette removes the
  `environment`, `clusterName`, and `clusterState` fields, which do not apply to Edge hosts. A request that sorts on one
  of the removed fields now returns an HTTP 422 response instead of an HTTP 500 response. Sorting on `healthState` was
  advertised in earlier releases but did not return results, and now works. Remove the unsupported fields from any
  automation or integration that sorts Edge host search results.

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PCP-7210 -->

- Apache CloudStack support is now generally available. Palette removes the **ApacheCloudStack** feature flag and
  enables Apache CloudStack for all tenants. You can deploy and manage Kubernetes clusters in your Apache CloudStack
  environment through a Private Cloud Gateway (PCG). Refer to
  [Apache CloudStack](../clusters/data-center/cloudstack/cloudstack.md) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PCP-6899 -->

- Canonical Kubernetes (CK8s) clusters on MAAS now support SSH key management. You can configure **SSH Keys** on the
  cluster's cloud configuration during cluster creation and on Day-2 through the Palette UI, API, Terraform provider,
  and Crossplane provider, on both Palette and Palette VerteX. Palette injects the keys into the `spectro` user's
  `~/.ssh/authorized_keys` on every control plane and worker node, and preserves any users that MAAS or the machine
  image already configured. Changing the keys on a deployed CK8s cluster repaves the cluster nodes. Refer to
  [SSH Keys on MAAS Cluster Nodes](../clusters/data-center/maas/architecture.md#ssh-keys-on-maas-cluster-nodes) for more
  information.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7063 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-7380 -->

- You can now use dynamic credentials when backing up edge-native, AKS, vSphere, and other non-AWS clusters to AWS S3,
  which allows you to authenticate backups without storing long-lived static keys. Previously, only AWS IaaS and EKS
  clusters supported dynamic credentials. Refer to
  [Add Backup Location using Dynamic Credentials](../clusters/cluster-management/backup-restore/add-backup-location-dynamic.md)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7083 -->

- Canonical Kubernetes (CK8s) clusters on MAAS now support Network Time Protocol (NTP) server configuration. You can
  configure **NTP Servers** on the cluster's cloud configuration during cluster creation and on Day-2 through the
  Palette UI, API, Terraform provider, and Crossplane provider, on both Palette and Palette VerteX. The servers you
  specify replace the NTP configuration that MAAS provides to each control plane and worker node. Changing the servers
  on a deployed CK8s cluster repaves the cluster nodes. Refer to
  [NTP Servers on MAAS Cluster Nodes](../clusters/data-center/maas/architecture.md#ntp-servers-on-maas-cluster-nodes)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PCP-6414 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-7118 -->

- Palette now supports the option to skip worker node upgrades on
  [Azure IaaS](../clusters/public-cloud/azure/create-azure-cluster.md),
  [GCP IaaS](../clusters/public-cloud/gcp/create-gcp-iaas-cluster.md), and
  [Apache CloudStack](../clusters/data-center/cloudstack/create-manage-cloudstack-clusters.md) clusters. For example, if
  you have worker pools running critical databases or real-time processing services, you can enable this option to
  maintain service continuity during control plane upgrades, then schedule
  [worker node updates](../clusters/cluster-management/cluster-updates.md#trigger-worker-node-upgrade) during planned
  maintenance windows.

  The version difference between the control plane and worker nodes must not exceed the
  [N-3 minor version skew supported by Kubernetes](https://kubernetes.io/releases/version-skew-policy/). Palette
  enforces this during cluster profile updates and blocks you from updating if you attempt to exceed the N-3 threshold.

<!-- https://spectrocloud.atlassian.net/browse/PEM-10822 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-11336 -->

- You can now view whether the image pull secret that is specified during install has propagated properly to all
  clusters. Clusters cannot pull security-hardened images from Spectro Cloud's OCI registries until they have the pull
  secret. Refer to
  [Monitor Propagation of the Image Pull Secret](../enterprise-version/system-management/configure-image-pull-secret.md#monitor-propagation)
  for more information.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-11115 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-11712 -->

- The **Host LXD-based control planes** and **Use LXD VMs** toggles in cluster and node configuration now display a
  tooltip clarifying that LXD-based VMs on MAAS are supported only with Palette eXtended Kubernetes clusters. Enabling
  LXD with other Kubernetes distributions results in deployment failures.

<!-- https://spectrocloud.atlassian.net/browse/PEM-7720 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-11711 -->

- Headlamp, the modern replacement for the deprecated Kubernetes Dashboard, is now available on imported clusters as
  well as Palette-managed clusters.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7364 -->

- Palette now updates IAM roles in AWS when the `irsaRoles` parameter of the EKS pack is updated. Previously, specified
  IAM roles were created in AWS, but not updated when the `irsaRoles` field changed. Edits to `irsaRoles` in the cluster
  profile take effect on the next reconcile. For example, policies are attached and detached, service account changes
  update the trust policy, and removing an entry deletes the underlying IAM role. When you delete an EKS cluster,
  Palette deletes every IRSA role that it manages for that cluster.

  If you have existing EKS clusters that use the `irsaRoles` field, you should add the `iam:ListRolePolicies` action to
  the **PaletteControllersEKSPolicy** AWS IAM policy so that Palette can fully manage the lifecycle of the roles.

<!-- https://spectrocloud.atlassian.net/browse/PCP-6720 -->

- The cert-manager chart deployed with the Palette management plane has been upgraded from version 1.14 to version
  1.20.2.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PEM-11657 -->

- Fixed an issue where using the Palette UI to open and save a
  [cluster profile](../profiles/cluster-profiles/cluster-profiles.md) created with the API or Terraform could reorder
  its packs, surfacing as unexpected `terraform plan` drift for profiles managed as code.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7288 -->

- Fixed an issue that caused the `import-presetup-logs` ConfigMap to grow without limit each time the setup job for
  [importing a cluster](../clusters/imported-clusters/cluster-import.md) ran. The ConfigMap eventually exceeded the
  maximum request size, causing `request is too large` errors and leaving the management plane API server unresponsive.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7388 -->
<!-- https://spectrocloud.atlassian.net/browse/PCP-7404 -->

- Fixed an issue that caused the `palette-webhook` deployment to stall with a pod stuck in `Pending` and the deployment
  reporting `ProgressDeadlineExceeded` on [Amazon EKS clusters](../clusters/public-cloud/aws/eks.md) with three or fewer
  nodes. The stall occurred both when a Palette agent upgrade updated the webhook and after a cluster pivot.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7405 -->

- Fixed an issue that caused the CoreDNS deployment in the `kube-system` namespace to be replaced with a virtual cluster
  CoreDNS configuration on [MAAS clusters](../clusters/data-center/maas/maas.md) that host virtual clusters. Cluster DNS
  resolution failed and the cluster reported an unknown status in Palette.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11049 -->

- Fixed an issue that prevented the Palette UI from updating when all tags were removed from a
  [cluster profile](../profiles/cluster-profiles/cluster-profiles.md). The removed tags continued to display until the
  browser was refreshed.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11520 -->

- Fixed an issue that caused intermittent `504 Gateway Timeout` responses when attaching
  [cluster profiles](../profiles/cluster-profiles/cluster-profiles.md) to a cluster through the
  `PUT /v1/spectroclusters/{uid}/profiles` API while that cluster was actively reporting its status. Attaching several
  profiles to the same cluster in quick succession was the most common trigger.

<!-- https://spectrocloud.atlassian.net/browse/PCP-4655 -->

- Fixed an issue that caused multi-line error messages to appear truncated in a cluster's **Events** tab, so an event
  showed only `"Reconciler error" err=<` without the failure description that followed it. The complete message is now
  recorded as a single event. Only error-level events were affected.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7401 -->

- Fixed an issue that caused changing a cluster-level tag on a healthy
  [Amazon EKS cluster](../clusters/public-cloud/aws/eks.md) to emit a `ClusterUpgradeTriggered` event and replace every
  node in the cluster's worker node pools. Pipelines that update tag values on each run, such as compliance tagging,
  could therefore repave nodes repeatedly. Changing tags directly on a worker node pool still replaces that pool's
  nodes.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7524 -->

- Fixed an issue that caused sustained high CPU usage by the Palette management plane. The management plane repeatedly
  reconciled packs whose configuration had not changed, consuming approximately 1.3 vCPU per affected cluster
  continuously. Cluster provisioning and pack functionality were not affected.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7236 -->

- Fixed an issue where [OS patching](../clusters/cluster-management/os-patching.md) on Ubuntu cluster nodes could leave
  a node in `Ready,SchedulingDisabled` and unable to accept workloads, and could prevent scheduled patches from running.
  Palette now requires OS patch schedules to run no more frequently than hourly.

<!-- https://spectrocloud.atlassian.net/browse/PCP-7245 -->

- Fixed an issue that caused the [cert-manager](../clusters/cluster-management/cert-manager-addon.md) add-on pack to
  fail with `ChartInstallFailed` when the pack enabled Gateway API support before the Gateway API custom resource
  definitions existed on the cluster. Palette now applies the setting once those definitions are available.

#### Deprecations and Removals

<!-- https://spectrocloud.atlassian.net/browse/PPD-1570 -->

- K3s is deprecated as a Palette Virtual Cluster distribution and will be removed in a future Palette release. K3s was
  deprecated in Palette 4.8.0, when the cluster group distribution selector in the Palette UI began marking K3s as
  deprecated and moved the Kubernetes distribution to the top of the list. Existing virtual clusters that use K3s
  continue to run. Use the Kubernetes distribution when you create new cluster groups and virtual clusters. Refer to
  [Palette Virtual Clusters](../clusters/palette-virtual-clusters/palette-virtual-clusters.md) for more information.

### Edge

<!-- release-notes-edge-callout-4.10.0-start -->

:::info

The [CanvOS](https://github.com/spectrocloud/CanvOS) version corresponding to the 4.10.13 Palette release is 4.10.3.

:::

<!-- release-notes-edge-callout-4.10.0-end -->

#### Breaking Changes {#breaking-changes-edge-4.10.0}

<!-- https://spectrocloud.atlassian.net/browse/PE-9208 -->

- The Palette agent now applies a fixed 45-minute time limit to each attempt to download and extract the provider image
  on an Edge host. The agent does not resume partial downloads, so each new attempt starts from the beginning. On
  connections with limited bandwidth, attempts can repeatedly reach the limit, which leaves the cluster in the
  **Provisioning** state or prevents the agent upgrade from completing. If your Edge hosts have limited bandwidth, make
  the provider image available on the host instead of downloading it. For the symptoms and steps, refer to the
  [provider image download times out](../troubleshooting/edge/edge.md#scenario---provider-image-download-times-out-on-slow-network-connections)
  troubleshooting scenario.

#### Upgrade Notes {#upgrade-notes-edge-4.10.0}

<!-- https://spectrocloud.atlassian.net/browse/PE-9328 -->

- Upgrade the <VersionedLink text="Longhorn CSI" url="/integrations/packs/?pack=csi-longhorn" /> pack to `1.12.0` if
  your Edge clusters run Linux kernel 6.19 or later, including Hadron `7.1.3` and Ubuntu `7.0.0-generic`. Because of a
  [known issue](./known-issues.md) on these kernels, shared Read-Write-Many (RWX) volumes served by Longhorn CSI
  versions `1.8.x` through `1.11.2`, or by the Piraeus RWX driver, can fail to open with a remote I/O error. For the
  affected combinations, symptoms, and a node-level workaround, refer to the
  [shared volumes fail on kernel 7.x](../troubleshooting/edge/edge.md#scenario---shared-volumes-fail-on-kernel-7x-due-to-nfsv41-directory-delegations)
  troubleshooting scenario.

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PE-8679 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9264 -->

- Locally managed Edge clusters in an airgapped environment that use Palette eXtended Kubernetes Edge (PXK-E) or
  Canonical Kubernetes now support decoupled control plane and worker node upgrades. Enable the **Skip worker node
  update (Optional)** toggle on a worker pool in Local UI to hold that pool at its current Kubernetes version while the
  control plane advances, up to the Kubernetes N-3 minor version skew. This reduces how many times worker nodes repave
  when crossing several Kubernetes minor versions. Scale-up on a pool with the toggle enabled is rejected, and disabling
  the toggle repaves the pool to the control plane version. Refer to
  [Decoupled Control Plane and Worker Node Upgrades](../clusters/edge/cluster-management/upgrade-behavior.md#decoupled-control-plane-and-worker-node-upgrades)
  for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-9097 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9267 -->

- Airgap content bundle uploads to Edge hosts are now chunked, resumable, and parallel by default. The Palette CLI
  splits the bundle into chunks and transfers them over multiple connections, which shortens upload times for large
  bundles on links with a high bandwidth-delay product, and verifies each chunk with SHA-256. An interrupted upload
  resumes from the chunks the Edge host already holds instead of restarting. You can also stream a bundle straight from
  a signed object store URL with the new `--src-url` flag rather than staging a local copy. The earlier single-stream
  upload remains available with `--legacy`, and the CLI falls back to it automatically against Edge hosts that predate
  chunked upload support. Refer to
  [Upload Content Bundle](../clusters/edge/local-ui/cluster-management/upload-content-bundle.md) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PE-8314 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-8648 -->

- Edge clusters in appliance mode can now use systemd extensions to deliver Kubernetes and Palette Agent binaries at
  runtime, instead of embedding those binaries in the provider image. This feature is a Technical Preview. This applies
  in both connected and airgapped environments. On operating systems running systemd version 255 or later, provider
  images built with CanvOS 4.10.x exclude the binaries by default, and Stylus (Palette Edge node agent) 4.10.x delivers
  them through systemd extensions. Set `system.uri: NA` in the BYOOS pack for standard upgrades. Unified Kernel Image
  (UKI) deployments do not support systemd extensions and continue to receive these binaries embedded in the provider
  image. Refer to
  [Deliver Kubernetes and Agent Binaries via systemd Extensions](../clusters/edge/edgeforge-workflow/palette-canvos/build-provider-images/systemd-extensions.md)
  for build and upgrade guidance.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PE-9110 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9268 -->

- The Custom UI appliance install wizard now renders a specific inline error at any field whose value is invalid.
  Sections that contain an invalid field display an "invalid" badge on the section title, and the step counter reads as
  "X of Y complete."

<!-- https://spectrocloud.atlassian.net/browse/PE-8787 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9265 -->

- Edge workflows have been updated to Kairos v4.1.2 with `kairos-init` v0.16.x. Day-1 and Day-2 upgrades from earlier
  Kairos builds are supported.

<!-- https://spectrocloud.atlassian.net/browse/PE-8675 -->

- The Palette TUI landing page now signposts initial user setup. When no login user exists on the Edge host, the landing
  page displays the yellow warning **Setup required: press F2 to create login user for ssh and LocalUI**, and the footer
  reads **`<F2> Create login`** instead of **`<F2> Customize`**. Both revert automatically once a login user is created.
  Previously, the landing page did not indicate that a user account was missing, so the F2 shortcut for creating the
  initial login was not discoverable. Refer to
  [Initial Edge Host Configuration with Palette TUI](../clusters/edge/site-deployment/site-installation/initial-setup.md)
  for more information.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PE-8891 -->

- Fixed an issue that prevented digest-pinned application images from being redirected to the
  [local registry](../clusters/edge/site-deployment/deploy-custom-registries/local-registry.md) on airgapped Edge
  clusters. Pods that referenced an image by digest rather than by tag attempted to pull from the upstream registry and
  remained in `ImagePullBackOff`.

<!-- https://spectrocloud.atlassian.net/browse/PE-9033 -->

- Fixed an issue that caused packs whose name contains a forward slash, such as Helm OCI packs sourced from a private
  registry, to fail to download on Edge hosts with `failed to rename pack: no such file or directory` errors.

<!-- https://spectrocloud.atlassian.net/browse/PE-9143 -->

- Fixed an issue that caused NTP servers entered in the
  [Palette TUI](../clusters/edge/site-deployment/site-installation/initial-setup.md) as a comma-separated list without a
  space, such as `10.10.180.0,10.10.180.1`, to generate an invalid time synchronization configuration. Both
  comma-separated and comma-and-space-separated lists are now accepted.

<!-- https://spectrocloud.atlassian.net/browse/PEM-11463 -->

- Fixed an issue that prevented [remote shell](../clusters/edge/cluster-management/remote-shell.md) access to an Edge
  host from being automatically disabled after 24 hours of inactivity. If the service handling remote shell sessions
  restarted unexpectedly, the Edge host remained enabled for remote shell indefinitely, leaving the tunnel and its
  temporary user credentials active.

<!-- https://spectrocloud.atlassian.net/browse/PE-9316 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9351 -->

- Fixed an issue that prevented the NTP servers configured on an Edge host through the
  [Palette TUI](../clusters/edge/site-deployment/site-installation/initial-setup.md) from being visible in Local UI. The
  Edge host overview page now lists them in an **NTP Servers** field.

<!-- https://spectrocloud.atlassian.net/browse/PE-9302 -->

- Fixed an issue that left a [two-node Edge cluster](../clusters/edge/architecture/two-node.md) without a Kubernetes API
  server after the loss of the leader node. The surviving node did not complete its promotion, so the cluster virtual IP
  served no traffic. Loss of the follower node was unaffected.

<!-- https://spectrocloud.atlassian.net/browse/PE-9348 -->

- Fixed an issue that could place the Kubernetes datastore of a
  [two-node Edge cluster](../clusters/edge/architecture/two-node.md) on ephemeral rather than persistent storage. Data
  written since the last persistent snapshot was lost on reboot, and the node could not be promoted during failover.

<!-- https://spectrocloud.atlassian.net/browse/PE-9388 -->

- Fixed an issue that prevented leader promotion from completing on a connected-mode
  [two-node Edge cluster](../clusters/edge/architecture/two-node.md) while Palette was unreachable, leaving the local
  control plane unavailable until connectivity was restored. Promotion now completes without Palette connectivity.

### VerteX

#### Features

<!-- https://spectrocloud.atlassian.net/browse/PPD-1597 -->
<!-- https://spectrocloud.atlassian.net/browse/PPD-1615 -->

- FIPS-compiled vCluster is now available, letting strict-FIPS tenants provision virtual clusters using FIPS 140-3
  approved cryptography. The FIPS-compiled pack is automatically selected when deploying virtual clusters on VerteX.

- Includes all Palette features, improvements, breaking changes, and deprecations in this release. Refer to the
  [Palette section](#palette-enterprise-4.10.0) for more details.

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PEM-11361 -->
<!-- https://spectrocloud.atlassian.net/browse/PEM-11714 -->

- Palette VerteX now invalidates all active JWTs for a session when a user logs out or changes their password.
  Previously, tokens remained valid after logout and could be reused.

### Virtual Machine Orchestrator (VMO)

#### VMO Pack

##### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PVM-811 -->

- Fixed an issue that caused the CA certificate help text in the **Certificate validation** step of the
  [Create Provider](../vm-management/vm-migration-assistant/create-source-providers.md) wizard to refer to the OpenShift
  API endpoint for every provider type, including VMware vSphere.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1051 -->

- Fixed an issue that caused uploading a [golden image](../vm-management/vm-launchpad/virtual-machines/golden-images.md)
  to fail with a **Certificate Trust Required** prompt that contained no URL, leaving no way to accept the certificate
  and complete the upload. This occurred when the upload was proxied through Palette because the cluster had no direct
  upload URL available. The upload pages now display a notice before an upload begins, and a proxied upload that fails
  states that direct upload access has to be enabled on the VMO pack.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1007 -->

- Fixed an issue that caused hotplug disk attachments to stall on Portworx-backed clusters. The `DataVolume` for the
  hotplug disk previously remained in `ImportScheduled` when other virtual machines in the same cluster used only
  container disks. Hotplug attachment now proceeds correctly in this scenario.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1053 -->

- Clarified access control for the **KubeVirt Configuration** page. The page is available only to users who hold
  cluster-admin privileges and who authenticate through OIDC. Refer to
  [KubeVirt Configuration](../vm-management/vm-launchpad/kubevirt-configuration.md) and
  [VMO Roles](../vm-management/vm-launchpad/access-management/vmo-roles.md) for more information.

<!-- https://spectrocloud.atlassian.net/browse/PVM-1190 -->

- Fixed an issue that prevented a namespace created through the console from appearing in the UI until the page was
  reloaded. New namespaces now appear immediately after they are created.

### Automation

<!-- release-notes-automation-callout-4.10.0-start -->

:::info

The [Palette CLI](../automation/palette-cli/palette-cli.md) version corresponding to the 4.10.13 Palette release is
4.10.3. Refer to [CLI Tools](/downloads/cli-tools/) for the download URL and checksum.

:::

<!-- release-notes-automation-callout-4.10.0-end -->

#### Features

<!-- release-notes-automation-features-4.10.0-start -->

- Terraform version 0.30.0 of the
  [Spectro Cloud Terraform provider](https://registry.terraform.io/providers/spectrocloud/spectrocloud/latest/docs) is
  now available. For more details, refer to the Terraform provider
  [release page](https://github.com/spectrocloud/terraform-provider-spectrocloud/releases).
- Crossplane version 0.30.0 of the
  [Spectro Cloud Crossplane provider](https://marketplace.upbound.io/providers/crossplane-contrib/provider-palette) is
  now available.

<!-- release-notes-automation-features-4.10.0-end -->

#### Improvements

<!-- https://spectrocloud.atlassian.net/browse/PLT-2117 -->
<!-- https://spectrocloud.atlassian.net/browse/DOC-3117 -->

- Palette CLI is now available for ARM Linux (arm64) and macOS Apple Silicon (arm64).

<!-- https://spectrocloud.atlassian.net/browse/PE-9050 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9266 -->

- The Palette CLI now confirms content bundle uploads immediately. Previously, after the upload progress bar reached
  100%, the CLI could stay silent for several minutes while the Edge host unpacked the bundle. The CLI now reports
  upload completion as soon as the transfer finishes.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2401 -->

- Added the `is_synchronization` attribute to the `spectrocloud_registry_helm` Terraform resource to enable
  synchronization controls and align functionality with OCI registries.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2403 -->

- Added support for configuring registry synchronization settings and credential options in the Terraform provider.

<!-- https://spectrocloud.atlassian.net/browse/PLT-2406 -->

- Enhanced Terraform provider registry resource handling and configuration options.

#### Bug Fixes

<!-- https://spectrocloud.atlassian.net/browse/PLT-2356 -->

- Fixed an issue in `spectrocloud_registry_helm` where missing TLS configuration options prevented TLS authentication
  from being sent, causing Helm registries to be stored with TLS disabled.

### Docs and Education

<!-- https://spectrocloud.atlassian.net/browse/DOC-3132 -->
<!-- https://spectrocloud.atlassian.net/browse/PE-9317 -->

- Documentation has been added explaining that Local UI, the Palette TUI, and the Palette API all change Edge host
  passwords as root, and that PAM exempts root from password quality checks unless the image sets the `enforce_for_root`
  option. Without it, the check still logs a `BAD PASSWORD` message but returns success, so a password that does not
  meet your policy is accepted. Refer to
  [Change User Password](../clusters/edge/local-ui/host-management/access-console.md#change-user-password) for the ways
  a password can be changed, and
  [Build Edge Artifacts](../clusters/edge/edgeforge-workflow/palette-canvos/palette-canvos.md) for SUSE, Ubuntu, and
  RHEL examples that set the option at image build time.

### Packs

<!-- BEGIN PACKS LIST BODY: DOC-3171. DO NOT DELETE. -->
<!-- prettier-ignore-start -->

| Pack Name | Layer | Non-FIPS | FIPS | New Version |
| --------- | ----- | -------- | ---- | ----------- |
| <VersionedLink text="argo-cd" url="/integrations/packs/?pack=argo-cd" /> | `addon` | :white_check_mark: | :x: | 10.4.2 |
| <VersionedLink text="aws-efs" url="/integrations/packs/?pack=aws-efs" /> | `addon` | :white_check_mark: | :x: | 3.4.2 |
| <VersionedLink text="calico-network-policy" url="/integrations/packs/?pack=calico-network-policy" /> | `addon` | :white_check_mark: | :x: | 3.32.2 |
| <VersionedLink text="csi-aws-ebs" url="/integrations/packs/?pack=csi-aws-ebs" /> | `csi` | :white_check_mark: | :white_check_mark: | 1.64.0 |
| <VersionedLink text="csi-aws-efs" url="/integrations/packs/?pack=csi-aws-efs" /> | `csi` | :white_check_mark: | :x: | 3.4.2 |
| <VersionedLink text="csi-longhorn" url="/integrations/packs/?pack=csi-longhorn" /> | `csi` | :x: | :white_check_mark: | 1.12.0 |
| <VersionedLink text="csi-longhorn-addon" url="/integrations/packs/?pack=csi-longhorn-addon" /> | `addon` | :x: | :white_check_mark: | 1.12.0 |
| <VersionedLink text="headlamp" url="/integrations/packs/?pack=headlamp" /> | `addon` | :white_check_mark: | :x: | 0.45.0 |
| <VersionedLink text="istio" url="/integrations/packs/?pack=istio" /> | `addon` | :white_check_mark: | :x: | 1.30.4 |
| <VersionedLink text="karpenter" url="/integrations/packs/?pack=karpenter" /> | `addon` | :white_check_mark: | :white_check_mark: | 1.14.1 |
| <VersionedLink text="nvidia-gpu-operator-ai" url="/integrations/packs/?pack=nvidia-gpu-operator-ai" /> | `addon` | :white_check_mark: | :x: | 26.7.0 |
| <VersionedLink text="open-policy-agent" url="/integrations/packs/?pack=open-policy-agent" /> | `addon` | :white_check_mark: | :x: | 3.23.1 |
| <VersionedLink text="prometheus-operator" url="/integrations/packs/?pack=prometheus-operator" /> | `addon` | :white_check_mark: | :x: | 88.6.2 |
| <VersionedLink text="spectro-rbac" url="/integrations/packs/?pack=spectro-rbac" /> | `ADDON` | :white_check_mark: | :x: | 1.0.2 |
| <VersionedLink text="tetragon" url="/integrations/packs/?pack=tetragon" /> | `addon` | :white_check_mark: | :x: | 1.7.1 |
| <VersionedLink text="traefik" url="/integrations/packs/?pack=traefik" /> | `addon` | :white_check_mark: | :x: | 41.4.0 |

<!-- prettier-ignore-end -->

<!-- END PACKS LIST BODY: DOC-3171. DO NOT DELETE. -->

#### Pack Notes

<!-- https://spectrocloud.atlassian.net/browse/PAC-4601 -->

- The `tigera-operator` 3.32.1 pack has been republished as `tigera-operator-3.32.1-rev1` to add the `calico/csi` and
  `calico/node-driver-registrar` images to its image manifest. The Tigera Operator deploys these two images whenever
  `kubeletVolumePluginPath` is set to a value other than `None`, but because they were missing from the manifest they
  were never mirrored into dedicated or airgapped registries, leaving the `csi-node-driver` DaemonSet in
  `ImagePullBackOff`. Calico networking was unaffected, because the Container Storage Interface (CSI) driver is a
  separate optional component.

<!-- https://spectrocloud.atlassian.net/browse/PAC-4590 -->

- Fixed an issue where the Spectro RBAC add-on pack preset included live example namespaces that were automatically
  deployed when no namespaces were specified in the profile layer.

#### Deprecations and Removals

- The Ingress Nginx pack is disabled in Palette 4.10.13. You can no longer create new cluster profiles that include the
  pack. Existing profiles that already contain it continue to launch new clusters, and running workloads are unaffected.
  The pack was deprecated in Palette 4.8.0, following the Kubernetes project's
  [retirement of ingress-nginx](https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/). The pack remains
  disabled for approximately three months before it transitions to the Deleted state, after which existing profiles can
  no longer launch new clusters.
