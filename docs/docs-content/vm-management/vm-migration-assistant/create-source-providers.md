---
sidebar_label: "Create Source Providers"
title: "Create Source Providers"
description: "Learn how to create source providers using the VM Migration Assistant"
icon: " "
hide_table_of_contents: false
sidebar_position: 20
tags: ["vmo", "vm migration assistant"]
---

Follow this guide to create source providers using the VM Migration Assistant. Source providers host the Virtual
Machines (VMs) that need to be migrated.

:::preview

Migrating VMs from Nutanix AHV is a Tech Preview feature and is subject to change. Do not use it in production
workloads.

:::

## Prerequisites

<!-- prettier-ignore-start -->

- The <VersionedLink text="Virtual Machine Migration Assistant" url="/integrations/packs/?pack=vm-migration-assistant"/> pack must be added to your cluster profile. Refer to [Create a VM Migration Assistant Cluster Profile](./create-vm-migration-assistant-profile.md) for guidance.

<!-- prettier-ignore-end -->

- The VM Migration Assistant service console must be accessible from a web browser.

- A healthy Virtual Machine Orchestrator (VMO) cluster. Refer to the
  [Create a VMO Profile](../vmo-pack/create-vmo-profile.md) for further guidance.

The remaining prerequisites depend on your source provider type.

<Tabs groupId="provider-type">

<TabItem label="VMware vSphere" value="vsphere">

- The VMO cluster must have network connectivity to vCenter and ESXi hosts, and the VMs you want to migrate.

- A vCenter user account with the following necessary privileges to perform migrations.

  | **Privileges**                                                                                                                                                                                                        | **Description**                                                                                                                                                                                         |
  | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | [**Virtual Machine Interaction Privileges** (all)](https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/8-0/vsphere-security/defined-privileges/virtual-machine-interaction-privileges.html)                | Allow creating, cloning, modifying, customizing, and managing templates, virtual machines, their files, and customization specifications, as well as performing disk and deployment-related operations. |
  | **[Virtual machine.Snapshot management.Create snapshot](https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/8-0/vsphere-security/defined-privileges/virtual-machine-snapshot-management-privileges.html)** | Allows capturing the current state of a virtual machine as a snapshot.                                                                                                                                  |
  | **[Virtual machine.Snapshot management.Remove Snapshot](https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/8-0/vsphere-security/defined-privileges/virtual-machine-snapshot-management-privileges.html)** | Permits deletion of a snapshot from the snapshot history.                                                                                                                                               |

  - If you want to browse resources using the vCenter UI, you may require additional privileges. Refer to the
    [Required vCenter Server Privileges for Common Tasks](https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/8-0/vsphere-security/vsphere-permissions-and-user-management-tasks/required-privileges-for-common-tasks.html)
    documentation for more information.

  - Migrations can be optionally accelerated by providing credentials for the ESXi hosts where the VMs reside.

