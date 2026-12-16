---
sidebar_label: "Create Cluster Definition"
title: "Create Cluster Definition"
description: "Define your Edge cluster using the Edge hosts that are registered and available."
hide_table_of_contents: false
sidebar_position: 70
tags: ["edge"]
---

Once the Edge host has been deployed and registered with Palette, it is ready to be assigned to a host cluster. You can
add an Edge host to an existing Edge cluster, or you can create a new host cluster for Edge hosts and make the Edge host
a member. This applies both to Edge hosts deployed to a physical site and Edge hosts deployed as Virtual Machines (VM).

:::info

Procedures described on this page apply to Edge hosts with a connection to a Palette instance only. To learn how to
create a cluster using an Edge host that does not have a connection to a Palette instance (an air-gapped Edge host),
refer to [Create Cluster with Local UI](../local-ui/cluster-management/create-cluster.md).

:::

Select the workflow that best fits your needs.

- [Create an Edge Native Host Cluster](#create-an-edge-native-host-cluster) <!-- omit in toc -->
- [Add an Edge Host to a Host Cluster](#add-an-edge-host-to-a-host-cluster) <!-- omit in toc -->

## Create an Edge Native Host Cluster

Use the following steps to create a new host cluster so that you can add Edge hosts to the node pools.

### Limitations

- In a multi-node cluster with PXK-E as its Kubernetes layer, select the same Network Interface Card (NIC) on every Edge
  host. If the NIC carries a virtual local area network (VLAN), every Edge host must use the same VLAN ID, and the VLAN
  must reach all Edge hosts in the cluster.

- After you add an Edge host to a node pool, you cannot change its NIC settings. These include the NIC that the Edge
  host uses and its static IP address, default gateway, subnet mask, DNS server, VLAN ID, and secondary IP addresses. To
  change these settings, use the method for the Edge host's pool:

  - In a worker pool, [delete the node pool](../../cluster-management/node-pool.md#delete-a-node-pool) and create it
    again with the new settings.

  - In a control plane pool with more than one Edge host, remove the Edge host from the pool, and then add it back with
    the new settings.

  - In a control plane pool with only one Edge host, such as in a single-node cluster, Palette does not support changing
    these settings. Set them before you create the cluster, or re-create the cluster with the new settings.

<!-- prettier-ignore-start -->

- For multi-node clusters, do not use the
  <VersionedLink text="Local Path Provisioner Pack" url="/integrations/packs/?pack=csi-local-path-provisioner" />. This
  is because whenever a node is drained during an upgrade or for any other reason, the volumes will not dynamically move
  with the local path provisioner.

<!-- prettier-ignore-end -->

- [Two-node clusters](../architecture/two-node.md) operating in high availability mode only support K3s on Ubuntu 22.04
  or Ubuntu 24.04 and do not support FIPS. Other Kubernetes distributions and operating systems are not supported.

- Edge clusters do not support image digests. In the OS pack of your [cluster profile](./model-profile.md), reference
  the provider image in `system.uri` and each entry in the `images` list by tag, such as
  `example.io/my-images/example-custom-os:v1.4.5`. Do not reference them by digest, such as
  `example.io/my-images/example-custom-os@sha256:<digest>`.

<!-- prettier-ignore-start -->


<!-- prettier-ignore-end -->

### Prerequisites

- One or more registered Edge host. For more information about Edge host registration, refer to
  [Edge Host Registration](./site-installation/edge-host-registration.md).
- An [Edge Native](./model-profile.md) cluster profile.
- If your cluster profile uses the Palette Optimized K3s pack, ensure that exactly one component in the profile provides
  the Container Network Interface (CNI). For more information, refer to
  [K3s Network Configuration](../architecture/architecture.md#k3s-network-configuration).
- If you are using more than one Edge host to form a cluster, the hosts in the same cluster must be on the same network.
- One IP address is required for the cluster's Virtual IP (VIP) address .
- At least one IP address is required for each Edge host.
- You must ensure that the Edge hosts have stable IP addresses. You have the following options to achieve stable IP
  addressing for Edge hosts:

  - Use static IP addresses. Contact your network administrator to assign the Edge host a static IP address.
  - Use Dynamic Host Configuration Protocol (DHCP) reservations to reserve an IP address in a DHCP network. Contact your
    network administrator to reserve IP addresses for your Edge hosts in a DHCP network.
  - Enable network overlay on your Edge cluster. Network overlay can only be enabled during cluster creation. For more
    information about network overlay, refer to [Enable Overlay Network](../networking/vxlan-overlay.md).

    :::info

    If any of your Edge hosts have more than one Network Interface Card (NIC), you must either use static IP addresses
    or use network overlay. DHCP is not supported.

    :::

- If you are provisioning a [two-node cluster](../architecture/two-node.md), ensure that you set the `TWO_NODE` argument
  to `true` when building the provider image you use to deploy the cluster. For more information, refer to
  [Build Provider Images](../edgeforge-workflow/palette-canvos/build-provider-images/build-provider-images.md).

- Network Time Protocol (NTP) servers are correctly configured in a multi-node cluster. All nodes must have their time
  synchronized.

### Create Cluster

1.  Log in to [Palette](https://console.spectrocloud.com).

2.  Navigate to the left **Main Menu** and select **Clusters**.

3.  Click on **Add New Cluster**.

4.  Choose **Edge Native** for the cluster type and click **Start Edge Native Configuration**.

5.  Give the cluster a name, description, and tags. Click on **Next**.

6.  <PartialsComponent category="cluster-templates" name="profile-vs-template" />

7.  <PartialsComponent category="profiles" name="cluster-profile-variables-deployment" />

8.  Provide the host cluster with the Virtual IP (VIP) address used by the physical site. Ensure that this VIP is not in
    a CIDR range that cannot routed through a proxy. In addition, ensure that this VIP does not overlap with any IP
    address already used by other hosts in your network, including your Edge hosts.

    (Optional) From the **Image registry** drop-down menu, select the image registry that the Edge hosts use to pull the
    provider image. For more information, refer to
    [Select the Image Registry for a New Cluster](./deploy-custom-registries/deploy-ecr-provider-registry.md#select-the-image-registry-for-a-new-cluster).

    You can also select any SSH keys in case you need to remote into the host cluster. You can also provide a list of
    NTP servers. Click on **Next**.

9.  The node configuration page is where you can specify what Edge hosts make up the host cluster. Assign Edge hosts to
    the **control-plane-pool** and the **worker-pool**. For more information about node pool configuration settings,
    refer to [Node Pools](../../cluster-management/node-pool.md).

    :::info

    When **Allow worker capability** is disabled, the Palette Edge node agent adds a taint to all nodes in the control
    plane pool to prevent workloads from being scheduled on any control plane node. If you remove the taint manually, it
    is automatically added again by the Palette Edge node agent. To keep the taint removed, add
    `DisableWorkerNodeCapReconcile` to `stylus.featureGate` in the OS pack before creating the cluster. For more
    information, refer to [Feature Gates](../edge-configuration/installer-reference.md#feature-gates).

    To keep the pool default in place but let workloads run on a specific control plane node (or block workloads on a
    specific worker node), apply a node-level taint on that node instead. Refer to
    [Node-level Taints and Labels for Edge Native](../../cluster-management/node-pool.md#node-level-taints-and-labels-for-edge-native).

    :::

    Optionally, enable **Skip worker node update** on a worker pool to allow the control plane to be upgraded
    independently of that pool. For details, refer to
    [Skip Worker Node Update](../../cluster-management/node-pool.md#skip-worker-node-update) and
    [Edge Cluster Upgrade Behavior](../cluster-management/upgrade-behavior.md#decoupled-control-plane-and-worker-node-upgrades).

    When you have completed configuring the node pools, click on **Next**.

10. (Optional) If you want to provision a [two-node high availability cluster](../architecture/two-node.md), check the
    **Enable Two-Node Capability** box to enable the two-node high availability architecture. This means you must have
    exactly two nodes in the control plane pool.

11. (Optional) When you assign Edge hosts to node pools, you can optionally specify a static IP address for each Edge
    host. If you want to specify a static IP, toggle on **Static IP** and provide the following information:

    | **Field**       | **Description**                                                                                                                     |
    | --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
    | IP Address      | The static IP address assigned to your Edge host. This should be unique within your network.                                        |
    | Default gateway | The IP address of the default gateway for your cluster network. This gateway routes traffic from your cluster to external networks. |
    | Subnet mask     | The subnet mask of your cluster network. This defines the range of IP addresses within your cluster network.                        |
    | DNS server      | The IP address of the DNS server your cluster uses for domain resolution.                                                           |

    If certain network information is already available, the corresponding fields will be pre-populated.

    If you connect the Edge host through a VLAN, provide the IP address, default gateway, and subnet mask in step 13
    instead, because entering a VLAN ID clears them.

12. (Optional) When you assign an Edge host to a node pool, if your Edge host has more than one NIC, you can optionally
    specify which Network Interface Controller (NIC) the Edge host will use to communicate with the cluster. When you
    select an Edge host, Palette displays a dropdown of all NICs present on the Edge host.

    If the NIC is configured on the Edge host network, an IP address is displayed next to the name of the NIC. If the
    NIC is not configured on the Edge host network, you can specify its IP address, default gateway, subnet mask, as
    well as DNS server to configure it.

    If you choose to change the default NIC used by your nodes in the control plane node pool, you need to make sure all
    the NICs in the control plane node pool share the same name. You also must make corresponding changes in the
    Kubernetes layer and the Container Network Interface (CNI) layer. If you connect the Edge hosts to the cluster
    network through a VLAN, do not make these changes. Palette sets `cluster.kubevipArgs.vip_interface` in the
    Kubernetes layer to the VLAN sub-interface automatically and replaces any value that the cluster profile sets.
    Palette also sets the NIC in the CNI layer, but only if the CNI layer does not set one. If your CNI layer sets a
    NIC, remove the setting or set it to the name of the VLAN sub-interface, such as `ens33.200`.

    In the Kubernetes layer, enter a new parameter `cluster.kubevipArgs.vip_interface` and set its value to the name of
    the NIC used by your control plane nodes. For example, if the NIC used by the nodes in your control plane pool is
    named `ens32`, add the following two lines.

    ```yaml {3}
    cluster:
     kubevipArgs:
       vip_interface: "ens32"
    ```

    In the CNI layer, depending on which CNI pack you choose for your cluster profile, you need to make changes in the
    following locations.

        <Tabs>

        <TabItem value="calico" label="Calico">

          In the Calico pack YAML file default template, uncomment `manifests.calico.env.calicoNode.IP_AUTODETECTION_METHOD` and
          set its value to `kubernetes-internal-ip`. This tells Calico to use the address assigned to the Kubernetes node.

          ```yaml {11}
          manifests:
              calico:
                  ...
                  env:
                  # Additional env variables for calico-node
                  calicoNode:
                      #IPV6: "autodetect"
                      #FELIX_IPV6SUPPORT: "true"
                      #CALICO_IPV6POOL_NAT_OUTGOING: "true"
                      #CALICO_IPV4POOL_CIDR: "192.168.0.0/16"
                      IP_AUTODETECTION_METHOD: "kubernetes-internal-ip"
          ```

        </TabItem>

        <TabItem value="flannel" label="Flannel">

          In the Flannel pack YAML file, add a line `- "--iface=INTERFACE_NAME"` in the default template under
          `charts.flannel.args`. Replace `INTERFACE_NAME` with the name of the NIC. For example, add the line `- "--iface=eno32`
          if the NIC name of your control plane nodes is `eno32`.

          ```yaml {8}
          charts:
              flannel:
                  ...
                  # flannel command arguments
                  args:
                  - "--ip-masq"
                  - "--kube-subnet-mgr"
                  - "--iface=eno32"
          ```

        </TabItem>

        <TabItem value="cilium" label="Cilium">
          You do not need to make any adjustments to the Cilium pack.
        </TabItem>

        <TabItem value="other" label="Other">
          If you are using other CNIs, refer to the documentation of your selected CNI and configure it to make sure that it picks the right NIC on your Edge hosts.
        </TabItem>

        </Tabs>

    :::warning

    After you create the cluster, you cannot change the IP address or other NIC settings of its Edge hosts. To change
    them, refer to the steps for each pool type in [Limitations](#limitations).

    :::

13. (Optional) To connect an Edge host to the cluster network through a VLAN, first review
    [VLAN Sub-Interfaces](#vlan-sub-interfaces), and then complete the following steps in order.

    1. From the **NIC Name** drop-down menu, select a physical NIC. The VLAN fields are not available if you select
       **Auto** or an existing VLAN, such as `ens33.200`.

    2. Toggle on **Static IP**.

    3. Provide the following information.

       | **Field**     | **Description**                                                                                                                                                                                                                                                                                                    |
       | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
       | VLAN ID       | The ID of the VLAN that the Edge host uses to connect to the cluster network. Enter a value from 1 to 4094.                                                                                                                                                                                                        |
       | Secondary IPs | (Optional) More IP addresses for the VLAN sub-interface, in CIDR notation, such as `192.0.2.12/24`. Each address must be different from the other secondary IP addresses and from **IP Address**, and cannot be the network or broadcast address of its subnet. This field is available after you enter a VLAN ID. |

    4. Enter the **IP Address**, **Default gateway**, and **Subnet mask** of the Edge host on the VLAN. Enter them after
       the VLAN ID, because entering a VLAN ID clears these fields. Palette requires all three fields when you set a
       VLAN ID.

14. (Optional) When you assign Edge hosts to node pools, you can apply node-level taints and labels to individual nodes
    in the pool. Expand a node's row in the **Edge Hosts** section, then:

    - Under **Taints**, click **Add New Taint** and enter a **Key**, an optional **Value**, and an **Effect**
      (`NoSchedule`, `PreferNoSchedule`, or `NoExecute`). Repeat to add more taints.
    - Under **Additional Labels**, enter each label in the format `key:value`. Separate multiple labels with a space.

    For more information, refer to
    [Node-level Taints and Labels for Edge Native](../../cluster-management/node-pool.md#node-level-taints-and-labels-for-edge-native).

15. <PartialsComponent category="clusters" name="cluster-settings" />

16. Select **Validate** to review your cluster configurations and settings.

17. If no changes are needed, select **Finish Configuration** to deploy your cluster.

To monitor the status of your cluster deployment, from the left main menu, select **Clusters** and choose your cluster.
The cluster **Overview** tab displays the status and health of your cluster, as well as deployment details. Use the
**Events** tab to monitor the deployment in real time. Provisioning may take several minutes.

### Validate

1. Log in to [Palette](https://console.spectrocloud.com).

2. Navigate to the left **Main Menu** and select **Clusters**.

3. Select the host cluster you created to view its details page.

4. Review the **Cluster Status**. Ensure the **Cluster Status** field displays **Running**.

You can also use the command `kubectl get nodes` to review the status of all nodes in the cluster. Check out the
[Access Cluster with CLI](../../cluster-management/palette-webctl.md) guide to learn how to use `kubectl` with a host
cluster.

## Add an Edge Host to a Host Cluster

You can add Edge hosts to the node pool of an existing host cluster. Use the following steps to add the Edge host to the
node pool.

### Limitations

- In a multi-node cluster with <VersionedLink text="PXK-E" url="/integrations/packs/?pack=edge-k8s"/> as its Kubernetes
  layer, select the same NIC on every Edge host. If the NIC carries a VLAN, every Edge host must use the same VLAN ID,
  and the VLAN must reach all Edge hosts in the cluster.

- After you add an Edge host to a node pool, you cannot change its NIC settings. These include the NIC that the Edge
  host uses and its static IP address, default gateway, subnet mask, DNS server, VLAN ID, and secondary IP addresses. To
  change these settings, use the method for the Edge host's pool:

  - In a worker pool, [delete the node pool](../../cluster-management/node-pool.md#delete-a-node-pool) and create it
    again with the new settings.

  - In a control plane pool with more than one Edge host, remove the Edge host from the pool, and then add it back with
    the new settings.

  - In a control plane pool with only one Edge host, such as in a single-node cluster, Palette does not support changing
    these settings. Set them before you create the cluster, or re-create the cluster with the new settings.

### Prerequisites

- An existing Edge cluster.

- One or more registered Edge host on the same network as your existing cluster. For more information about Edge host
  registration, refer to [Edge Host Registration](./site-installation/edge-host-registration.md).

- You must ensure that the Edge hosts have stable IP addresses. You have the following options to do achieve stable IP
  addressing for Edge hosts:

  - Use static IP addresses. Contact your network administrator to assign the Edge host a static IP address.
  - Use Dynamic Host Configuration Protocol (DHCP) reservations to reserve an IP address in a DHCP network. Contact your
    network administrator to reserve IP addresses for your Edge hosts in a DHCP network.
  - Your Edge cluster has enabled network overlay. Network overlay can only be enabled during cluster creation. For more
    information about network overlay, refer to [Enable Overlay Network](../networking/vxlan-overlay.md).

:::warning

When adding a new Edge host to an existing cluster, ensure you are not creating a scenario where
[etcd](https://etcd.io/) could fail in establishing a quorum. Quorum failures typically result when there is an even
number of control plane nodes. To learn more, check out the resource from the etcd documentation titled
[Why an odd number of cluster members](https://etcd.io/docs/v3.3/faq/#why-an-odd-number-of-cluster-members).

The exception is a planned control plane host replacement, where you temporarily run a fourth control plane host to
avoid dropping below quorum while you swap a host. Refer to
[Replace a Control Plane Edge Host](../cluster-management/control-plane-host-replacement.md) for that procedure.

:::

### Add Edge Host to Node Pool

1. Log in to [Palette](https://console.spectrocloud.com).

2. Navigate to the left **Main Menu** and select **Clusters**.

3. Use the **Cloud Types drop-down Menu** and select **Edge Native**.

4. Select the host cluster to add the registered Edge host.

5. Click on the **Nodes** tab.

6. Select the node pool to add the Edge host and click the **Edit** button.

7. Navigate to the **Edge Hosts** drop-down Menu and select your Edge host.

8. (Optional) When you select your Edge host, you can optionally specify a static IP address for the Edge host. If you
   want to specify a static IP, toggle on **Static IP** and provide the following information:

   | **Field**       | **Description**                                                                                                                     |
   | --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
   | IP Address      | The static IP address assigned to your Edge host. This should be unique within your network.                                        |
   | Default gateway | The IP address of the default gateway for your cluster network. This gateway routes traffic from your cluster to external networks. |
   | Subnet mask     | The subnet mask of your cluster network. This defines the range of IP addresses within your cluster network.                        |
   | DNS server      | The IP address of the DNS server your cluster uses for domain resolution.                                                           |

   If certain network information is already available, the corresponding fields will be pre-populated.

   If you connect the Edge host through a VLAN, provide the IP address, default gateway, and subnet mask in step 10
   instead, because entering a VLAN ID clears them.

9. (Optional) When you assign an Edge host to a node pool, if your Edge host has more than one NIC, you can optionally
   specify which Network Interface Controller (NIC) the Edge host will use to communicate with the cluster. When you
   select an Edge host, Palette displays a dropdown of all NICs present on the Edge host.

   If the NIC is configured on the Edge host network, an IP address is displayed next to the name of the NIC. If the NIC
   is not configured on the Edge host network, you can specify its IP address, default gateway, subnet mask, as well as
   DNS server to configure it.

   If you choose to change the default NIC used by your nodes, you need to make sure all the NICs in the control plane
   node pool share the same name. You also must make corresponding changes in the Kubernetes layer and the CNI layer. If
   you connect the Edge hosts to the cluster network through a VLAN, do not make these changes. Palette sets
   `cluster.kubevipArgs.vip_interface` in the Kubernetes layer to the VLAN sub-interface automatically and replaces any
   value that the cluster profile sets. Palette also sets the NIC in the CNI layer, but only if the CNI layer does not
   set one. If your CNI layer sets a NIC, remove the setting or set it to the name of the VLAN sub-interface, such as
   `ens33.200`.

   In the Kubernetes layer, enter a new parameter `cluster.kubevipArgs.vip_interface` and set its value to the name of
   the NIC used by your control plane nodes. For example, if the NIC used by the nodes in your control plane pool is
   named `ens32`, add the following two lines.

   ```yaml {2-3}
   cluster:
    kubevipArgs:
      vip_interface: "ens32"
   ```

   In the CNI layer, depending on which CNI pack you choose for your cluster profile, you need to make changes in the
   following locations.

  <Tabs>
  <TabItem value="calico" label="Calico">
  
    In the Calico pack YAML file default template, uncomment `manifests.calico.env.calicoNode.IP_AUTODETECTION_METHOD` 
    and set its value to `kubernetes-internal-ip`. This tells Calico to use the address assigned to the Kubernetes
    node. 
  
    ```yaml {11}
    manifests:
        calico:
            ...
            env:
            # Additional env variables for calico-node
            calicoNode:
                #IPV6: "autodetect"
                #FELIX_IPV6SUPPORT: "true"
                #CALICO_IPV6POOL_NAT_OUTGOING: "true"
                #CALICO_IPV4POOL_CIDR: "192.168.0.0/16"
                IP_AUTODETECTION_METHOD: "kubernetes-internal-ip"
    ```

  </TabItem>
  <TabItem value="flannel" label="Flannel">

    In the Flannel pack YAML file, add a line `- "--iface=INTERFACE_NAME"` in the default template under
    `charts.flannel.args`. Replace `INTERFACE_NAME` with the name of the NIC. For example, add the line `- "--iface=eno32`
    if the NIC name of your control plane nodes is `eno32`.

    ```yaml {8}
    charts:
        flannel:
            ...
            # flannel command arguments
            args:
            - "--ip-masq"
            - "--kube-subnet-mgr"
            - "--iface=eno32"
    ```

  </TabItem>
  
  <TabItem value="cilium" label="Cilium">
  You do not need to make any adjustments to the Cilium pack.
  </TabItem>

  <TabItem value="other" label="Other">
  If you are using other CNIs, refer to the documentation of your selected CNI and configure it to make sure that it picks the right NIC on your Edge hosts. 
  </TabItem>
  </Tabs>

:::warning

After you add the Edge host to your cluster, you cannot change its IP address or other NIC settings. To change them,
refer to the steps for each pool type in [Limitations](#limitations-1).

:::

10. (Optional) To connect the Edge host to the cluster network through a VLAN, first review
    [VLAN Sub-Interfaces](#vlan-sub-interfaces), and then complete the following steps in order.

    1. From the **NIC Name** drop-down menu, select a physical NIC. The VLAN fields are not available if you select
       **Auto** or an existing VLAN, such as `ens33.200`.

    2. Toggle on **Static IP**.

    3. Provide the following information.

       | **Field**     | **Description**                                                                                                                                                                                                                                                                                                    |
       | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
       | VLAN ID       | The ID of the VLAN that the Edge host uses to connect to the cluster network. Enter a value from 1 to 4094.                                                                                                                                                                                                        |
       | Secondary IPs | (Optional) More IP addresses for the VLAN sub-interface, in CIDR notation, such as `192.0.2.12/24`. Each address must be different from the other secondary IP addresses and from **IP Address**, and cannot be the network or broadcast address of its subnet. This field is available after you enter a VLAN ID. |

    4. Enter the **IP Address**, **Default gateway**, and **Subnet mask** of the Edge host on the VLAN. Enter them after
       the VLAN ID, because entering a VLAN ID clears these fields. Palette requires all three fields when you set a
       VLAN ID.

11. Confirm your changes.

    The Palette Edge Host agent will start the installation process. You can track the installation progress in Palette.
    The cluster overview page displays a summary of the progress. Use the **Events** tab to review detailed logs.

### Validate

1. Log in to [Palette](https://console.spectrocloud.com).

2. Navigate to the left **Main Menu** and select **Clusters**.

3. Select the host cluster you created to view its details page.

4. Review the **Cluster Status**. Ensure the **Cluster Status** field displays **Running**.

You can also use the command `kubectl get nodes` to review the status of all nodes in the cluster. Check out the
[Access Cluster with CLI](../../cluster-management/palette-webctl.md) to learn how to use `kubectl` with a host cluster.

## VLAN Sub-Interfaces

You can connect an Edge host to the cluster network through a VLAN. When you assign the Edge host to a node pool, you
select a NIC, enter a VLAN ID, and provide a static IP address on the VLAN. When the Edge host joins the cluster, it
creates a VLAN sub-interface on that NIC named `<nic-name>.<vlan-id>`, such as `enp1s0.102`. The static IP address
becomes the address of the sub-interface and the IP address of the Kubernetes node. You can also assign secondary IP
addresses to the sub-interface.

While the Edge host belongs to the cluster, the VLAN that you set in Palette replaces any other VLAN on the same NIC.
This includes VLANs that you configured in user data, the Palette Terminal User Interface (TUI), or Local UI. VLANs on
other NICs are not affected. When you remove the Edge host from the cluster or delete the cluster, the Edge host removes
the VLAN and restores the VLANs that it replaced.

The following problems can stop a cluster deployment that uses VLANs:

- If the Edge host cannot configure the VLAN, it does not join the cluster, but it continues to appear healthy. On the
  **Events** tab of the Edge host, look for the error `failed to configure the NIC VLAN`, which repeats every 60
  seconds.

- If the cluster VIP is outside the network that the Edge host can reach, the cluster deployment might stop with the
  cluster in the **Provisioning** state.

A default gateway on the VLAN does not replace the default route of the Edge host's management interface. The Edge host
uses the VLAN route as its default route only when no default route with a higher priority exists.

:::warning

Make sure that the default gateway of the VLAN is in the same subnet as the VLAN IP address. A default gateway outside
that subnet might break networking for the cluster.

If the user data of the Edge host does not configure the NIC, the NIC carries only the VLAN and has no IP address of its
own. Without an IP address, the NIC has no default route, and the Edge host might use the VLAN route as its default
route instead. To keep the IP address and route of the NIC, configure the NIC in user data. For example, set
`stylus.site.network.interfaces.<nic-name>.type` to `dhcp`, where `<nic-name>` is the name of the NIC. For more
information, refer to [Site Network Parameters](../edge-configuration/installer-reference.md#site-network-parameters).

:::

The following limitations apply to VLAN sub-interfaces:

- Only centrally managed Edge Native clusters support VLAN sub-interfaces.

- Clusters that use an [overlay network](../networking/vxlan-overlay.md) do not support VLAN sub-interfaces.

- You can configure one VLAN sub-interface for each Edge host.

- The VLAN IP address, secondary IP addresses, and default gateway must be IPv4 addresses.

- After you add an Edge host to a node pool, you cannot change its VLAN ID, secondary IP addresses, or other NIC
  settings. To change them, refer to [Limitations](#limitations).
