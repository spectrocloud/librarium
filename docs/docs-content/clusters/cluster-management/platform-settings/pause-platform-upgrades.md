---
sidebar_label: "Pause Agent Upgrades"
title: "Pause Agent Upgrades"
description: "Learn about Palette's Pause Agent Upgrades setting."
hide_table_of_contents: false
sidebar_position: 0
tags: ["clusters", "cluster management"]
---

Palette supports the **Pause Agent Upgrades** feature to exclude a cluster or a group of clusters from having their
Palette agent automatically upgraded when Palette is upgraded. This feature only pauses upgrades for Palette agents, not
updates to the clusters themselves. To hold cluster profile updates on centrally managed Edge Native clusters until an
operator releases them at the device, use the [update lock](../../edge/cluster-management/lock-profile-updates.md).

If you specify a Palette agent image in the operating system pack of your cluster profile using the `stylusPackage`
parameter, the Edge host installs that agent version when Palette applies the cluster profile. The `stylusPackage`
parameter alone does not keep the agent on that version. Unless you pause agent upgrades, Palette continues to upgrade
the agent automatically even if you set `stylusPackage`.

## Pause Agent Upgrade Scopes

Agent upgrades can be paused and resumed in the following scopes:

- Pause agent upgrades for a single cluster
- Pause agent upgrades for all clusters within a project
- Pause agent upgrades for all clusters within a tenant

When determining if the agent upgrades for one cluster is paused or not, you only need to look at the setting for the
cluster itself. Agent upgrade settings are always applied based on individual cluster settings. Project and tenant agent
upgrade settings are not inherited - instead cluster level settings are set to match _each time_ project and tenant
level settings are changed.

Pausing or resuming agent upgrades at a higher-level scope will automatically pause or resume agent upgrades in the
lower-level scopes. For example, if you pause agent upgrades at the tenant level, then agent upgrades will be paused for
all projects within that tenant, and all clusters within those projects. Similarly, if you resume upgrades at the
project level, then all clusters within that project will have their agent upgrades resumed.

This is a one-time change that happens at the moment when you pause or resume upgrades in the project or tenant scope,
and it does not mandate that the same setting be kept at the lower scopes. If you pause or resume agent upgrades in a
lower-level scope, it will override the setting from the higher-level scope. For example, even if all agent upgrades are
paused at the tenant level, you can override the tenant-level pause by resuming upgrades in a specific project or a
specific cluster.

:::warning

Overrides of agent upgrade settings are not permanent. When the pause agent settings at the project or tenant scope
change, the agent upgrade setting in the cluster or project scopes will always be set to match the higher-level scope
setting regardless. If you want to override the project or tenant level agent upgrade setting, you must change the agent
upgrade setting in the lower scope _after_ the change in the higher scope.

:::

The following table lists some example upgrade configurations and whether the Palette agent will be upgrades in those
settings. Note that only the settings at the cluster level determines whether the Palette agent will be upgraded.

| Tenant           | Project          | Cluster          | Outcome                                   |
| ---------------- | ---------------- | ---------------- | ----------------------------------------- |
| Upgrades paused  | Upgrades paused  | Upgrades enabled | Palette agent will upgrade automatically. |
| Upgrades enabled | Upgrades enabled | Upgrade paused   | Palette agent upgrades are paused.        |

### Re-Pause Agent Upgrades on All Clusters

