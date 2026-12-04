---
sidebar_label: "Namespace Management"
title: "Namespace Management"
description: "Learn how to create and delete a namespace and assign resource quotas."
hide_table_of_contents: false
sidebar_position: 120
tags: ["clusters", "cluster management"]
---

In Kubernetes, namespaces provide a way to isolate groups of resources within a single cluster. Some of the benefits of
namespaces are:

<br />

- They can be used to partition resources among multiple users via resource quota – where each namespace has its own set
  of resources – without having to set up multiple physical clusters.

- You can configure Role-Based Access Control (RBAC) based on namespaces. For information about configuring namespaces
  and RBAC, check out [RBAC and NS Support](cluster-rbac.md).

- Namespaces can be used for different purposes such as testing, development, and production.

- You can use namespaces to help prevent resource naming conflicts. Resource names must be unique within a namespace but
  not across namespaces.

- In environments that have hybrid containerized and virtualized applications, a separate namespace can be used to
  isolate virtual machines (VMs). For information about a VM environment in Palette, check out
  [Virtual Machine Management](../../vm-management/vm-management.md).

## Create a Namespace

The following steps will guide you on how to create a namespace.

### Prerequisites

- An active cluster.

- Permission to create a namespace.

- A unique namespace name.

### Limitations

- When using **GPU Allocation**, NVIDIA is the only supported vendor.

### Create a Namespace in a Cluster