- One or more VMs hosted in VMware vSphere 7.0 or 8.0. The VM's OS must be present in the
  [virt-v2v supported guest systems](https://libguestfs.org/virt-v2v-support.1.html) list.

  - For cold migrations, ensure that VMs operating Windows are shut down at the guest OS level.
  - For warm migrations,
    [Changed Block Tracking](https://knowledge.broadcom.com/external/article/315370/enabling-or-disabling-changed-block-trac.html)
    must be enabled on your VMs.

- A Virtual Disk Development Kit (VDDK) image is required for migrations. The migration engine uses VDDK on the
  destination VMO cluster to read virtual disks from the source environment, transfer the data, and write it to the
  target storage. You can use the [OpenVDDK](https://github.com/openvddk/openvddk) image or your own VMware VDDK image.

  - When you create a provider and select **Manually specify the VDDK image URL**, the VM Migration Assistant fills in
    the **VDDK init image** field with the OpenVDDK image. OpenVDDK is an open source, read-only implementation of the
    VMware VDDK library, so you do not need a Broadcom account or your own VDDK image. OpenVDDK supports migrating
    source VMs from VMware vSphere 7.0 and 8.0.

    :::preview

    The OpenVDDK image is a Tech Preview feature and is subject to change. Spectro Cloud testing found no issues.
    Because OpenVDDK is a new open source project, it might still have issues that testing did not find. We recommend
    that you migrate a non-critical VM first to confirm that OpenVDDK works in your environment. If you encounter
    issues, use your own VMware VDDK image instead.

    :::

    The destination VMO cluster must be able to pull the following OpenVDDK image.

    ```text
    us-docker.pkg.dev/palette-images/third-party/vm-migration-assistant/openvddk-vddk:0.7.5
    ```

    PaletteAI VM Launchpad appliances include the image. In an airgap environment without a PaletteAI VM Launchpad
    appliance, copy the image to a registry that the cluster can reach, and then enter the new image URL in the **VDDK
    init image** field.

  - If you use your own VMware VDDK image, use VDDK 9. The migration engine supports VDDK 9 for migrating source VMs
    from VMware vSphere 7.0 and 8.0.

    :::warning

    Broadcom no longer offers public VDDK downloads. Downloading VDDK requires a Broadcom account with the appropriate
    product entitlements and an active vSphere subscription. If you cannot access the download, contact your Broadcom
    account team or support representative.

    :::

  - If you use your own VMware VDDK image, you must build and host it in an image registry that the destination VMO
    cluster can access.

    <!-- prettier-ignore-start -->

    <details>

    <summary> Example steps to build and upload VDDK image </summary>

    <Tabs>

    <TabItem label="Non-Airgap" value="non-airgap">

    1. Download the VDDK image from the [Broadcom Developer Portal](https://developer.broadcom.com/). A Broadcom account
       with the appropriate product entitlements is required.

    2. Decompress the downloaded image.

       ```shell
       tar -xzf VMware-vix-disklib-<version>.x86_64.tar.gz
       ```

    3. Create a Dockerfile to build the VDDK image.

       ```shell
       cat > Dockerfile <<EOF
       FROM <myregistry/myrepository:tag>
       USER 1001
       COPY vmware-vix-disklib-distrib /vmware-vix-disklib-distrib
       RUN mkdir -p /opt
       ENTRYPOINT ["cp", "-r", "/vmware-vix-disklib-distrib", "/opt"]
       EOF
       ```

       Replace the `<myregistry/myrepository:tag>` with your chosen base image registry, repository, and tag (for
       example: `ubuntu:22.04`).

    4. Build the image.

       ```shell
       docker buildx build --platform linux/amd64 --tag <docker-registry>/vddk:<tag> .
       ```

    5. Push the built image to your image registry.

       ```shell
       docker push <docker-registry>/vddk:<tag>
       ```

    </TabItem>

    <TabItem label="Airgap" value="airgap">

    1. Download the VDDK image from the [Broadcom Developer Portal](https://developer.broadcom.com/). A Broadcom account
       with the appropriate product entitlements is required.

    2. Copy or move the VDDK image to another Linux environment inside your airgap environment.

    3. Log in to the Linux environment inside your airgap environment where you copied the VDDK image.

    4. Decompress the downloaded image.

       ```shell
       tar -xzf VMware-vix-disklib-<version>.x86_64.tar.gz
       ```

    5. Create a Dockerfile to build the VDDK image.

       ```shell
       cat > Dockerfile <<EOF
       FROM <myregistry/myrepository:tag>
       USER 1001
       COPY vmware-vix-disklib-distrib /vmware-vix-disklib-distrib
       RUN mkdir -p /opt
       ENTRYPOINT ["cp", "-r", "/vmware-vix-disklib-distrib", "/opt"]
       EOF
       ```

       Replace the `<myregistry/myrepository:tag>` with your chosen base image registry, repository, and tag (for
       example: `ubuntu:22.04`).

    6. Authenticate with your OCI registry. The following examples are for Harbor and AWS ECR.

       <Tabs groupId="oci-registry">

       <TabItem label="Harbor" value="harbor">

       Use `oras` to log in to your OCI registry. Replace `<username>` and `<password>` with your registry credentials,
       and replace `<harbor-address>` with your Harbor hostname / IP address. Check out the
       [oras login](https://oras.land/docs/commands/oras_login) documentation for information about additional CLI flags
       and examples.

       ```shell
       oras login <harbor-address> --username '<username>' --password '<password>'
       ```

       If you are using a Harbor registry with a self-signed certificate, add the `--insecure` flag to the `oras`
       command.

       ```shell
       oras login <harbor-address> --insecure --username '<username>' --password '<password>'
       ```

       </TabItem>

       <TabItem label="AWS ECR" value="aws-ecr">

       Acquire the AWS ECR authentication command from the AWS ECR console. From the ECR repository details page, click
       on the **View push commands** button to access the command. Refer to the
       [AWS ECR Authentication](https://docs.aws.amazon.com/AmazonECR/latest/userguide/getting-started-cli.html#cli-authenticate-registry)
       documentation for more information.

       Use the following command to authenticate with AWS ECR. The output of the `aws` command is passed to `oras` to
       authenticate with the ECR registry. Replace `<username>` with your registry username and `<aws-ecr-url>` with
       your registry URL. Enter your registry password when prompted.

       ```shell
       aws ecr get-login-password --region xxxxx | oras login --username <username> --password-stdin <aws-ecr-url>
       ```

       For a public image repository, use the `docker` CLI instead of `oras`. Replace `<username>` with your registry
       username and `<aws-ecr-url>` with your registry URL. Enter your registry password when prompted.

       ```shell
       aws ecr-public get-login-password --region xxxxx | docker login --username <username> --password-stdin <aws-ecr-url>
       ```

       </TabItem>

       </Tabs>

    7. Build the image.

       <Tabs groupId="oci-registry">

       <TabItem label="Harbor" value="harbor">

       Replace `<harbor-address>` with your Harbor hostname / IP address, `<project-name>` with the target project name
       in Harbor, and `<tag>` with your chosen image tag.

       ```shell
       docker buildx build --platform linux/amd64 --tag <harbor-address>/<project-name>/vddk:<tag> .
       ```

       </TabItem>

       <TabItem label="AWS ECR" value="aws-ecr">

       Replace `<aws-ecr-url>` with your registry URL and `<tag>` with your chosen image tag.

       ```shell
       docker buildx build --platform linux/amd64 --tag <aws-ecr-url>:<tag> .
       ```

       </TabItem>

       </Tabs>

    8. Push the built image to your image registry.

       <Tabs groupId="oci-registry">

       <TabItem label="Harbor" value="harbor">

       Replace `<harbor-address>` with your Harbor hostname / IP address, `<project-name>` with the target project name
       in Harbor, and `<tag>` with your chosen image tag.

       ```shell
       docker push <harbor-address>/<project-name>/vddk:<tag>
       ```

       </TabItem>

       <TabItem label="AWS ECR" value="aws-ecr">

       Replace `<aws-ecr-url>` with your registry URL and `<tag>` with your chosen image tag.

       ```shell
       docker push <aws-ecr-url>:<tag>
       ```

       </TabItem>

       </Tabs>

    </TabItem>

    </Tabs>

    </details>

    <!-- prettier-ignore-end -->

  - If you are using a private image registry, you must create a Secret to be used for the migration. The Secret must be
    created in the namespace where the VMs will be migrated to, and the `metadata.name` value must be
    `vddk-image-pull-secret`.

    <details>

    <summary> Example Secret Creation </summary>

    You can create a Secret by issuing the following command.

    ```shell
    kubectl create secret docker-registry vddk-image-pull-secret \
      --docker-server=myRegistryServer \
      --docker-username=myUsername \
      --docker-password=myPassword \
      --docker-email=myEmail \
      --kubeconfig=/path/to/myKubeconfig \
      --namespace=myVmMigrationNamespace \
      --output yaml
    ```

    This creates the Secret named `vddk-image-pull-secret` in your destination cluster under the namespace provided.
    Ensure that this namespace matches the one you have chosen for the VM migration.

    ```yaml hideClipboard
    apiVersion: v1
    kind: Secret
    metadata:
      name: vddk-image-pull-secret
    data:
      .dockerconfigjson: #base64-encoded dockerconfigjson
    type: kubernetes.io/dockerconfigjson
    ```

    The `data.dockerconfigjson` value contains your registry credentials, which have been base64-encoded by the command.

    Alternatively, you can manually encode a `config.json` by issuing the following command.

    ```shell
    cat path/to/config.json | base64 --wrap=0
    ```

    ```text hideClipboard title="Example output"
    eyJodHRwczovL2luZGV4L ... J0QUl6RTIifX0=
    ```

    You can then use this output to create your own Secret manually. Ensure that the `metadata.name` is set to
    `vddk-image-pull-secret`.

    Refer to the
    [Pull an Image from a Private Registry](https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/)
    and
    [kubectl create secret docker-registry](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_create/kubectl_create_secret_docker-registry/)
    documentation for additional guidance.

    </details>

</TabItem>

<TabItem label="Nutanix AHV" value="nutanix">

- The VM Migration Assistant pack must be version 4.10.9 or later.

- The VMO cluster must have network connectivity to your Prism Element or Prism Central endpoint, and to every Prism
  Element cluster that hosts the VMs that you want to migrate. Disk transfers go directly to the Prism Element clusters,
  even when you connect through Prism Central.

- If you connect through Prism Central, Prism Central must run version pc.2024 or later, and the clusters that it
  manages must run AOS 6.8 or later. Earlier versions do not support the Nutanix v4 APIs that the VM Migration Assistant
  uses. Spectro Cloud has not verified migrations through Prism Central.

- A Prism Element or Prism Central user account. The VM Migration Assistant uses it to read the VM inventory and to
  stage each VM disk as a temporary image in the Prism image catalog. The VM Migration Assistant deletes these images
  after the migration.

- One or more VMs hosted in Nutanix AHV. The VM's OS must be present in the
  [virt-v2v supported guest systems](https://libguestfs.org/virt-v2v-support.1.html) list.

  - To preserve the static IPs of a VM, install Nutanix Guest Tools on the VM and leave **Convert disk** turned on when
    you create the provider. Keep the VM running when you create the migration plan, so that Prism reports its IP
    addresses.

- A certificate authority (CA) certificate bundle to validate your Prism certificates, unless you skip certificate
  validation.

  - For Prism Element, the bundle must contain the CA certificate that issued the Prism Element certificate.

  - For Prism Central, the bundle must contain the CA certificates for Prism Central and for every Prism Element cluster
    that hosts the VMs. Prism Central redirects disk transfers to the Prism Element clusters by IP address, so each
    Prism Element certificate must include its IP address as a Subject Alternative Name (SAN).

  - The factory certificate that Nutanix installs on Prism (`CN=*.nutanix.local`) has no SANs and cannot pass
    validation. Replace it with a certificate that has SANs, or select **Skip certificate validation** when you create
    the provider.

  - To use **Skip certificate validation**, the VMO pack must be version 4.10.25 or later. These versions include
    Containerized Data Importer (CDI) 1.66.1, which supports skipping certificate validation when it imports VM disks.
    On earlier VMO pack versions, the CDI importer pods fail with a certificate error, and the disk copy does not start.

Nutanix AHV migrations do not use a VDDK image.

</TabItem>

</Tabs>

## Create Source Provider

1. [Access the VM Migration Assistant service console](./create-vm-migration-assistant-profile.md#access-the-vm-migration-assistant-service-console).

2. From the left main menu, select **Providers**, then click **Create provider** in the top-right corner.

3. On the **Create provider** page, select the **Provider namespace** from the drop-down.

   The provider namespace is the Kubernetes namespace where the provider credentials and configuration will be stored.
   This should be the same namespace where you plan to migrate your VMs to.

4. From the **Provider type** drop-down menu, select **VMware vSphere** or <TpBadge /> **Nutanix AHV**. Additional
   fields appear after you select a provider type. Use the tab for your provider type to fill in the fields.

   :::warning

   The Open Virtual Appliance (OVA) provider type is not supported.

   :::

   <Tabs groupId="provider-type">

   <TabItem label="VMware vSphere" value="vsphere">

   #### Provider Settings

   | Setting                                                                  | Description                                                                                                                                                                                                                                                                                                                                                                                                        |
   | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
   | **Provider name**                                                        | A unique name for your provider.                                                                                                                                                                                                                                                                                                                                                                                   |
   | **vSphere endpoint**                                                     | Select the type of endpoint to configure the connection. Choose **vCenter** if managing multiple hosts through a central server, or **ESXi** if connecting directly to a standalone host.                                                                                                                                                                                                                          |
   | **API endpoint URL**                                                     | Your vSphere / ESXi API endpoint for the software development kit (SDK). You can specify a Fully Qualified Domain Name (FQDN) or an IP address. For example, `https://vcenter.mycompany.com/sdk`.                                                                                                                                                                                                                  |
   | **Virtual Disk Development Kit (VDDK) setup**                            | Select the option to **Manually specify the VDDK image URL**. A VDDK image is required for VM migrations. Refer to the [Prerequisites](#prerequisites) for more information.                                                                                                                                                                                                                                       |
   | **Upload a VDDK archive to generate the image URL**                      | _Unsupported method_.                                                                                                                                                                                                                                                                                                                                                                                              |
   | **Manually specify the VDDK image URL**                                  | The **VDDK init image** field contains the OpenVDDK image. Keep it, or replace it with the registry URL of your own VMware VDDK image. Specify the registry URL without the HTTP scheme `https://` or `http://`. For example, `docker.io/myorganization/vddk:v9.0.0`.                                                                                                                                              |
   | **Use VMware Virtual Disk Development Kit (VDDK) async IO Optimization** | When enabled, this option uses asynchronous input/output operations to process multiple disk read/write requests simultaneously during VM migration, rather than sequentially. This can significantly improve disk transfer speeds, particularly for environments with high-latency storage or high-bandwidth networks, but increases memory usage on the VMware ESXi host's Network File Copy (NFC) server.       |
   | **Convert disk**                                                         | When enabled, disk conversion is handled using virt-v2v. For example, if you are migrating from VMware vSphere to VMO, virt-v2v can convert Virtual Machine Disk (VMDK) to raw or QEMU copy-on-write version 2 (qcow2) formats that are optimal for the target environment. When disabled, disks are transferred using raw copy mode. This option appears after the [Provider Credentials](#provider-credentials). |

   #### Provider Credentials

   | Setting                              | Description                                                                                                                                                                                                                                                                                                                                                                                                                         |
   | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | **Username**                         | Your vSphere / ESXi account username. For example, `user@vsphere.local`.                                                                                                                                                                                                                                                                                                                                                            |
   | **Password**                         | Your vSphere / ESXi account password.                                                                                                                                                                                                                                                                                                                                                                                               |
   | **Certificate validation**           | **Configure certificate validation** for your vSphere / ESXi provider or **Skip certificate validation**.                                                                                                                                                                                                                                                                                                                           |
   | **Configure certificate validation** | Upload or drag and drop the certificate authority (CA) certificate for your vSphere / ESXi. In VM Migration Assistant pack versions earlier than 4.10.11, **Fetch certificate from URL** does not work in the service console. Refer to [Scenario - Fetch Certificate from URL Fails in the VM Migration Assistant](../../troubleshooting/vmo-issues.md#scenario---fetch-certificate-from-url-fails-in-the-vm-migration-assistant). |
   | **Skip certificate validation**      | Enabling this option bypasses x509 CA verification.                                                                                                                                                                                                                                                                                                                                                                                 |

   </TabItem>

   <TabItem label="Nutanix AHV" value="nutanix">

   The following table describes the provider settings for Nutanix AHV.

   | Setting                 | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
   | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | **Provider name**       | A unique name for your provider.                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
   | **Prism endpoint type** | Select **Prism Element** to connect directly to a single Nutanix cluster, or **Prism Central** to connect to Prism Central and migrate VMs from the clusters it manages. The default is **Prism Element**.                                                                                                                                                                                                                                                                        |
   | **Prism URL**           | The URL of your Prism Element or Prism Central endpoint, including the scheme and the port. For example, `https://prism.example.com:9440`. The VM Migration Assistant does not add a default port. Specify a Fully Qualified Domain Name (FQDN) or an IPv4 address. IPv6 addresses are not supported.                                                                                                                                                                             |
   | **Convert disk**        | Turned on by default. When turned on, the migration uses virt-v2v to convert the guest OS for the target environment. On Windows VMs, the conversion also removes Nutanix Guest Tools and the Nutanix VirtIO drivers at first boot, so that Windows uses the VirtIO drivers that virt-v2v installs. Keep this option turned on to preserve static IPs. When turned off, the migration copies the VM disks without conversion. This option appears after the provider credentials. |

   The following table describes the provider credentials for Nutanix AHV. The **Username** and **Password** fields
   appear after you enter the **Prism URL**.

   | Setting                              | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
   | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | **Username**                         | Your Prism account username.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
   | **Password**                         | Your Prism account password.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
   | **Certificate validation**           | **Configure certificate validation** for your Prism endpoint, or **Skip certificate validation**.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   | **Configure certificate validation** | Paste the CA certificate bundle into the **CA certificate** field, or select **Upload** or drag and drop the file. This field is required. For Prism Central, include the CA certificates for Prism Central and for every Prism Element cluster. Refer to the [Prerequisites](#prerequisites). In VM Migration Assistant pack versions earlier than 4.10.11, **Fetch certificate from URL** does not work in the service console. Refer to [Scenario - Fetch Certificate from URL Fails in the VM Migration Assistant](../../troubleshooting/vmo-issues.md#scenario---fetch-certificate-from-url-fails-in-the-vm-migration-assistant). |
   | **Skip certificate validation**      | Enabling this option bypasses x509 CA verification. Select this option if your Prism endpoints use the factory Nutanix certificate. This option requires VMO pack version 4.10.25 or later. Refer to the [Prerequisites](#prerequisites).                                                                                                                                                                                                                                                                                                                                                                                              |

   </TabItem>

   </Tabs>

5. Select **Create provider**.

6. On the provider details page, if you need to change a setting, click the **Edit** icon next to each value and adjust
   it in the pop-up window. Click **Save** after making changes.

If you want to explore additional settings, refer to
[Additional Configuration - Provider Settings](./additional-configuration.md#provider-settings) for guidance.

## Validate

1. [Access the VM Migration Assistant service console](./create-vm-migration-assistant-profile.md#access-the-vm-migration-assistant-service-console).

2. From the left main menu, select **Providers**.

3. All namespaces are displayed by default. If you want to view a specific namespace, use the **Namespace** drop-down in
   the top-left corner to select your Kubernetes namespace for the migration.

4. Find your provider in the table and click the provider name to view its details. You can use the table filters to
   help locate your provider if needed.

5. On the **Details** tab, the provider status displays as **Ready**.

   ![Provider Ready Status](/vm-migration-assistant/create-source-providers_provider-ready.webp)

   If the provider status is not **Ready**, check the **Conditions** section of the **Details** tab for any failed
   conditions.

## Next Steps

- You can now create migration plans in the VM Migration Assistant. Refer to the
  [Create Migration Plans](./create-migration-plans.md) guide to start creating your plans.

- If you want to explore additional provider settings, refer to
  [Additional Configuration - Provider Settings](./additional-configuration.md#provider-settings) for guidance.
