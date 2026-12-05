---
sidebar_label: "Troubleshooting"
title: "Troubleshooting VM Launchpad"
description: "Troubleshooting steps for common PaletteAI VM Launchpad scenarios."
icon: ""
hide_table_of_contents: false
sidebar_position: 20
tags: ["vmo", "vm launchpad", "troubleshooting"]
---

This page provides troubleshooting guidance for common scenarios you may encounter when using the
[PaletteAI VM Launchpad](./vm-launchpad.md).

## Scenario - DRBD Volumes Fail to Attach After an Upgrade on FIPS Appliances

After you upgrade a FIPS VM Launchpad appliance to version 4.10.27 or later, one or more of the following symptoms can
occur after a node restarts.

- VMs or pods that use Piraeus volumes do not start, because their volumes do not attach.

- The LINSTOR error reports contain `Failed to adjust DRBD resource`, `Failure: (162) Invalid configuration request`,
  and `transport net_conf_change failed: -22`.

This occurs because version 4.10.27 turns on TLS for DRBD replication traffic, and DRBD cannot switch a connected volume
to TLS. Volumes that existed before the upgrade keep using plain TCP until a node restarts, and then LINSTOR cannot
apply the TLS setting to them. To recover, set the affected volumes to plain TCP. To prevent this issue, set the
existing volumes to plain TCP before you upgrade. Refer to
[Prepare Existing DRBD Volumes for an Upgrade](./infrastructure/drbd-upgrade-preparation.md).

:::danger

This issue does not affect the data on the replicas. Do not take any of the following actions:

- Run `drbdadm invalidate` or any command with the `--discard-my-data` option.

- Delete the PersistentVolumeClaim (PVC), PersistentVolume (PV), or VolumeAttachment of an affected volume.

- Use the `suspend-io`, `disconnect`, and `adjust` sequence from the upstream Piraeus TLS guide.

:::

### Prerequisites {#prerequisites-drbd-tls}

- You have `kubectl` access to the VM Launchpad cluster. From the cluster **Overview** tab, download the
  [Kubeconfig](../../clusters/cluster-management/kubeconfig.md) file, and then set the `KUBECONFIG` environment variable
  to point to it.

### Debug Steps {#debug-steps-drbd-tls}

1. List the LINSTOR error reports.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor error-reports list
   ```

2. Display an error report, and check whether it contains `transport net_conf_change failed: -22`.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor error-reports show <report-id>
   ```

   Replace `<report-id>` with the ID of an error report from step 1. The `Failed to adjust DRBD resource` message names
   the affected resource. If no error report contains `transport net_conf_change failed: -22`, this scenario does not
   apply.

3. Set the `DrbdOptions/Net/tls` property to `no` on the resource definition of the affected resource. LINSTOR applies
   the change to the volume, which then reconnects over plain TCP.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
     linstor resource-definition set-property <resource-name> DrbdOptions/Net/tls no
   ```

   Replace `<resource-name>` with the name of the resource from step 2. Repeat steps 2 and 3 for each error report that
   contains `transport net_conf_change failed: -22`.

4. Confirm that the volume attaches.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor resource list --resources <resource-name>
   ```

   Replace `<resource-name>` with the name of the resource from step 2. The `State` column shows `UpToDate` for each
   resource that stores data and `Diskless` for each resource that a node accesses over the network. The VMs and pods
   that use the volume start. If a volume still does not attach, contact your Spectro Cloud support representative.

## Scenario - Appliance Installation or Upgrade Stalls on the SeaweedFS Pack

During the installation or upgrade of a VM Launchpad appliance, one or more of the following symptoms occur.

- In Local UI, the SeaweedFS application stays **In Progress**, and the applications that depend on it, such as Zot, do
  not install.

- The appliance installation or upgrade does not finish.

- The `seaweedfs-bucket-init-v2` Job in the `seaweedfs` namespace shows the `Failed` status.

Local UI reports the SeaweedFS pack as not ready with the reason `PackServiceNotReady`, and the cluster stays in the
`AddOnDeploying` state.

This occurs because the `seaweedfs-bucket-init-v2` Job failed. The SeaweedFS pack runs this Job to create the `zot` and
`vmo-packages` buckets, where Zot and VM Launchpad keep their data. Palette waits for the Job to complete before it
marks the SeaweedFS pack as ready and installs the packs that depend on it. A failed Job keeps its `Failed` status, and
Palette does not run it again. When you delete the Job, Palette recreates it, and the new Job runs from the start.

The Job fails in one of the following cases.

- SeaweedFS does not respond in time. The Job waits for SeaweedFS for up to 2 hours on FIPS appliances and up to 30
  minutes on non-FIPS appliances. Deleting the Job after SeaweedFS starts resolves this case.

- The `seaweedfs-0` pod, which handles every S3 request from Zot and VM Launchpad, has no data in a bucket while another
  SeaweedFS pod has data in it. The Job stops instead of creating the bucket, because Zot would otherwise serve an empty
  registry. Deleting the Job does not resolve this case.

