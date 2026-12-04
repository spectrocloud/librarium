---
sidebar_label: "Resource Management"
title: "Resource Management"
description: "Learn how to monitor workload resource consumption and implement resource quotas for your workspace."
hide_table_of_contents: false
sidebar_position: 20
tags: ["workspace", "resource-management"]
---

Workspaces give you a unified view of resource consumption in specified namespaces across all clusters in the workspace.
Additionally, you can implement resource quotas for the workspace as a whole, or for individual namespaces. Palette
enforces namespace quotas with the Kubernetes ResourceQuota and LimitRange objects. Refer to
[Resource Quotas](https://kubernetes.io/docs/concepts/policy/resource-quotas/) and
[Limit Ranges](https://kubernetes.io/docs/concepts/policy/limit-range/) in the Kubernetes documentation to learn more.

## Monitor Resource Consumption

Workspaces allow you to view the workloads such as pods, deployments, daemon sets, and stateful sets in the namespaces
that comprise the workspace.

In the workspace details page, the landing **Namespaces** tab give you an overview of how much resources are consumed by
each namespace. The **CPU** and **Memory** column display the total CPU and memory consumed by the namespaces with the
same name in the entire workspace.

You can view more workloads by selecting the corresponding tab. For example, select the **Pods** tab if you want to
monitor pod workloads. Each tab will show you the CPU and memory consumption of the corresponding workload in the entire
workspace.

| **Resource**           | **Available Information**                                                                                                        |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Namespaces**         | CPU and memory utilization of the namespace in each cluster.                                                                     |
| **Pods**               | Lists all the pods in a particular namespace with cluster names with detailed health status, age, and resource utilization.      |
| **Deployments**        | All deployments in the namespaces included in the workspace and their age, pods, and resource utilization.                       |
| **DaemonSets**         | All daemon set in the namespaces included in the workspace and their age, pods, and resource utilization.                        |
| **StatefulSets**       | All the active StatefulSets in the namespaces included in the workspace and their age, pods, replicas, and resource utilization. |
| **Jobs**               | All jobs in the namespaces included in the workspace and their status.                                                           |
| **CronJobs**           | All cron jobs in the namespaces included in the workspace and their status.                                                      |
| **RoleBinding**        | All role bindings in the namespaces included in the workspace, including the role name and the subject name.                     |
| **ClusterRoleBinding** | All cluster role bindings in the clusters included in the workspace.                                                             |

## Implement Resource Quotas

You can implement resource quotas on an entire workspace or on individual namespaces.

Palette enforces namespace resource quotas with the following Kubernetes objects in each namespace, on every cluster in
the workspace.

| **Object**    | **Name**                      | **Description**                                                                                                                                                                                                                                                            |
| ------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ResourceQuota | `spectro-workspace`           | Sets the `limits.cpu`, `limits.memory`, and `nvidia.com/gpu` hard limits from the **CPU Allocation**, **Memory Allocation**, and **GPU Allocation** values for that cluster. Palette applies it when you set at least one value and sets only the limits that you specify. |
| LimitRange    | `spectro-default-limit-range` | Assigns a default limit of 0.5 CPU and 512 Mi memory, and a default request of 0.1 CPU and 64 Mi memory, to each container that does not set its own. Palette applies it when you set a CPU or memory allocation.                                                          |

The **Workspace Quota** is not a Kubernetes object. Instead, Palette rejects namespace allocations whose total, across
all namespaces and clusters in the workspace, exceeds the workspace quota.

Palette treats each GB in **Memory Allocation** as 1 Gi, so a value of 1 GB appears as `1Gi` in the ResourceQuota. If a
workload needs more than 0.5 CPU or 512 Mi memory per container, set resource limits in its manifest.

### Prerequisites

- An active Palette workspace. Refer to [Create a Workspace](../adding-a-new-workspace.md) to learn how to create one.

- You are logged in as a Palette user that has the permission to modify workspaces. For more information, refer to
  [Permissions](../../user-management/palette-rbac/permissions.md).

### Limitations

- When using **GPU Allocation**, NVIDIA is the only supported vendor.

### Procedure

1. Log in to [Palette](https://console.spectrocloud.com).

2. In the **drop-down Menu** at the top of the page, choose the project that has your workspace.

3. On the left **Main Menu**, click **Workspaces**.

4. Click on the workspace you want to update.

5. Click **Settings** in the upper-right corner.

6. Click **Namespaces**.

<!-- vale off -->

7. Under **Workspace Quota**, use **Maximum CPU**, **Maximum Memory**, and **Maximum GPU** to set the total CPUs, memory
   in GB, and GPUs that the entire workspace can consume. The default value is 0, which imposes no limit.

   ![Workspace Settings pane displaying Workspace Quota section of Namespaces tab](/workspace-management_resource-management_4-7.webp)

8. _(Optional)_ To limit resource use per namespace, select the three-dot menu on the namespace, and then select
   **Edit**. In the **Edit Namespace** dialog box, enter the CPU, memory, and GPU limits in the **CPU Allocation**,
   **Memory Allocation**, and **GPU Allocation** fields. Set **CPU Allocation** and **Memory Allocation** together, or
   leave both empty. The **Cluster quota** table shows the same values for each cluster in the workspace.

   :::danger

   If you select **Remove** from the three-dot menu of a namespace, Palette handles each cluster based on whether
   Palette created the namespace on that cluster. On clusters where Palette created the namespace, Palette deletes the
   namespace and all the resources in it. On clusters where the namespace existed before you added it to the workspace,
   Palette removes only the resource quota, and the namespace remains.

   To keep the namespace and remove only its resource quota, set its allocations to 0 instead.

   :::

   When using **GPU Allocation** you must use a whole number and must select the vendor from the dropdown. You must also
   ensure that the appropriate GPU device plugin is installed and compatible with your nodes to enforce the quota as
   Palette does not verify GPU vendor selection.

   :::info

   At this time, NVIDIA is the only supported vendor.

   :::

   ![Workspace Settings pane displaying Workspace Quota section with values](/workspace-management_workspace-quota_4-7.webp)

   By default, the namespace in each cluster has the same resource limit. You can change this and enter the limit on the
   namespace in one particular cluster. You must ensure that resources configured to individual namespaces do not exceed
   the workspace quota when added together.

   For example, if you have two clusters in the workspace and impose a workspace-level quota of 8 Gi of memory, 8 CPUs,
   and 8 GPUs; and when each instance of the namespace in each cluster is added together, the total memory, CPU, and GPU
   quota cannot exceed 8 Gi of memory, 8 CPUs, and 8GPUs.

   The following resource quota configuration is not allowed for a workspace with 8 Gi of memory, 8 CPUs, and 8 GPUs
   because the resource quotas add up to 11 Gi, 11 CPUs, and 11 GPUs.

   |             | Cluster 1            | Cluster 2            |
   | ----------- | -------------------- | -------------------- |
   | Namespace 1 | 4 Gi, 4 CPUs, 4 GPUs | 4 Gi, 4 CPUs, 4 GPUs |
   | Namespace 2 | 2 Gi, 2 CPU, 2 GPUs  | 1 Gi, 1 CPU, 1 GPU   |

   ![Workspace Settings pane displaying Workspace Quota section with values over quota](/workspace-management_workspace-over-quota_4-7.webp)

   The following resource quota configuration is allowed because the total quota is 8 Gi, 8 CPUs, and 8 GPUs.

   |             | Cluster 1            | Cluster 2            |
   | ----------- | -------------------- | -------------------- |
   | Namespace 1 | 2 Gi, 2 CPUs, 2 GPUs | 2 Gi, 2 CPUs, 2 GPUs |
   | Namespace 2 | 3 Gi, 3 CPU, 3 GPUs  | 1 Gi, 1 CPU, 1 GPU   |

   ![Workspace Settings pane displaying Workspace Quota section with values within quota](/workspace-management_workspace-within-quota_4-7.webp)

9. If you edited a namespace, select **Confirm** in the **Edit Namespace** dialog box.

10. Select **Save Changes**.

<!-- vale on -->

### Validate

1. Connect to a cluster in your workspace using kubectl. For more information, refer to
   [Access Cluster with kubectl](../../clusters/cluster-management/palette-webctl.md).

2. Issue the following command to view the resource quotas created for your cluster. Confirm that the corresponding
   resource quotas have been created. You may also use the `--namespace` flag to choose a specific namespace to examine.

   ```shell
   kubectl get resourcequota --all-namespaces
   ```