While **Pause Agent Upgrades** is enabled for a tenant or project, the **Re-pause agent upgrades on all clusters**
button appears below the setting in **Platform Settings**. Use the button to pause agent upgrades again on all clusters
in that scope, including clusters and projects where you resumed agent upgrades after you enabled the setting. Like
other changes in a higher-level scope, the re-pause also applies to Private Cloud Gateways (PCGs) and Edge hosts in that
scope that are not part of a cluster. Refer to
[Agent Upgrades for PCG and Edge Hosts](#agent-upgrades-for-pcg-and-edge-hosts) for more information.

Palette applies the re-pause in a single action. If you disable and re-enable **Pause Agent Upgrades** instead, agent
upgrades resume on all clusters in the scope until you enable the setting again. Palette can start upgrading agents
during that time.

Palette does not restore the overrides that the re-pause replaces. To resume agent upgrades on a specific cluster or
project afterward, change its setting again.

Use the following steps to re-pause agent upgrades on all clusters in a project or tenant.

<Tabs groupId="pauseUpgrades">

<TabItem value="projectScope" label="All Clusters - Project Scope">

1. Log in to [Palette](https://console.spectrocloud.com).

2. From the left main menu, select **Project Settings**.

3. Select **Platform Settings**.

4. Select **Re-pause agent upgrades on all clusters**.

5. In the confirmation dialog, select **Confirm**.

6. To verify the re-pause, open the **Cluster Settings** of a cluster where you resumed agent upgrades, as described in
   the **Single Cluster** tab in [Validate](#validate). Its **Pause Agent Upgrades** toggle button is checked.

</TabItem>

<TabItem value="tenantScope" label="All Clusters - Tenant Scope">

1. Log in to [Palette](https://console.spectrocloud.com) as a tenant administrator.

2. From the left main menu, select **Tenant Settings**.

3. Select **Platform Settings**.

4. Select **Re-pause agent upgrades on all clusters**.

5. In the confirmation dialog, select **Confirm**.

6. To verify the re-pause, open the **Cluster Settings** of a cluster where you resumed agent upgrades, as described in
   the **Single Cluster** tab in [Validate](#validate). Its **Pause Agent Upgrades** toggle button is checked.

</TabItem>

</Tabs>

## Agent Upgrades for PCG and Edge Hosts

Aside from clusters, you can also pause the agent upgrades on PCGs and Edge hosts that are registered with Palette but
are not part of a cluster.

Since PCGs are scoped to tenants, you can pause the agent upgrades on a PCG by pausing agent upgrades on the tenant to
which the PCG is associated. You can also pause or resume upgrades for a PCG in the PCG details page through **Cluster
Settings**. Similar to clusters, pausing and resuming upgrades at the tenant level will pause or resume agent upgrades
for all PCGs in the tenant. Pausing and resuming upgrades for a PCG individually will override the tenant-level setting.

Edge hosts that are part of a cluster have their agent upgrades managed by the settings of their cluster. Edge hosts
that are not part of a cluster have their agent upgrades managed at the project and tenant level. Similar to clusters,
pausing or resuming agent upgrades at the tenant level will automatically pause or resume agent upgrades for all
projects within that tenant. However, you can override the tenant level setting by manually changing the upgrade setting
at the project level. If you pause agent upgrades, a connected Edge host also keeps its current agent version when you
add it to a cluster or use it to create one.

The following is a table showing the scopes at which you can pause agent upgrades for different objects. The same
relationship between the scopes applies: Changing the setting in a higher scope will trigger a one-time change to the
lower scopes, and changing the setting at the lower scope will override the setting in the higher scope.

|                 | Individual Cluster/PCG | Project | Tenant |
| --------------- | ---------------------- | ------- | ------ |
| Cluster         | ✅                     | ✅      | ✅     |
| PCG             | ✅                     | ❌      | ✅     |
| Idle Edge hosts | ❌                     | ✅      | ✅     |

## Agent Upgrades for Virtual Clusters

A [Palette Virtual Cluster](../../palette-virtual-clusters/palette-virtual-clusters.md) runs on a host cluster in its
cluster group. The Palette agent on a virtual cluster installs some components into the host cluster that the host
cluster's own Palette agent also manages. If the virtual cluster's agent upgrades first, it upgrades those shared
components before the host cluster's agent does. The host cluster can then no longer scale, repave, or replace its
nodes, and its virtual clusters stop applying cluster profile changes. Workloads continue to run.

:::warning

Do not let the Palette agent on a virtual cluster upgrade before the Palette agent on its host cluster. If you cannot
upgrade the Palette agent on the host cluster yet, keep **Pause Agent Upgrades** enabled on its virtual clusters.

:::

For the most control over the order, change the setting on each cluster individually. If you resume agent upgrades at
the project or tenant scope instead, the host cluster and its virtual clusters all upgrade, in no set order. To find the
setting on a cluster, refer to the **Single Cluster** tab in [Enablement](#enablement).

Use the following order to upgrade the Palette agents on a host cluster and its virtual clusters.

1. Enable **Pause Agent Upgrades** on each virtual cluster that runs on the host cluster, if it is not already enabled.

2. On the host cluster's **Overview** tab, note the version in the **Agent version** field.

3. Disable **Pause Agent Upgrades** on the host cluster.

4. Wait until the **Agent version** field on the host cluster's **Overview** tab shows a newer version. The host
   cluster's agent upgrade is then complete.

5. Disable **Pause Agent Upgrades** on the virtual clusters.

If a host cluster is already affected, disable **Pause Agent Upgrades** on the host cluster. After its agent upgrade
completes, the host cluster recovers, and its virtual clusters can finish their agent upgrades.

## Limitations

- Do not pause platform upgrades for clusters if _all_ of the following conditions apply:

  - Your cluster is an Edge cluster.
  - Your Palette/VerteX instance is on version 4.5.x or later.
  - Your agent version is older than 4.5.0.
  - Your Edge cluster has the
    [local Harbor registry](../../edge/site-deployment/deploy-custom-registries/local-registry.md) enabled.

  Using an agent version older than 4.5.0 with Palette/VerteX versions 4.5.x or later may lead to image download issues,
  issues with pushing images to the local registry, and cluster deployment issues. Ensure that you enable platform
  upgrades so your agent can be upgraded to be compatible with Palette/VerteX.

## Agent Version Drift Warning

While agent upgrades are paused, your Palette or VerteX instance continues to advance. If the management plane moves
more than two major versions ahead of a cluster's agents, that cluster falls outside the supported N-2 compatibility
window and a warning banner appears on the cluster.

The banner advises you to disable **Pause Agent Upgrades** so the agents can update to the latest version. Leaving a
cluster outside the compatibility window might make it unhealthy, so treat the banner as an action to take rather than a
notice to dismiss. Agents resume upgrading as soon as you disable the setting, which returns the cluster to a supported
state without any further action.

For background on why cluster-side components are supported two major versions behind the management plane, refer to
[CRD API Versions](../../../architecture/crd-api-versions.md).

## Prerequisites

- Cluster admin permissions or Tenant admin permissions when pausing upgrades for all clusters within tenant scope.

- An existing cluster. Follow this [tutorial](../../clusters.md) to get started.

## Enablement

Use the tabs below to view the instructions for enabling the **Pause Agent Upgrades** feature for a single cluster, all
clusters within the project scope, or all within the tenant scope.

<Tabs groupId="pauseUpgrades">

<TabItem value="singleCluster" label="Single Cluster">

1. Log in to [Palette](https://console.spectrocloud.com).

2. Navigate to the left **Main Menu** and click on **Clusters**.

3. Select your cluster.

4. Select **Settings** > **Cluster Settings**.

5. Toggle the **Pause Agent Upgrades** button to pause cluster upgrades.

6. A pop-up box will ask you to confirm the action. Click **OK**.

</TabItem>

<TabItem value="projectScope" label="All Clusters - Project Scope">

1. Log in to [Palette](https://console.spectrocloud.com).

2. Navigate to the left **Main Menu** and click on **Project Settings**.

3. Select **Platform Settings**.

4. Toggle the **Pause Agent Upgrades** button to pause upgrades for all clusters within the project scope.

5. A pop-up box will ask you to confirm the action. Click **OK**.

</TabItem>

<TabItem value="tenantScope" label="All Clusters - Tenant Scope">

1. Log in to [Palette](https://console.spectrocloud.com).

2. Navigate to the left **Main Menu** and click on **Tenant Settings**.

3. Select **Platform Settings**.

4. Toggle the **Pause Agent Upgrades** button to pause upgrades for all clusters within tenant scope.

5. A pop-up box will ask you to confirm the action. Click **OK**.

</TabItem>

<TabItem value="singlePcg" label="Single PCG" >

1. Log in to [Palette](https://console.spectrocloud.com) as a tenant administrator.

2. Navigate to the left **Main Menu** and select **Tenant Settings**.

3. Select **Private Cloud Gateways** from the **Tenant Settings Menu**

4. Click on the PCG you want to pause or resume upgrades for.

5. From the PCG details page, click **Settings** > **Cluster Settings**.

6. Toggle the **Pause Agent Upgrades** button to pause upgrades for the PCG.

7. A pop-up box will ask you to confirm the action. Click **OK**.

</TabItem>

</Tabs>

## Validate

<Tabs groupId="pauseUpgrades">

<TabItem value="singleCluster" label="Single Cluster">

1. Log in to [Palette](https://console.spectrocloud.com).

2. Navigate to the left **Main Menu** and click on **Clusters**.

3. Select your cluster.

4. From the cluster details page, click **Settings** > **Cluster Settings**.

5. The **Pause Agent Upgrades** toggle button is checked.

</TabItem>

<TabItem value="projectScope" label="All Clusters - Project Scope">

Pausing upgrades in a project also pauses agent upgrades for all Edge hosts in the project that are not part of a
cluster.

1. Log in to [Palette](https://console.spectrocloud.com).

2. Navigate to the left **Main Menu** and click on **Project Settings**.

3. Select **Platform Settings**.

4. The **Pause Agent Upgrades** toggle button is checked.

</TabItem>

<TabItem value="tenantScope" label="All Clusters - Tenant Scope">

Pausing upgrades in a Tenant also pauses agent upgrades for all Edge hosts in the tenant that are not part of a cluster,
as well as PCGs in the tenant.

1. Log in to [Palette](https://console.spectrocloud.com).

2. Navigate to the left **Main Menu** and click on **Tenant Settings**.

3. Select **Platform Settings**.

4. The **Pause Agent Upgrades** toggle button is checked.

</TabItem>

<TabItem value="singlePcg" label="Single PCG" >

1. Log in to [Palette](https://console.spectrocloud.com) as a tenant administrator.

2. Navigate to the left **Main Menu** and select **Tenant Settings**.

3. Select **Private Cloud Gateways** from the **Tenant Settings Menu**

4. Click on the PCG you want to pause or resume upgrades for.

5. From the PCG details page, click **Settings** > **Cluster Settings**.

6. The **Pause Agent Upgrades** toggle button is checked.

</TabItem>

</Tabs>
