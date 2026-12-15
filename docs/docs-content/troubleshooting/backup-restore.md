---
sidebar_label: "Backup and Restore"
title: "Troubleshooting Steps for Cluster Backup and Restore"
description: "Troubleshooting steps for errors that occur when you create or restore a cluster backup."
icon: ""
hide_table_of_contents: false
sidebar_position: 6
tags: ["troubleshooting", "backup-restore"]
---

The following are common scenarios that you may encounter when you create or restore a cluster backup.

## Scenario - Velero Backups Fail on Clusters with ARM64 Nodes {#scenario-backup-arm64-nodes}

[Backups](../clusters/cluster-management/backup-restore/backup-restore.md) fail on
[AWS IaaS](../clusters/public-cloud/aws/create-cluster.md) and [Amazon EKS](../clusters/public-cloud/aws/eks.md)
clusters that use AWS Graviton instance types, which use the ARM64 architecture. The `kubevirt-velero-plugin` image does
not support ARM64, so its init container fails with an `exec format error`. The Velero pod does not start and stays in
an `Init` state, such as `Init:Error` or `Init:CrashLoopBackOff`.

To recover, remove the `kubevirt-velero-plugin` init container from the Velero deployment.

:::warning

The patch changes only the running Velero deployment. When Palette updates the Velero installation, such as when you
save the backup location, the init container can return, and backups fail again.

:::

### Prerequisites {#prerequisites-backup-arm64-nodes}

- You have `kubectl` access to the cluster. From the cluster **Overview** tab, download the
  [Kubeconfig](../clusters/cluster-management/kubeconfig.md) file, and then set the `KUBECONFIG` environment variable to
  point to it.

### Debug Steps {#debug-steps-backup-arm64-nodes}

1. List the init containers of the Velero deployment in order.

   ```shell
   kubectl get deployment velero --namespace cluster-<hash> --output jsonpath='{.spec.template.spec.initContainers[*].name}'
   ```

   Replace `cluster-<hash>` with the namespace of the cluster. Note the position of `kubevirt-velero-plugin` in the
   list, where the first init container is `0`.

2. Remove the `kubevirt-velero-plugin` init container.

   ```shell
   kubectl patch deployment velero --namespace cluster-<hash> --type=json --patch='[{"op":"remove","path":"/spec/template/spec/initContainers/<index>"}]'
   ```

   Replace `cluster-<hash>` with the namespace of the cluster, and replace `<index>` with the position that you noted in
   step 1.

3. Confirm that the Velero pod starts.

   ```shell
   kubectl get pods --namespace cluster-<hash>
   ```

   Replace `cluster-<hash>` with the namespace of the cluster. The `velero-` pod reports `Running` and `1/1` containers
   ready. If it remains in an `Init` state, collect the pod logs and contact your Spectro Cloud support representative.