1. Log in to [Palette](https://console.spectrocloud.com) as a tenant admin.

2. Navigate to the left **Main Menu** and click on **Clusters**.

3. Select the cluster in which you want to create a namespace.

4. Navigate to the **Workloads** > **Namespaces** tab, and click the **Manage Namespaces** button.

   The **Settings** pane displays with **RBAC** preselected and the **Namespaces** tab opened by default.

   ![Cluster Settings pane with the location where the namespace is listed](/clusters_cluster-management_namespace-create_4-7.webp)

5. Select **Add Namespace**.

6. In the **Add Namespace** dialog box, enter a unique namespace name in the **Namespace name or Regex** field.

   To apply role bindings to all existing namespaces that match a pattern, enter a regular expression instead. Palette
   does not create namespaces or apply resource quotas for a regular expression.

   ![Cluster Settings pane showing how to add new namespace](/clusters_cluster-management_ns-resource-quota_4-7.webp)

7. _(Optional)_ Specify resource quotas in the same dialog box, or assign them later. To learn how, refer to
   [Assign Resource Quotas](namespace-management.md#assign-resource-quotas).

   For details on how to configure RBAC for namespaces, refer to the
   [RBAC and NS Support](cluster-rbac.md#palette-roles-and-kubernetes-roles) guide.

8. Select **Confirm**. The namespace appears in the **Namespace Quota** table.

9. Select **Save Changes**. If the namespace does not exist in the cluster, Palette creates it.

### Validate

Validate that the namespace was successfully created.

1. Log in to [Palette](https://console.spectrocloud.com) as a tenant admin.

2. Navigate to the left **Main Menu** and click on **Clusters**.

3. Select the cluster that contains the namespace you created and view its details.

4. In the **Settings** pane, click **Cluster Settings**, and then select **RBAC** > **Namespaces** tab.

   The namespace you created will be listed under **Namespace Quota**.

## Assign Resource Quotas

You can assign resource quotas for resource sharing among multiple users who have access to a namespace. Palette
enforces each resource quota with the following Kubernetes objects in the namespace.

| **Object**                                                                   | **Name**                      | **Description**                                                                                                                                                                                                                                           |
| ---------------------------------------------------------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [ResourceQuota](https://kubernetes.io/docs/concepts/policy/resource-quotas/) | `spectro-clusterrbac`         | Sets the `limits.cpu`, `limits.memory`, and `nvidia.com/gpu` hard limits from the **CPU Allocation**, **Memory Allocation**, and **GPU Allocation** values. Palette applies it when you set at least one value and sets only the limits that you specify. |
| [LimitRange](https://kubernetes.io/docs/concepts/policy/limit-range/)        | `spectro-default-limit-range` | Assigns a default limit of 0.5 CPU and 512 Mi memory, and a default request of 0.1 CPU and 64 Mi memory, to each container that does not set its own. Palette applies it when you set a CPU or memory allocation.                                         |

Palette treats each GB in **Memory Allocation** as 1 Gi, so a value of 1 GB appears as `1Gi` in the ResourceQuota. If a
workload needs more than 0.5 CPU or 512 Mi memory per container, set resource limits in its manifest.

### Prerequisites

- A running cluster with at least one namespace.

### Assign Resource Quotas to a Namespace

1. Log in to [Palette](https://console.spectrocloud.com) as a tenant admin.

2. Navigate to the left **Main Menu** and click on **Clusters**.

3. Select the cluster with the namespace to which you will assign cluster quotas.

4. Navigate to the **Workloads** > **Namespaces** tab, and click the **Manage Namespaces** button.

5. The **Settings** pane displays with **RBAC** > **Namespaces** preselected.

6. In the **Namespace Quota** table, select the three-dot menu on the namespace, and then select **Edit**.

<!-- vale off -->

7. In the **Edit Namespace** dialog box, specify the resources to allocate to the namespace.

   | **Field**             | **Description**                                                      |
   | --------------------- | -------------------------------------------------------------------- |
   | **CPU Allocation**    | The total CPU limit, in CPUs, for all containers in the namespace.   |
   | **Memory Allocation** | The total memory limit, in GB, for all containers in the namespace.  |
   | **GPU vendor**        | The GPU vendor. Required when you set **GPU Allocation**.            |
   | **GPU Allocation**    | The number of GPUs to allocate to the namespace. Use a whole number. |

   Set **CPU Allocation** and **Memory Allocation** together, or leave both empty.

   To enforce the GPU quota, ensure that a compatible GPU device plugin is installed on your nodes. Palette does not
   verify the GPU vendor that you select.

   :::info

   Currently, NVIDIA is the only supported vendor.

   :::

8. Select **Confirm**.

9. Once you have made all needed changes, select **Save Changes**.

<!-- vale on -->

### Validate {#validate-assign-resource-quotas}

Use `kubectl` to confirm that Palette applied the resource quota to the namespace. Download the kubeconfig file of the
cluster and set the `KUBECONFIG` environment variable. Refer to
[Access Cluster Using Kubeconfig](palette-webctl.md#access-cluster-with-cli) to learn how to download the kubeconfig
file.

```shell
export KUBECONFIG=<path-to-kubeconfig>
```

Replace `<path-to-kubeconfig>` with the path to the kubeconfig file.

1. Issue the following command to view the ResourceQuota for the namespace. The `spec.hard` section lists the limits
   that you set.

   ```shell
   kubectl get resourcequota spectro-clusterrbac --namespace <namespace-name> --output yaml
   ```

   Replace `<namespace-name>` with the name of the namespace. The following example output shows a namespace with a
   **CPU Allocation** of 2 and a **Memory Allocation** of 4.

   ```text hideClipboard title="Example Output"
   ...
   spec:
     hard:
       limits.cpu: "2"
       limits.memory: 4Gi
   ...
   ```

2. If you set a CPU or memory allocation, issue the following command to view the default container limits and requests.

   ```shell
   kubectl get limitrange spectro-default-limit-range --namespace <namespace-name> --output yaml
   ```

   Replace `<namespace-name>` with the name of the namespace.

   ```text hideClipboard title="Example Output"
   ...
   spec:
     limits:
     - default:
         cpu: 500m
         memory: 512Mi
       defaultRequest:
         cpu: 100m
         memory: 64Mi
       type: Container
   ```

## Delete a Namespace

When you delete a namespace that Palette created, Palette also deletes all the resources within the namespace, such as
pods, services and endpoints, config maps, and more. If the namespace existed in the cluster before you added it in
Palette, Palette deletes only the resource quota that it applied, and the namespace remains in the cluster.

### Prerequisites

- Ensure that no other resources depend on the namespace being deleted.

### Delete a Namespace from a Cluster

1. Navigate to the left **Main Menu** and click on **Clusters**.

2. Select the cluster in which you want to create a namespace.

3. Navigate to the **Workloads** > **Namespaces** tab, and click the **Manage Namespaces** button. The **Settings** pane
   displays with **RBAC** preselected and the **Namespaces** tab opened by default.

4. Click the three-dot menu on the namespace you want to delete and select **Remove**.

5. In the confirmation dialog box, select **OK**.

6. Select **Save Changes**.

### Validate

Validate that the namespace was successfully deleted.

1. Log in to [Palette](https://console.spectrocloud.com) as a tenant admin.

2. Navigate to the left **Main Menu** and click on **Clusters**.

3. Select the cluster that contains the namespace you want to delete and view its details.

4. In the **Settings** pane, select **Cluster Settings**, and then select **RBAC** > **Namespaces** tab.

The namespace you created is no longer listed under **Namespace Quota**.