Follow the steps in this section in both cases, because the logs of the new Job show which case applies. In the first
case, the new Job completes, and the installation or upgrade resumes. In the second case, stop at step 3 of
[Recreate the Job](#recreate-the-job), and contact your Spectro Cloud support representative.

### Prerequisites {#prerequisites-seaweedfs-bucket-init}

- You have `kubectl` access to the VM Launchpad cluster. From the cluster **Overview** tab, download the
  [Kubeconfig](../../clusters/cluster-management/kubeconfig.md) file, and then set the `KUBECONFIG` environment variable
  to point to it.

### Confirm the Cause {#confirm-the-cause-seaweedfs-bucket-init}

1. Check the conditions of the `seaweedfs-bucket-init-v2` Job.

   ```bash
   kubectl --namespace seaweedfs get job seaweedfs-bucket-init-v2 \
     --output jsonpath='{range .status.conditions[*]}{.type}{"\t"}{.reason}{"\n"}{end}'
   ```

   Continue if the output includes a line that starts with `Failed`, followed by the reason `BackoffLimitExceeded` or
   `DeadlineExceeded`.

   - If the output is empty, the Job is still running. Wait for it to finish, and then check again.

   - If the output includes `Complete`, the Job is not the cause, and this scenario does not apply. If the installation
     or upgrade still does not finish, contact your Spectro Cloud support representative.

   - If the command returns an error that starts with `Error from server (NotFound)`, wait a minute, and then check
     again, because Palette recreates a deleted Job within a minute. If the Job still does not exist, contact your
     Spectro Cloud support representative.

2. List the SeaweedFS pods.

   ```bash
   kubectl --namespace seaweedfs get pods
   ```

   Continue when every `seaweedfs-<n>` pod shows `Running` in the `STATUS` column, and the two numbers in its `READY`
   column match. If a SeaweedFS pod stays in another state, contact your Spectro Cloud support representative.

### Recreate the Job

1. Delete the `seaweedfs-bucket-init-v2` Job.

   ```bash
   kubectl --namespace seaweedfs delete job seaweedfs-bucket-init-v2
   ```

2. Wait for Palette to recreate the Job, which typically takes about 10 seconds and no more than a minute. Repeat the
   following command until it lists the `seaweedfs-bucket-init-v2` Job.

   ```bash
   kubectl --namespace seaweedfs get job seaweedfs-bucket-init-v2
   ```

3. Follow the logs of the new Job. The logs of the failed Job are no longer available.

   ```bash
   kubectl --namespace seaweedfs logs job/seaweedfs-bucket-init-v2 --follow
   ```

   When the Job completes, the final output starts with `bucket-init complete; current buckets:` and lists the `zot` and
   `vmo-packages` buckets.

   If the output includes `zot would serve an empty registry` or `could not count entries`, stop here, and do not delete
   the Job again. Contact your Spectro Cloud support representative.

### Verify the SeaweedFS Pack

1. Check the conditions of the `seaweedfs-bucket-init-v2` Job.

   ```bash
   kubectl --namespace seaweedfs get job seaweedfs-bucket-init-v2 \
     --output jsonpath='{range .status.conditions[*]}{.type}{"\t"}{.reason}{"\n"}{end}'
   ```

   The output includes a line that starts with `Complete`.

2. In Local UI, check the cluster **Overview** tab. The SeaweedFS application shows **Running**.

The appliance installation or upgrade then resumes on its own, and Palette installs the packs that depend on SeaweedFS.

## Scenario - Image Pulls and Package Uploads Fail After a Registry Password Change

After the registry password of a VM Launchpad appliance changes, one or more of the following symptoms occur.

- Image pulls through the Zot registry fail.
- Package uploads and downloads in VM Launchpad fail with an error that starts with `Upload failed:`.
- The Zot pods restart repeatedly and show as not ready.
- VM Launchpad shows a banner that starts with `Package storage is ephemeral`.
- The Zot and VM Launchpad logs show the S3 error `SignatureDoesNotMatch`.

Local UI does not report a problem.

This occurs because SeaweedFS, the object store where Zot and VM Launchpad keep their data, still uses the old password.
Zot and VM Launchpad use the registry password as their SeaweedFS secret key. You change the registry password in the
**Registry Password** field of the [Container Registry](./install.md#container-registry) settings, or in the matching
cluster profile variable in Palette. Zot and VM Launchpad then restart and use the new password. SeaweedFS reads the
password only when it starts, so it keeps the old password and rejects both, while it still shows as ready. This applies
to FIPS and non-FIPS appliances.

To resolve the issue, restart SeaweedFS so that it reads the new password, as described in the following steps.

An upgrade of a non-FIPS appliance can also change the SeaweedFS secret key. In that case, the upgrade restarts
SeaweedFS by itself, and the symptoms might appear for a few minutes until every SeaweedFS pod has restarted. Use the
following steps only if the symptoms continue after that.

### Prerequisites {#prerequisites-registry-password}

- You have `kubectl` access to the VM Launchpad cluster. From the cluster **Overview** tab, download the
  [Kubeconfig](../../clusters/cluster-management/kubeconfig.md) file, and then set the `KUBECONFIG` environment variable
  to point to it.

### Confirm the Cause {#confirm-the-cause-registry-password}

1. Check the Zot logs for the S3 errors `SignatureDoesNotMatch`, `InvalidAccessKeyId`, and `AccessDenied`.

   ```bash
   kubectl --namespace zot-system logs deployment/zot --since=1h | grep --extended-regexp 'SignatureDoesNotMatch|InvalidAccessKeyId|AccessDenied'
   ```

2. Check the VM Launchpad logs for the same errors.

   ```bash
   kubectl --namespace vm-dashboard logs deployment/vmo-manager --since=1h | grep --extended-regexp 'SignatureDoesNotMatch|InvalidAccessKeyId|AccessDenied'
   ```

   Continue if either log lists one of these errors. If neither log lists them, this scenario does not apply.

3. List the SeaweedFS pods.

   ```bash
   kubectl --namespace seaweedfs get pods
   ```

   Check the `AGE` column. If the SeaweedFS pods started before the registry password changed, they still use the old
   password. If they started after it, for example during a non-FIPS upgrade, and the errors continue, restart SeaweedFS
   anyway.

### Restart SeaweedFS

1. Restart SeaweedFS. Image pulls through Zot fail until the restart finishes.

   ```bash
   kubectl --namespace seaweedfs rollout restart statefulset/seaweedfs
   ```

2. Wait for the restart to finish. The command returns when every SeaweedFS pod runs with the new password, and the last
   line of its output starts with `statefulset rolling update complete`.

   ```bash
   kubectl --namespace seaweedfs rollout status statefulset/seaweedfs
   ```

3. On a FIPS appliance, check whether a `zot-legacy` pod exists. On a non-FIPS appliance, skip to step 5.

   ```bash
   kubectl --namespace zot-system get pod zot-legacy
   ```

   If the output starts with `Error from server (NotFound)`, skip to step 5.

4. On a FIPS appliance, delete the `zot-legacy` pod. It reads the password only when it starts, and Palette recreates
   it.

   ```bash
   kubectl --namespace zot-system delete pod zot-legacy
   ```

5. _(Optional)_ Restart Zot to skip the back-off delay of Zot pods that failed during the SeaweedFS restart. Without a
   restart, the pods recover on their own.

   ```bash
   kubectl --namespace zot-system rollout restart deployment/zot
   ```

### Verify Image Pulls and Package Uploads

1. Wait 5 minutes after the SeaweedFS restart finishes, and then check the Zot logs for S3 errors.

   ```bash
   kubectl --namespace zot-system logs deployment/zot --since=5m | grep --extended-regexp 'SignatureDoesNotMatch|InvalidAccessKeyId|AccessDenied'
   ```

   The command returns no output. If it still lists errors, contact your Spectro Cloud support representative.

2. In VM Launchpad, retry the action that failed, such as a package upload in **Image Catalog** > **Packages**. The
   action succeeds.

3. If package uploads or downloads still fail, restart VM Launchpad, and then retry the action.

   ```bash
   kubectl --namespace vm-dashboard rollout restart deployment/vmo-manager
   ```

## Scenario - Appliance Upgrade Stalls When Keycloak Database Replicas Share a Node

On non-FIPS VM Launchpad appliances, an upgrade to a version earlier than 4.10.27 can stall while it drains a node. The
node shows the `SchedulingDisabled` status, and one `keycloak-db-*` pod stays in the `Pending` state.

This occurs because both replicas of the Keycloak database store their data on the drained node. The Keycloak database
runs as a CloudNativePG cluster of one primary and two replicas. Each instance stores its data on a volume, and a local
volume ties that data to a single node. When the upgrade drains the node, one replica stops and cannot start on another
node, because its volume is tied to the drained node. The PodDisruptionBudget of the database requires at least one
healthy replica and does not count the primary. As a result, the upgrade cannot stop the second replica either.

Starting with version 4.10.27, the replicas run on separate nodes, and the upgrade to version 4.10.27 first moves
replicas that share a node to separate nodes. If an upgrade to an earlier version stalls, use the following steps to
rebuild the `Pending` replica on another node. The steps keep its old volume and leave the primary running.

:::warning

This procedure covers only a CloudNativePG cluster with three instances, where two instances are healthy and one
`Pending` replica uses a single data volume. If your cluster differs, or if anything in the following steps does not
match what you observe, stop and contact your Spectro Cloud support representative.

Do not delete the database's PodDisruptionBudget to unblock the upgrade.

:::

### Prerequisites {#prerequisites-database-replicas}

- You have `kubectl` access to the affected VM Launchpad cluster. From the cluster **Overview** tab, download the
  [Kubeconfig](../../clusters/cluster-management/kubeconfig.md) file, and then set the `KUBECONFIG` environment variable
  to point to it.

- Run every command in this scenario from the same terminal session. The steps set environment variables, such as `NS`,
  `CLUSTER`, `POD`, `PVC`, and `PV`, that later steps reuse.

### Confirm the Cause

1. List the CloudNativePG clusters. On VM Launchpad appliances, the output lists the `keycloak-db` cluster in the
   `keycloak` namespace.

   ```bash
   kubectl get clusters.postgresql.cnpg.io --all-namespaces
   ```

2. Set the namespace and the name of the Keycloak database cluster.

   ```bash
   NS=keycloak
   CLUSTER=keycloak-db
   ```

3. List the database pods with their roles and nodes.

   ```bash
   kubectl --namespace "$NS" get pods --selector "cnpg.io/cluster=$CLUSTER" \
     --output wide --label-columns cnpg.io/instanceRole
   ```

   ```shell hideClipboard title="Example Output"
   NAME            READY   STATUS    RESTARTS   AGE     IP            NODE                                    NOMINATED NODE   READINESS GATES   INSTANCEROLE
   keycloak-db-1   0/1     Pending   0          14m     <none>        <none>                                  <none>           <none>            replica
   keycloak-db-2   1/1     Running   0          6h18m   192.0.2.172   edge-000000000000000000000000000000b2   <none>           <none>            primary
   keycloak-db-3   1/1     Running   0          5h47m   192.0.2.62    edge-000000000000000000000000000000a1   <none>           <none>            replica
   ```

   Identify the primary and the two replicas. One replica is `Pending`. A `Pending` pod might not show a node. You
   confirm its node through its volume in
   [Find the Volume of the Pending Replica](#find-the-volume-of-the-pending-replica). In the example output,
   `keycloak-db-2` is the primary, `keycloak-db-1` is the `Pending` replica, and `keycloak-db-3` is the other replica.

4. Check the cluster status.

   ```bash
   kubectl --namespace "$NS" get cluster.postgresql.cnpg.io "$CLUSTER" \
     --output 'custom-columns=PRIMARY:.status.currentPrimary,TARGET:.status.targetPrimary,READY:.status.readyInstances,INSTANCES:.spec.instances'
   ```

   ```shell hideClipboard title="Example Output"
   PRIMARY         TARGET          READY   INSTANCES
   keycloak-db-2   keycloak-db-2   2       3
   ```

   Continue only if `INSTANCES` is `3`, `READY` is `2`, and `PRIMARY` and `TARGET` show the same pod.

5. List the nodes.

   ```bash
   kubectl get nodes --output wide
   ```

   The node that the upgrade is draining shows `SchedulingDisabled` in the `STATUS` column, such as
   `Ready,SchedulingDisabled`.

### Find the Volume of the Pending Replica

1. Set the name of the `Pending` replica pod. Select the replica, not the primary.

   ```bash
   POD="<pending-replica-pod>"
   ```

   Replace `<pending-replica-pod>` with the name of the `Pending` replica, such as `keycloak-db-1`.

2. List the volumes of the pod.

   ```bash
   kubectl --namespace "$NS" get pod "$POD" \
     --output jsonpath='{range .spec.volumes[*]}{.name}{"\t"}{.persistentVolumeClaim.claimName}{"\n"}{end}'
   ```

   Stop if any volume other than `pgdata` shows a claim name in the second column.

3. Find the data PVC and the PersistentVolume (PV) bound to it.

   ```bash
   PVC=$(kubectl --namespace "$NS" get pod "$POD" \
     --output jsonpath='{.spec.volumes[?(@.name=="pgdata")].persistentVolumeClaim.claimName}')
   PV=$(kubectl --namespace "$NS" get pvc "$PVC" --output jsonpath='{.spec.volumeName}')
   printf 'Pod: %s\nPVC: %s\nPV: %s\n' "$POD" "$PVC" "$PV"
   kubectl --namespace "$NS" get pvc "$PVC" --output wide
   kubectl describe pv "$PV"
   ```

   Stop if `PVC` or `PV` is empty, or if the PVC is not `Bound`.

4. In the `kubectl describe pv` output, confirm the following. If any check fails, stop and contact your Spectro Cloud
   support representative.

   - The `Node Affinity` field names the `SchedulingDisabled` node from [Confirm the Cause](#confirm-the-cause).

   - The other replica runs on that same node, as listed in step 3 of [Confirm the Cause](#confirm-the-cause).

   - The `StorageClass` field is `spectro-storage-class`, the node-local storage class of non-FIPS appliances.

   The following example output shows only the relevant fields.

   ```shell hideClipboard title="Example Output"
   Name:              pvc-92c5ac6e-8fb0-41cc-a70f-514aa0a420ed
   StorageClass:      spectro-storage-class
   Status:            Bound
   Claim:             keycloak/keycloak-db-1
   Reclaim Policy:    Delete
   Access Modes:      RWO
   Node Affinity:
     Required Terms:
       Term 0:        kubernetes.io/hostname in [edge-000000000000000000000000000000a1]
   Source:
       Type:  LocalVolume (a persistent volume backed by local storage on a node)
       Path:  /opt/local-path-provisioner/pvc-92c5ac6e-8fb0-41cc-a70f-514aa0a420ed_keycloak_keycloak-db-1
   ```

### Back Up the Resource Definitions

Save the cluster, pod, PVC, and PV definitions to a new local directory.

```bash
BACKUP="./cnpg-rebuild-backup-$(date +%Y%m%d%H%M%S)"
(umask 077 && mkdir "$BACKUP")
kubectl --namespace "$NS" get cluster.postgresql.cnpg.io "$CLUSTER" --output json > "$BACKUP/cluster.json"
kubectl --namespace "$NS" get pod "$POD" --output json > "$BACKUP/pod.json"
kubectl --namespace "$NS" get pvc "$PVC" --output json > "$BACKUP/pvc.json"
kubectl get pv "$PV" --output json > "$BACKUP/pv.json"
printf 'Backups: %s\n' "$BACKUP"
ls -l "$BACKUP"
```

Continue only when the directory lists `cluster.json`, `pod.json`, `pvc.json`, and `pv.json`.

### Keep the Old Volume

Set the reclaim policy of the PV to `Retain`, so that Kubernetes keeps its files when you delete its claim.

```bash
kubectl patch pv "$PV" --type json \
  --patch '[{"op":"replace","path":"/spec/persistentVolumeReclaimPolicy","value":"Retain"}]'
kubectl get pv "$PV" --output 'custom-columns=PV:.metadata.name,RECLAIM:.spec.persistentVolumeReclaimPolicy'
```

Continue only when `RECLAIM` shows `Retain`. Keep the old volume through the upgrade and the checks in
[Verify Recovery](#verify-recovery). This procedure does not delete it.

### Rebuild the Pending Replica

1. Check the cluster and the pod again.

   ```bash
   kubectl --namespace "$NS" get cluster.postgresql.cnpg.io "$CLUSTER" \
     --output 'custom-columns=PRIMARY:.status.currentPrimary,TARGET:.status.targetPrimary,READY:.status.readyInstances,INSTANCES:.spec.instances'
   kubectl --namespace "$NS" get pod "$POD" --output wide --label-columns cnpg.io/instanceRole
   ```

   Confirm that the pod is still the same `Pending` replica, that it is neither `PRIMARY` nor `TARGET`, and that two
   database instances are still healthy. If anything changed, stop and contact your Spectro Cloud support
   representative.

2. Delete the claim of the replica, and then the replica pod.

   ```bash
   kubectl --namespace "$NS" delete pvc "$PVC" --wait=false
   kubectl --namespace "$NS" delete pod "$POD" --wait=false
   ```

   CloudNativePG recreates the replica with a new volume on another eligible node.

### Verify Recovery

1. Check the database pods and the cluster status.

   ```bash
   kubectl --namespace "$NS" get pods --selector "cnpg.io/cluster=$CLUSTER" \
     --output wide --label-columns cnpg.io/instanceRole
   kubectl --namespace "$NS" get cluster.postgresql.cnpg.io "$CLUSTER" \
     --output 'custom-columns=PRIMARY:.status.currentPrimary,READY:.status.readyInstances,INSTANCES:.spec.instances'
   ```

   Rerun the commands until three database pods are healthy, each on a separate node, and `READY` is `3`.

2. Sign in to VM Launchpad to confirm that Keycloak authentication works.

The appliance upgrade then resumes on its own.

## Scenario - Large VM Stays Pending with Insufficient Memory

A VM with a large memory size, such as a 16 GiB VM on nodes with 32 GiB of memory, does not start, and `kubectl get vm`
reports its status as `ErrorUnschedulable`. Its `virt-launcher` pod stays in the `Pending` state, and the pod events
show a message such as `0/3 nodes are available: 3 Insufficient memory`.

This occurs because Kubernetes places a VM only on a node that has enough _allocatable_ memory left after the memory
requests of the pods that already run on it. Allocatable memory is lower than the total memory of the node, because each
node reserves memory for host services. On each control plane node, etcd and the Kubernetes API server also request part
of the allocatable memory. Refer to
[Node Memory Reservation](./vmo-overcommit-memory-optimization-appliance.md#node-memory-reservation) for the amounts.

### Make Room for the VM

You need `kubectl` access to the affected VM Launchpad cluster. From the cluster **Overview** tab, download the
[Kubeconfig](../../clusters/cluster-management/kubeconfig.md) file, and then set the `KUBECONFIG` environment variable
to point to it.

1. Check how much memory each node can still give to new pods. The loop lists the memory that the pods on each node
   request, and the last command lists the allocatable memory of each node.

   ```shell
   for node in $(kubectl get nodes --output name); do
     echo "$node"
     kubectl describe "$node" | grep --after-context=6 "Allocated resources"
   done
   kubectl get nodes --output custom-columns=NODE:.metadata.name,ALLOCATABLE:.status.allocatable.memory
   ```

2. Free memory for the VM. Stop or migrate other VMs on a node, lower the memory size of the VM, or add nodes to the
   cluster.

3. Confirm that the VM reaches the `Running` status.

   ```shell
   kubectl get vm <vm-name> --namespace <vm-namespace>
   ```

   Replace `<vm-name>` with the name of the VM and `<vm-namespace>` with the namespace of the VM. The `STATUS` column
   shows `Running` when the VM starts.

## Scenario - Portworx Storage Cluster Does Not Initialize on VMware vSphere VMs

When you deploy the Portworx variant of VM Launchpad on VMware vSphere VMs, such as for a proof of concept, the Portworx
`StorageCluster` does not finish initializing.

This occurs because vSphere virtual disks report to the guest operating system as rotational disks by default. Portworx
requires the disks that it uses to report as non-rotational. When a disk reports as rotational, Portworx classifies it
as a `MAGNETIC` device, and the storage cluster does not initialize.

Use one of the following options before you create the Portworx storage cluster. Apply the option on each node where
Portworx is installed. For consistency, you can apply it on every node in the cluster.

- [Mark the Virtual Disks as SSD in vSphere](#mark-the-virtual-disks-as-ssd-in-vsphere). This option marks each virtual
  disk as a Solid-State Drive (SSD). The setting persists across reboots, so it is the preferred fix when you provision
  the VMs.
- [Override the Rotational Setting on Each Node](#override-the-rotational-setting-on-each-node). This option changes the
  setting from inside each node, without powering off the VMs. It takes effect immediately, but it does not persist
  across reboots.

### Mark the Virtual Disks as SSD in vSphere

1. Power off the VM.

2. Add an advanced configuration parameter to the VM for each virtual disk that Portworx uses. Set the parameter name to
   `scsi<controller-id>:<disk-id>.virtualSSD` and the value to `1`.

   Replace `<controller-id>` with the ID of the Small Computer System Interface (SCSI) controller and `<disk-id>` with
   the ID of the virtual disk on that controller. For example, set `scsi0:1.virtualSSD` to `1` to mark the second disk
   on the first SCSI controller as an SSD. Refer to
   [How to Emulate an SSD Virtual Disk on a Virtual Machine](https://knowledge.broadcom.com/external/article/328830/how-to-emulate-an-ssd-virtual-disk-on-a.html)
   for details.

3. Power on the VM.

4. Repeat steps 1 - 3 for each VM where Portworx is installed.

5. Create the Portworx storage cluster. Refer to [Storage Clusters](./infrastructure/storage.md#storage-clusters) for
   instructions.

6. From the VMO left main menu, select **Infrastructure** > **Storage** > **Portworx Storage Clusters**, and confirm
   that the **Phase** of the storage cluster is `Running`.

### Override the Rotational Setting on Each Node

This override takes effect immediately, but it does not persist across reboots. To keep the setting,
[mark the virtual disks as SSD in vSphere](#mark-the-virtual-disks-as-ssd-in-vsphere).

1. Use SSH to sign in to a cluster node with the account that you created when you
   [installed VM Launchpad](./install.md#install).

2. List the disks and their rotational setting. A value of `1` in the `ROTA` column means that the disk reports as
   rotational.

   ```shell
   lsblk --nodeps --output NAME,ROTA,SIZE
   ```

   ```shell hideClipboard title="Example Output"
   NAME ROTA   SIZE
   sda     1   500G
   sdb     1   200G
   ```

3. Set each disk that Portworx uses to non-rotational.

   ```shell
   echo 0 | sudo tee /sys/block/<device-name>/queue/rotational
   ```

   Replace `<device-name>` with the disk name, such as `sda` or `sdb`. Use the name of the whole disk, even if Portworx
   uses a partition on it, such as `sda6`. Run the command once for each disk. Use the disks that you plan to select in
   the **Storage** section of the storage cluster configuration.

4. Repeat steps 1 - 3 on each node where Portworx is installed.

5. Create the Portworx storage cluster. Refer to [Storage Clusters](./infrastructure/storage.md#storage-clusters) for
   instructions.

6. From the VMO left main menu, select **Infrastructure** > **Storage** > **Portworx Storage Clusters**, and confirm
   that the **Phase** of the storage cluster is `Running`.

<!-- vale Vale.Terms = NO -->

## Scenario - Keycloak, VMO, and Headlamp Consoles Become Inaccessible on FIPS Appliances {#scenario---keycloak-vmo-and-headlamp-consoles-become-inaccessible-on-piraeus-storage}

<!-- vale Vale.Terms = YES -->

FIPS VM Launchpad appliances use Piraeus storage. On these appliances, network disruptions can cause the DRBD replicas
that back the Keycloak PostgreSQL database to lose their connection. When this happens, the Keycloak login page stops
responding. The VMO and Headlamp consoles authenticate through Keycloak, so they also become inaccessible. The Keycloak
and PostgreSQL pods still report a `Ready` status.

This occurs because the DRBD resource path is missing or uses different network interfaces on its peer nodes, which
suspends database I/O. Non-FIPS appliances, including the Non-FIPS Piraeus variant, are not affected, because they store
the Keycloak database on node-local storage instead of DRBD replicas.

Starting with version 4.10.27, FIPS appliances run the Keycloak database as the `keycloak-db` CloudNativePG cluster
instead of the `postgres` StatefulSet. The volumes of the new database also use DRBD replicas, so the same problem can
occur. The steps differ by version only in the volume claims that you repair and in the database pod and Secret that you
use to verify the fix. Use the following steps to restore the connection manually.

### Prerequisites

- You have `kubectl` access to the affected VM Launchpad cluster. From the cluster **Overview** tab, download the
  [Kubeconfig](../../clusters/cluster-management/kubeconfig.md) file, and then set the `KUBECONFIG` environment variable
  to point to it.

- Run every command in this scenario from the same terminal session. The steps set environment variables, such as `NS`,
  `RESOURCE`, `NODE_A`, and `NODE_B`, that later steps reuse.

### Identify the LINSTOR Resource

Find each PostgreSQL data PVC, resolve it to its LINSTOR resource, and confirm that at least one replica reports an
`UpToDate` state. If no replica is `UpToDate`, investigate replica health instead of changing the path.

1. Set the namespace that hosts Keycloak.

   ```bash
   NS=keycloak
   ```

2. List the persistent volume claims in the namespace.

   ```bash
   kubectl --namespace "$NS" get pvc
   ```

   The claims in the list depend on the appliance version.

   - On FIPS appliances earlier than version 4.10.27, the list includes the `pgdata-postgres-0` claim.

   - Starting with version 4.10.27, the list includes one `keycloak-db-<n>` claim for each database instance, such as
     `keycloak-db-1`, `keycloak-db-2`, and `keycloak-db-3`.

   - On appliances upgraded to version 4.10.27 or later, the list might also include the `pgdata-postgres-0` claim of
     the previous database. The previous database is no longer in use, so skip this claim.

3. Assign the PostgreSQL data PVC to a variable.

   ```bash
   PVC="<data-pvc>"
   ```

   Replace `<data-pvc>` with the data claim for your appliance version.

   - On FIPS appliances earlier than version 4.10.27, use `pgdata-postgres-0`.

   - Starting with version 4.10.27, use one of the `keycloak-db-<n>` claims. You repeat the procedure for each claim in
     step 2 of [Verify PostgreSQL](#verify-postgresql).

4. Resolve the claim to its persistent volume.

   ```bash
   PV=$(kubectl --namespace "$NS" get pvc "$PVC" --output jsonpath='{.spec.volumeName}')
   ```

5. Resolve the persistent volume to its LINSTOR resource.

   ```bash
   RESOURCE=$(kubectl get pv "$PV" --output jsonpath='{.spec.csi.volumeHandle}')
   ```

6. List the LINSTOR resource and confirm that at least one replica reports an `UpToDate` state.

   ```bash
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
     linstor resource list --resources "$RESOURCE"
   ```

7. List the resource connections, grouped by source and target.

   ```bash
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
     linstor resource-connection list "$RESOURCE" --groupby source target properties port
   ```

### Inspect the DRBD Connection Paths

List every declared connection path and its interface, then inspect the interfaces on each source and target node pair.

1. List every connection path and its interface.

   ```bash
   kubectl get linstornodeconnection \
     --output go-template='{{printf "PATH_NAME\tINTERFACE\n"}}{{range .items}}{{range .spec.paths}}{{printf "%s\t%s\n" .name .interface}}{{end}}{{end}}'
   ```

2. Assign the path name, interface, and node names to variables. Replace `<path-name>` with the connection path,
   `<interface>` with the DRBD interface, and `<source-node>` and `<target-node>` with the peer node names from the
   previous step.

   ```bash
   PATH_NAME="<path-name>"
   DRBD_IF="<interface>"
   NODE_A="<source-node>"
   NODE_B="<target-node>"
   ```

3. Inspect the interfaces on the source node.

   ```bash
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor node interface list "$NODE_A"
   ```

4. Inspect the interfaces on the target node.

   ```bash
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor node interface list "$NODE_B"
   ```

5. List the existing connection path for the node pair.

   ```bash
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
     linstor resource-connection path list "$NODE_A" "$NODE_B" "$RESOURCE"
   ```

### Restore the Connection Path

If either node is missing the DRBD interface, inspect the `piraeus-netiface-builder` DaemonSet. To change the storage
node interface, update the `csi.storageNodeInterface` variable in the `piraeus-operator` pack in your cluster profile,
and then redeploy the pack. Otherwise, create or correct each declared path. You can safely rerun the command for the
same path name.

```bash
kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
  linstor resource-connection path create "$NODE_A" "$NODE_B" "$RESOURCE" "$PATH_NAME" "$DRBD_IF" "$DRBD_IF"
```

### Verify PostgreSQL

After you restore the path, confirm that the connection recovers and that the database serves requests. A `pg_isready`
check only confirms that the database accepts connections, so run an actual query instead.

1. Confirm that every connection for the resource reports an `Ok` state.

   ```bash
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
     linstor resource-connection list "$RESOURCE"
   ```

2. _(Version 4.10.27 and later only)_ Repeat steps 3 - 7 of
   [Identify the LINSTOR Resource](#identify-the-linstor-resource), the steps in
   [Inspect the DRBD Connection Paths](#inspect-the-drbd-connection-paths) and
   [Restore the Connection Path](#restore-the-connection-path), and step 1 of this section for each remaining
   `keycloak-db-<n>` claim.

3. Set the database pod and credential values for your appliance version.

   <Tabs groupId="fips-keycloak-db">

   <TabItem label="4.10.27 and Later" value="cnpg">

   The database runs in the primary pod of the `keycloak-db` cluster.

   ```bash
   DB_POD=$(kubectl --namespace "$NS" get cluster.postgresql.cnpg.io keycloak-db \
     --output jsonpath='{.status.currentPrimary}')
   DB_SECRET=keycloak-db-app
   DB_SECRET_KEY=password
   ```

   </TabItem>

   <TabItem label="Earlier than 4.10.27" value="statefulset">

   The database runs in the `postgres-0` pod.

   ```bash
   DB_POD=postgres-0
   DB_SECRET=keycloak-db-credentials
   DB_SECRET_KEY=POSTGRES_PASSWORD
   ```

   </TabItem>

   </Tabs>

4. Confirm that the database pod is running.

   ```bash
   kubectl --namespace "$NS" get pod "$DB_POD"
   ```

   ```shell hideClipboard title="Example Output"
   NAME            READY   STATUS    RESTARTS   AGE
   keycloak-db-2   1/1     Running   0          3d
   ```

   The `STATUS` column shows `Running`. If the command returns an error, confirm that `DB_POD` is not empty.

5. Retrieve the password and run the query. Piping the password into the pod over standard input keeps it out of your
   shell history and the command arguments.

   ```bash
   kubectl --namespace "$NS" get secret "$DB_SECRET" \
     --output jsonpath="{.data.$DB_SECRET_KEY}" | base64 --decode | \
     kubectl --namespace "$NS" exec --stdin "$DB_POD" --container postgres -- \
     sh -c 'PGCONNECT_TIMEOUT=5 PGPASSWORD="$(cat)" \
       psql --host 127.0.0.1 --username keycloak --dbname keycloak --tuples-only --no-align \
       --command "SET statement_timeout=5000; SELECT 1"'
   ```

## Scenario - Federated LDAP Users Cannot Access VM Launchpad

Federated LDAP users sign in to Keycloak successfully, but they have no access once they reach VM Launchpad. The
following symptoms indicate this scenario.

- The user authenticates against Keycloak and the browser redirects back to VM Launchpad, but no resources are
  available.

- Assigning a VMO role to the user appears to succeed, but the role grants no permissions.

- Requests to the Kubernetes API made with the user's credentials are rejected as unauthenticated.

- On the **Settings** > **Access Management** > **Users** page, the **Email** column is empty for the account.

This occurs because the Kubernetes API server in a VM Launchpad cluster runs with `--oidc-username-claim=email`. Tokens
must carry an `email` claim and `email_verified: true`. LDAP directories frequently leave the `mail` attribute empty, so
Keycloak imports the account without an address and issues a token that the API server cannot map to a username.

### Confirm the Missing Email Claim

1. Log in to the Keycloak admin console as an administrator and select your realm.

2. From the left main menu, select **Users**, and then select the affected account.

3. Check the **Email** field and the **Email verified** toggle.

   - If **Email** is empty, the LDAP attribute that you mapped to `email` is not populated for this account.

   - If **Email** is populated but **Email verified** is disabled, the LDAP provider does not trust addresses from the
     directory.

4. Resolve both conditions by mapping an email-formatted LDAP attribute, such as `userPrincipalName`, and enabling
   **Trust Email** on the LDAP provider. Refer to
   [Federate LDAP Users with Keycloak](./access-management/ldap-federation.md) for the full procedure.

5. Run a new synchronization from the LDAP provider so that the mapper applies to accounts that Keycloak already
   imported. A synchronization does not set **Email verified** on accounts that already exist, so correct those accounts
   separately. Refer to
   [Correct Previously Imported Accounts](./access-management/ldap-federation.md#correct-previously-imported-accounts).

6. Ask the affected users to sign out and sign in again. Tokens issued before the change do not carry the new claims.

## Scenario - VM Migration Fails During Guest Conversion on Block-Based Storage

When you use the [VM Migration Assistant](../vm-migration-assistant/vm-migration-assistant.md) to migrate VMs to a VMO
cluster backed by a block-based Container Storage Interface (CSI), such as the LINSTOR/DRBD storage used by the VM
Launchpad, migrations can fail during the guest conversion (`ConvertGuest`) phase. The migration plan reports only a
generic message. The following text is an example of the message.

```text
error: { phase: "ConvertGuest", reasons: ["Guest conversion failed. See pod logs for details."] }
```

This occurs because the destination volumes are provisioned in `Block` volume mode. During conversion, `virt-v2v` serves
the raw block device through `nbdkit`, which probes the device's minimum block size. When the underlying storage reports
a block size outside the range that `nbdkit` accepts, the conversion fails. Linux guests (for example, Ubuntu) are most
commonly affected, while Windows guests may still succeed.

Use the following steps to confirm the cause and apply a workaround.

### Debug Steps

1. [Access the VM Migration Assistant service console](../vm-migration-assistant/create-vm-migration-assistant-profile.md#access-the-vm-migration-assistant-service-console)
   and confirm that the affected VMs failed at the **ConvertGuest** phase.

2. Connect to your host cluster using [kubectl](https://kubernetes.io/docs/tasks/tools/). Follow the
   [Access Cluster with CLI](../../clusters/cluster-management/palette-webctl.md) guide to obtain access.

3. Inspect the logs of the guest conversion pod for the failed migration plan. The conversion pods run in the migration
   namespace and are named after the plan and VM, for example `plan-01-vm-*`.

   ```bash
   kubectl logs --namespace <migration-namespace> <conversion-pod-name>
   ```

4. Confirm the failure signature. Logs that contain the following lines indicate that `nbdkit` is operating on a block
   device whose minimum block size it cannot handle.

   ```text
   nbdkit: file[1]: debug: extents disabled: lseek: SEEK_HOLE: Invalid argument
   nbdkit: file[1]: error: plugin must set minimum block size between 1 and 64K
   ```

5. Route the migration to a `Filesystem`-mode storage class to work around the issue. Create a storage class that uses
   the same provisioner and parameters as your default storage class, and patch its
   [StorageProfile](https://kubevirt.io/user-guide/storage/containerized_data_importer/#storageprofile) to force
   `Filesystem` volume mode.

   ```yaml
   spec:
     claimPropertySets:
       - accessModes: ["ReadWriteOnce"]
         volumeMode: Filesystem
   ```

6. Recreate the migration plan and, in the **Storage map** step, map the source storage to the new `Filesystem`-mode
   storage class. Ensure the storage map specifies `accessMode: ReadWriteOnce` and `volumeMode: Filesystem`. Refer to
   [Create Migration Plans](../vm-migration-assistant/create-migration-plans.md) for guidance, then start the plan
   again.

   :::warning

   This workaround is temporary. On block-based storage such as LINSTOR/DRBD, `Filesystem` mode is `ReadWriteOnce`
   (`RWO`) only. VMs migrated this way **cannot be live-migrated**, because KubeVirt live migration requires
   `ReadWriteMany` (`RWX`), which is only available in `Block` mode on this storage. To restore live migration, apply
   the permanent fix described in the next section.

   :::

### Restore Live Migration with Updated Guest Conversion Image

The workaround in the previous section unblocks migrations by using `Filesystem` volume mode, but it disables live
migration for the migrated VMs. To restore live migration, load an updated `forklift-virt-v2v` content bundle into the
cluster's Zot registry. The updated image contains a newer `nbdkit` that handles the block-size constraints reported by
block-based storage such as LINSTOR/DRBD.

1. Contact your Spectro Cloud support representative to obtain the updated `forklift-virt-v2v` content bundle. The
   bundle replaces the existing image at the following reference.

   ```text
   us-docker.pkg.dev/palette-images/third-party/vm-migration-assistant/forklift-virt-v2v:4.9.2
   ```

2. Remove the existing `forklift-virt-v2v` image from the cluster's Zot registry so that the new image can be uploaded
   in its place. Your Spectro Cloud support representative can guide you through this step for your environment.

3. Upload the updated content bundle to the cluster. Use either the
   [Local UI upload flow](../../clusters/edge/local-ui/cluster-management/upload-content-bundle.md#upload-content-bundle-with-local-ui)
   or the [Palette CLI](../../automation/palette-cli/commands/content.md#upload).

4. Recreate the failed migration plan. In the **Storage map** step, map the source storage to your default `Block`-mode
   storage class and remove the `Filesystem`/`ReadWriteOnce` overrides that were added as part of the workaround. Refer
   to [Create Migration Plans](../vm-migration-assistant/create-migration-plans.md) for guidance.

5. Start the migration plan. Confirm that guest conversion completes without the `nbdkit` block-size error, and that the
   migrated VMs support live migration on the destination storage.
