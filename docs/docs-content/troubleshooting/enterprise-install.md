---
sidebar_label: "Enterprise Install"
title: "Enterprise Install"
description: "Troubleshooting steps for errors encountered when installing an Enterprise Cluster."
icon: ""
hide_table_of_contents: false
sidebar_position: 60
tags: ["troubleshooting", "self-hosted", "palette", "vertex"]
---

Refer to the following sections to troubleshoot errors encountered when installing an Enterprise Cluster.

## Scenario - Palette/VerteX Management Appliance Upgrade Stalls Because DRBD Connections Do Not Use TLS

Palette Management Appliance version 4.9.44 and later, and VerteX Management Appliance version 4.10.11 and later,
encrypt [Distributed Replicated Block Device (DRBD)](https://linbit.com/drbd-user-guide/drbd-guide-9_0-en/) replication
traffic between appliance nodes with TLS. DRBD cannot switch an active connection to TLS, so connections that were open
before you upgraded to one of these versions keep using plain TCP. This issue affects three-node appliances only. On a
single-node appliance, volumes have no replicas on other nodes, so there are no connections to switch.

On a three-node appliance, the volume of the internal Zot registry has a replica on each node and a connection between
each pair of nodes. Its plain TCP connections keep working until a node restarts, the LINSTOR satellite pods restart, or
the Zot pod moves to another node, for example during a later upgrade. Some connections can then reopen with TLS while
others stay on plain TCP. LINSTOR fails to apply the TLS setting to the connections that stay on plain TCP, the volume
cannot attach, and the Zot pod cannot start. Because the management cluster pulls its images from Zot, pods enter the
`ImagePullBackOff` state, and the upgrade stalls.

The following symptoms point to this issue:

- Management cluster pods are in the `ImagePullBackOff` state, and the Zot pod in the `zot-system` namespace does not
  start.

- The LINSTOR error reports contain `Failed to adjust DRBD resource`, `Failure: (162) Invalid configuration request`,
  and `transport net_conf_change failed: -22`. To list the error reports, complete steps 1 - 4 of
  [Debug Steps](#debug-steps-drbd-tls), and then issue the command
  `kubectl exec --namespace piraeus-system deployment/linstor-controller -- linstor error-reports list`.

- The Zot volume does not attach, and the LINSTOR CSI driver reports `could not determine device path`.

To resolve this issue, close the plain TCP connection of the Zot volume, and let LINSTOR reopen it with TLS. Zot is the
only appliance volume with replicas on more than one node. Other volumes, such as the MongoDB volumes, have a single
replica and no DRBD connections, so this issue does not affect them. The steps change only the Zot volume, and they stop
only Zot, so the registry is unavailable for a few minutes. Use the [Debug Steps](#debug-steps-drbd-tls) in the
following cases:

- If your upgrade stalled, complete the debug steps, and then [resume the stalled upgrade](#resume-the-stalled-upgrade)
  one node at a time. Each node reboots during its upgrade, so Local UI and the management plane can be briefly
  unavailable.

- If your appliance runs Palette Management Appliance 4.9.44 or later, or VerteX Management Appliance 4.10.11 or later,
  complete the debug steps before you upgrade. If you upgraded to one of these versions from an earlier version,
  complete them after the upgrade completes.

:::danger

This issue is not a split-brain, and the data on all three replicas remains intact. Do not take any of the following
actions:

- Run `drbdadm invalidate` or any command with the `--discard-my-data` option.

- Delete the Zot PersistentVolumeClaim (PVC), PersistentVolume (PV), or VolumeAttachment.

- Run `drbdadm adjust`. After a failed adjust, LINSTOR restores the previous resource file, so a manual `drbdadm adjust`
  reopens the connection with plain TCP.

- Run `drbdadm connect` or `drbdadm disconnect` on any volume or connection other than the one in step 10.

- Use the `suspend-io`, `disconnect`, and `adjust` sequence from the upstream Piraeus TLS guide.

:::

### Debug Steps {#debug-steps-drbd-tls}

1. Log in to the Local UI of the leader node of your management cluster. By default, Local UI is accessible at
   `https://<node-ip>:5080`. Replace `<node-ip>` with the IP address of the leader node.

2. From the left main menu, select **Cluster**.

3. On the **Overview** tab, in the **Environment** section, select the **Admin Kubeconfig File** link to download the
   kubeconfig file of the management cluster.

4. Open a terminal session in an environment that has network access to the management cluster, and set the `KUBECONFIG`
   environment variable to the path of the kubeconfig file that you downloaded in step 3.

   ```shell
   export KUBECONFIG="<path-to-kubeconfig-file>"
   ```

   Replace `<path-to-kubeconfig-file>` with the path to the kubeconfig file.

5. Issue the following command to find the name of the DRBD resource that backs the Zot volume. The resource has the
   same name as the PV that is bound to the `zot-pvc` PVC. Use the same terminal session for the remaining steps,
   because they reuse the variables that you set.

   ```shell
   ZOT_RESOURCE=$(kubectl get pvc zot-pvc --namespace zot-system --output jsonpath='{.spec.volumeName}')
   echo $ZOT_RESOURCE
   ```

   ```shell hideClipboard title="Example output"
   pvc-6d603d91-d5f6-459a-b600-0a699cbb4936
   ```

6. Issue the following command to check the disks and connections of the Zot volume on each LINSTOR satellite pod. The
   command only reads information. Each satellite pod name includes the name of its node.

   ```shell
   for SATELLITE in $(kubectl get pods --namespace piraeus-system --selector app.kubernetes.io/component=linstor-satellite --output name); do
     echo "== $SATELLITE"
     kubectl exec --namespace piraeus-system $SATELLITE --container linstor-satellite -- drbdsetup status --verbose $ZOT_RESOURCE | grep --extended-regexp 'connection|tls|disk'
   done
   ```

   Each satellite pod lists its own disk, the disks of the other two nodes, and its connection to each of them, so every
   connection appears twice, once for each of its nodes. A connection that shows `tls:no`, or that has no `tls:` field,
   uses plain TCP. Use the output to decide how to continue.

   - If every `disk:` and `peer-disk:` value is `UpToDate` and every connection shows `tls:yes`, the Zot volume already
     uses TLS, and this issue does not apply. You do not need to continue.

   - If every disk is `UpToDate` and only the connection between one pair of nodes uses plain TCP, continue to the next
     step.

   - If any disk is not `UpToDate`, or the connections between more than one pair of nodes use plain TCP, stop and
     contact Spectro Cloud support.

7. Back up the appliance database before you make any changes, and store the backup outside the appliance. Follow the
   steps in
   [Take a Database Backup](../enterprise-version/install-palette/palette-management-appliance-backup-restore.md#take-a-database-backup)
   for the Palette Management Appliance or
   [Take a Database Backup](../vertex/install-palette-vertex/vertex-management-appliance-backup-restore.md#take-a-database-backup)
   for the VerteX Management Appliance.

8. Issue the following commands to set variables for the two nodes whose connection uses plain TCP, and to find the
   satellite pod of the first node.

   ```shell
   NODE_A="<node-a>"
   NODE_B="<node-b>"
   SAT_A=$(kubectl get pods --namespace piraeus-system --selector app.kubernetes.io/component=linstor-satellite --field-selector spec.nodeName=$NODE_A --output name)
   echo $SAT_A
   ```

   Replace `<node-a>` and `<node-b>` with the names of the two nodes whose connection uses plain TCP, as they appear in
   the output of `kubectl get nodes`. Check that the output shows the name of one satellite pod.

9. Scale down the Zot deployment so that the volume is no longer in use.

   ```shell
   kubectl scale deployment zot --namespace zot-system --replicas=0
   ```

   Wait until the Zot pod no longer appears in the output of the following command. This can take a minute.

   ```shell
   kubectl get pods --namespace zot-system
   ```

   Then, issue the following command and check that the `READY` column shows `0/0`.

   ```shell
   kubectl get deployment zot --namespace zot-system
   ```

10. Repeat the last command of step 9 and check that the Zot deployment still shows `0/0`. Then, issue the following
    commands to close the connection from `NODE_A` to `NODE_B` and display the connections of the Zot volume on
    `NODE_A`.

    ```shell
    kubectl exec --namespace piraeus-system $SAT_A --container linstor-satellite -- drbdadm disconnect $ZOT_RESOURCE:$NODE_B
    kubectl exec --namespace piraeus-system $SAT_A --container linstor-satellite -- drbdsetup status --verbose $ZOT_RESOURCE | grep --extended-regexp 'connection|tls'
    ```

    In the output, the connection to `NODE_B` shows `StandAlone`, and the connection to the third node shows `Connected`
    and `tls:yes`. `NODE_A` stays in sync with the third node while its connection to `NODE_B` is closed, which keeps
    the data available. Do not continue unless the connection to the third node shows `Connected`. If it does not,
    contact Spectro Cloud support.

11. Issue the following command and wait until all three satellite pods are in the `Running` state. LINSTOR reopens the
    connection only when the satellite pod on every node that holds a replica is running.

    ```shell
    kubectl get pods --namespace piraeus-system --selector app.kubernetes.io/component=linstor-satellite
    ```

12. Issue the following command to set a placeholder property on the Zot volume. The property has no effect on the
    volume, but setting it prompts LINSTOR to apply the volume configuration again, which reopens the connection with
    TLS.

    ```shell
    kubectl exec --namespace piraeus-system deployment/linstor-controller -- linstor resource-definition set-property $ZOT_RESOURCE Aux/touch 1
    ```

    Check that the command reports success for each node.

13. Wait 30 seconds, and then repeat step 6. Check that every connection shows `Connected` and `tls:yes`, and that every
    disk shows `UpToDate`.

14. Issue the following command to remove the placeholder property. Issue it even if the command in step 12 returned an
    error.

    ```shell
    kubectl exec --namespace piraeus-system deployment/linstor-controller -- linstor resource-definition set-property $ZOT_RESOURCE Aux/touch
    ```

    If the connection between `NODE_A` and `NODE_B` did not show `Connected` and `tls:yes` in step 13, wait a few
    minutes and repeat step 6. If the connection still has not reopened, repeat steps 11 - 14 once. If the connection
    does not reopen after the second attempt, contact Spectro Cloud support.

15. Scale the Zot deployment back up and wait for the rollout to complete.

    ```shell
    kubectl scale deployment zot --namespace zot-system --replicas=1
    kubectl rollout status deployment zot --namespace zot-system
    ```

    Then, issue the following command to check that the registry responds.

    ```shell
    curl --insecure --silent --output /dev/null --write-out '%{http_code}\n' https://<node-ip>:30003/v2/
    ```

    Replace `<node-ip>` with the IP address of any node. The registry is available if the command returns `401` or
    `200`.

    If your upgrade stalled, continue to [Resume the Stalled Upgrade](#resume-the-stalled-upgrade). Otherwise, the Zot
    volume now uses TLS, and you can upgrade your appliance.

### Resume the Stalled Upgrade

Complete the following steps in the same terminal session to let the management cluster recover and to resume the node
upgrades one node at a time.

1. Wait for the pods in the `ImagePullBackOff` state to start. They start on their own over the next few minutes. Issue
   the following command, and repeat it until it returns no pods.

   ```shell
   kubectl get pods --all-namespaces | grep --extended-regexp 'ImagePullBackOff|ErrImagePull'
   ```

   Pods in the `palette-system` namespace that show `ContainerStatusUnknown` are usually left over from the stalled
   upgrade, and you can ignore them.

2. Issue the following commands to check the MongoDB pods and replica set.

   ```shell
   kubectl get pods --namespace hubble-system --selector role=mongo
   kubectl exec --namespace hubble-system mongo-0 --container mongo -- sh -c 'HOME=/tmp mongosh --quiet --username "$MONGO_INITDB_ROOT_USERNAME" --password "$MONGO_INITDB_ROOT_PASSWORD" --authenticationDatabase admin --eval "rs.status().members.forEach(m => print(m.name, m.stateStr, m.health))"'
   ```

   Check that all three `mongo-*` pods are `Running` and ready, and that the second command lists three members, one
   `PRIMARY` and two `SECONDARY`, each with a health of `1`. A member whose pod must pull its image first can take a few
   more minutes. Wait until all three members are healthy before you continue, because the node upgrades restart the
   nodes one at a time.

3. Issue the following command to check the upgrade status of each node.

   ```shell
   kubectl get nodes --output custom-columns='NODE:.metadata.name,VERSION:.status.nodeInfo.kubeletVersion,TASK:.metadata.labels.task\.cluster\.spectrocloud\.com/control-plan,RETRY_AT:.metadata.annotations.retry-at\.task\.cluster\.spectrocloud\.com/control-plan'
   ```

   A node whose `TASK` value starts with `failed-` retries its upgrade on its own at the `RETRY_AT` time, which can be
   up to 24 hours away. You do not need to update the cluster profile, even if Local UI prompts you to.

4. Issue the following command to retry the upgrade of one node now instead of waiting. The trailing hyphen removes the
   `retry-at` annotation, so the node retries its upgrade immediately.

   ```shell
   kubectl annotate node <node-name> retry-at.task.cluster.spectrocloud.com/control-plan-
   ```

   Replace `<node-name>` with the name of the first node whose `TASK` value starts with `failed-` in the output of
   step 3.

   The node upgrades and reboots, which takes 10 to 15 minutes. Repeat step 3 to follow its progress. The node upgrade
   is complete when the node shows the new version and its `TASK` value no longer starts with `failed-`. If a node shows
   the new version but its `TASK` value still starts with `failed-`, do not remove the annotation again. While a node
   reboots, the Zot pod can stop briefly and move to another node.

5. Before you upgrade the next node, repeat step 2, and issue the following command to check every DRBD volume on each
   satellite pod.

   ```shell
   for SATELLITE in $(kubectl get pods --namespace piraeus-system --selector app.kubernetes.io/component=linstor-satellite --output name); do
     echo "== $SATELLITE"
     kubectl exec --namespace piraeus-system $SATELLITE --container linstor-satellite -- drbdsetup status --verbose | grep --extended-regexp '^pvc|tls:|disk:'
   done
   ```

   Continue only when the MongoDB check passes, every `disk:` and `peer-disk:` value is `UpToDate`, and every connection
   shows `tls:yes`. Only the Zot volume has connections between nodes, so every `tls:` value in the output belongs to
   the Zot volume. Right after a reboot, some disks can briefly show `Inconsistent` or `Outdated`, with
   `replication:SyncSource` or `replication:SyncTarget`, while they resynchronize. Wait until they return to `UpToDate`.

6. Repeat steps 4 and 5 for each remaining node whose `TASK` value starts with `failed-`. If a node starts its retry on
   its own when its `RETRY_AT` time passes, wait for it to finish before you start another node.

If any check fails, contact Spectro Cloud support.

## Scenario - Errors in API Calls After Traefik Migration

After the migration to [Traefik](https://traefik.io/traefik/) as the default ingress controller in Palette version
4.8.47, Traefik `Middleware` configurations include a `maxResponseBodyBytes` limit. This limit can cause API calls to
fail with 500 errors when response bodies exceed the configured size. This issue was resolved in Palette version 4.8.52.

### Debug Steps

In self-hosted environments, you can patch the existing Traefik `Middleware` objects to remove the
`maxResponseBodyBytes` limit.

1. Log in to your
   [self-hosted Palette](../enterprise-version/system-management/system-management.md#access-the-system-console) or
   [Palette VerteX](../vertex/system-management/system-management.md#access-the-system-console) system console.

2. From the left main menu, select **Enterprise Cluster**.

3. On the **Overview** tab, download the **Kubernetes Config File**.

4. Open a terminal session in an environment that has network access to the affected self-hosted management cluster. Set
   the `KUBECONFIG` variable to the file path of the kubeconfig.

   ```shell
   export KUBECONFIG=<path-to-kubeconfig>
   ```

5. Inspect the following `Middleware` objects to view the current buffer for `maxResponseBodyBytes`. Each object has a
   different limit.

   ```shell
   kubectl get middleware body-size-5m --namespace hubble-system --output yaml
   kubectl get middleware body-size-10m --namespace hubble-system --output yaml
   kubectl get middleware body-size-15m --namespace hubble-system --output yaml
   kubectl get middleware body-size-20m --namespace hubble-system --output yaml
   ```

   ```yaml title="Example output" hideClipboard {18}
   apiVersion: traefik.io/v1alpha1
   kind: Middleware
   metadata:
     annotations:
       meta.helm.sh/release-name: hubble
       meta.helm.sh/release-namespace: default
     creationTimestamp: "2026-04-17T12:59:00Z"
     generation: 1
     labels:
       app.kubernetes.io/managed-by: Helm
     name: body-size-5m
     namespace: hubble-system
     resourceVersion: "38882"
     uid: 3681d06e-925f-4a7a-ab94-9666e9cc6d57
   spec:
     buffering:
       maxRequestBodyBytes: 5242880
       maxResponseBodyBytes: 5242880
   ```

6. Remove `maxResponseBodyBytes` from the affected `Middleware` objects.

   ```shell
   kubectl patch middleware body-size-5m --namespace hubble-system --type='json' \
   -p='[{"op":"remove","path":"/spec/buffering/maxResponseBodyBytes"}]'

   kubectl patch middleware body-size-10m --namespace hubble-system --type='json' \
   -p='[{"op":"remove","path":"/spec/buffering/maxResponseBodyBytes"}]'
   kubectl patch middleware body-size-15m --namespace hubble-system --type='json' \
   -p='[{"op":"remove","path":"/spec/buffering/maxResponseBodyBytes"}]'

   kubectl patch middleware body-size-20m --namespace hubble-system --type='json' \
   -p='[{"op":"remove","path":"/spec/buffering/maxResponseBodyBytes"}]'
   ```

   ```shell title="Example output" hideClipboard
   middleware.traefik.io/body-size-5m patched
   middleware.traefik.io/body-size-10m patched
   middleware.traefik.io/body-size-15m patched
   middleware.traefik.io/body-size-20m patched
   ```

7. Confirm the affected `Middleware` objects no longer contain `maxResponseBodyBytes`.

   ```shell
   kubectl get middleware body-size-5m --namespace hubble-system --output yaml
   kubectl get middleware body-size-10m --namespace hubble-system --output yaml
   kubectl get middleware body-size-15m --namespace hubble-system --output yaml
   kubectl get middleware body-size-20m --namespace hubble-system --output yaml
   ```

   ```yaml title="Example output" hideClipboard {15-17}
   apiVersion: traefik.io/v1alpha1
   kind: Middleware
      metadata:
      annotations:
         meta.helm.sh/release-name: hubble
         meta.helm.sh/release-namespace: default
      creationTimestamp: "2026-04-17T12:59:00Z"
      generation: 2
      labels:
         app.kubernetes.io/managed-by: Helm
      name: body-size-5m
      namespace: hubble-system
      resourceVersion: "38882"
      uid: 3681d06e-925f-4a7a-ab94-9666e9cc6d57
   spec:
      buffering:
         maxRequestBodyBytes: 5242880
   ```

## Scenario - Traefik Ingress Controller Pods Crash on Amazon Linux 2 Nodes

Traefik ingress controller DaemonSet pods may enter a `CrashLoopBackOff` state on deprecated Amazon Linux 2 (AL2) nodes
in [self-hosted Palette](../enterprise-version/install-palette/install-on-kubernetes/install-on-kubernetes.md) and
[Palette VerteX](../vertex/install-palette-vertex/install-on-kubernetes/install-on-kubernetes.md) Helm-based
installations. This is caused by the non-root security context `NET_BIND_SERVICE` Linux capability configured in the
Traefik DaemonSet, which allows non-root processes to bind to privileged ports. The `NET_BIND_SERVICE` capability is
incompatible with the older kernel and `containerd` versions included with AL2.

To fix this issue, modify the Traefik ingress controller DaemonSet to run as the root user. This allows Traefik
processes to bind to privileged ports without needing the `NET_BIND_SERVICE` capability.

:::warning

This workaround changes the Traefik ingress controller to run as the root user. We recommend upgrading AL2 nodes to
Amazon Linux 2023 (AL2023) as soon as possible and reverting this change afterward. For more information, refer to
[Upgrade from Amazon Linux 2 to Amazon Linux 2023](https://docs.aws.amazon.com/eks/latest/userguide/al2023.html).

:::

### Debug Steps

1. Log in to your
   [self-hosted Palette](../enterprise-version/system-management/system-management.md#access-the-system-console) or
   [Palette VerteX](../vertex/system-management/system-management.md#access-the-system-console) system console.

2. From the left main menu, select **Enterprise Cluster**.

3. On the **Overview** tab, download the **Kubernetes Config File**.

4. Open a terminal session in an environment that has network access to the affected self-hosted management cluster.
   From your terminal, set the `KUBECONFIG` variable to the file path of the kubeconfig.

   ```shell
   export KUBECONFIG=<path-to-kubeconfig>
   ```

5. Verify that the Traefik DaemonSet pods are in a `CrashLoopBackOff` state on AL2 nodes.

   ```bash
   kubectl get pods --namespace ingress-traefik
   ```

   ```bash title="Example output" hideClipboard
   NAME                               READY   STATUS             RESTARTS         AGE
   traefik-ingress-controller-dkjs5   0/1     CrashLoopBackOff   25 (4m43s ago)   107m
   traefik-ingress-controller-nltlh   0/1     CrashLoopBackOff   25 (5m2s ago)    107m
   traefik-ingress-controller-vctdm   0/1     CrashLoopBackOff   25 (4m40s ago)   107m
   ```

6. Confirm the error by checking the logs of a crashing pod. Replace `<pod-name>` with the name of the affected pod. If
   the output contains `listen tcp :80: bind: permission denied`, the issue is caused by the non-root security context.

   ```bash
   kubectl logs <pod-name> --namespace ingress-traefik
   ```

   ```bash title="Example output" hideClipboard {3}
   ... # additional output omitted for readability

   2026-04-13T14:41:51Z ERR Command error error="command traefik error: error while building entryPoint web: building listener: error opening listener: listen tcp :80: bind: permission denied"
   ```

7. Edit the Traefik DaemonSet.

   ```bash
   kubectl edit daemonset traefik-ingress-controller --namespace ingress-traefik
   ```

8. Locate the pod-level `securityContext` section under `spec.template.spec`. Set `runAsNonRoot: false` and change the
   user and group process IDs from `65532` to `0`.

   ```yaml hideClipboard
   spec:
     template:
       spec:
         securityContext:
           fsGroup: 0
           runAsGroup: 0
           runAsNonRoot: false
           runAsUser: 0
   ```

9. Locate the container-level `securityContext` section under `spec.template.spec.containers` for the `controller`
   container. Set `securityContext.runAsUser: 0` and `allowPrivilegeEscalation: true`.

   ```yaml hideClipboard {4,11}
   containers:
     - name: controller
       securityContext:
         allowPrivilegeEscalation: true
         capabilities:
           add:
             - NET_BIND_SERVICE
           drop:
             - ALL
         readOnlyRootFilesystem: true
         runAsUser: 0
   ```

10. Save and close the editor. Kubernetes performs a rolling update of the DaemonSet.

11. Verify that all Traefik pods are running.

    ```bash
    kubectl get pods --namespace ingress-traefik --output wide
    ```

    ```bash title="Example output" hideClipboard
    NAME                               READY   STATUS    RESTARTS   AGE
    traefik-ingress-controller-pfktw   1/1     Running   0          14s
    traefik-ingress-controller-w4nkq   1/1     Running   0          14s
    traefik-ingress-controller-w9k8l   1/1     Running   0          14s
    ```

12. Confirm that Traefik is serving traffic by checking the logs of a pod on an AL2 node. Replace `<pod-name>` with the
    name of the pod running on an AL2 node. The logs should no longer contain `permission denied` errors.

    ```bash
    kubectl logs <pod-name> --namespace ingress-traefik
    ```

## Scenario - MongoDB Replica Pods Crash during Palette Upgrade

When upgrading a self-hosted Palette instance from 4.8.35 to 4.8.37, MongoDB replica pods may crash with a
`CrashLoopBackOff` error. This may be due to MongoDB replication lag or a cluster split-brain state, resulting in a
stuck upgrade.

### Debug Steps

Use the following troubleshooting steps to check your Palette installation.

#### Replication Lag

Follow the steps outlined in the
[Check the Replication Lag](https://www.mongodb.com/docs/manual/tutorial/troubleshoot-replica-sets/#check-the-replication-lag)
guide.

#### Split Brain

1. Ensure that you have `kubectl` and `jq` installed on your local machine.

2. Log in to your self-hosted Palette instance System Console.

3. From the left main menu, click **Enterprise Cluster**.

4. On the cluster details page, scroll down to the **Kubernetes Config File** field and download the kubeconfig file.

5. Save the following script to the `mongo-diagnose.sh` file.

   ```shell

   #!/usr/bin/env bash
   # =============================================================================
   # mongo-diagnose.sh — MongoDB Replica Set health checker for Palette/Vertex
   #
   # Usage:
   #   ./mongo-diagnose.sh --kubeconfig /path/to/kubeconfig.conf
   #   ./mongo-diagnose.sh                            # uses current KUBECONFIG / context
   #   ./mongo-diagnose.sh --platform palette         # force no-TLS mode
   #   ./mongo-diagnose.sh --platform vertex          # force TLS mode
   #   ./mongo-diagnose.sh -k /path/to/cfg -n hubble-system
   #
   # Platform detection (auto if --platform not given):
   #   vertex  — MongoDB uses mTLS (secret 'mongo-tls' present in namespace)
   #   palette — MongoDB uses no TLS (plain auth only)
   #
   # What it checks:
   #   1. MongoDB pod statuses (CrashLoopBackOff, restarts, readiness)
   #   2. Replica set status (primary, member health, optime lag)
   #   3. Oplog divergence detection (fassert 51121 — rolling-update collision)
   #   4. PVC state (Bound / Terminating / Pending)
   #   5. PodDisruptionBudget health
   #   6. Downstream Init-blocked pods
   #
   # Exit codes:  0 = healthy | 1 = degraded | 2 = critical
   #
   # Requirements: kubectl, jq (brew install jq)
   # =============================================================================

   set -uo pipefail

   # ── colours ───────────────────────────────────────────────────────────────────
   RED='\033[0;31m'; YEL='\033[1;33m'; GRN='\033[0;32m'
   CYN='\033[0;36m'; BOLD='\033[1m'; RST='\033[0m'

   ok()   { echo -e "${GRN}  ✔  ${1}${RST}"; }
   warn() { echo -e "${YEL}  ⚠  ${1}${RST}"; }
   fail() { echo -e "${RED}  ✘  ${1}${RST}"; }
   info() { echo -e "${CYN}  ➜  ${1}${RST}"; }
   hdr()  { echo -e "\n${BOLD}${1}${RST}"; printf '  '; printf '─%.0s' {1..62}; echo; }

   NAMESPACE="hubble-system"
   PLATFORM=""      # auto-detect if empty; or "palette" | "vertex"
   EXIT_CODE=0

   # ── args ──────────────────────────────────────────────────────────────────────
   while [[ $# -gt 0 ]]; do
   case "$1" in
      --kubeconfig|-k) export KUBECONFIG="$2"; shift 2 ;;
      --namespace|-n)  NAMESPACE="$2";          shift 2 ;;
      --platform|-p)
         PLATFORM="${2,,}"   # lowercase
         if [[ "$PLATFORM" != "palette" && "$PLATFORM" != "vertex" ]]; then
         echo -e "${RED}ERROR: --platform must be 'palette' or 'vertex'${RST}"
         exit 1
         fi
         shift 2 ;;
      --help|-h)
         sed -n '2,/^# ===/p' "$0" | grep '^#' | sed 's/^# \?//'
         exit 0 ;;
      *) echo "Unknown arg: $1  (try --help)"; exit 1 ;;
   esac
   done

   KCL="kubectl -n ${NAMESPACE}"

   # ── check deps ────────────────────────────────────────────────────────────────
   for dep in kubectl jq; do
   if ! command -v "$dep" &>/dev/null; then
      echo -e "${RED}ERROR: '${dep}' not found in PATH. Install it and retry.${RST}"
      exit 2
   fi
   done

   # ── verify cluster connectivity (live API call, not cached cluster-info) ──────
   if ! kubectl get --raw /healthz &>/dev/null 2>&1; then
   echo -e "${RED}ERROR: Cannot reach the Kubernetes API server.${RST}"
   echo -e "${YEL}       Current context: $(kubectl config current-context 2>/dev/null || echo '(unknown)')${RST}"
   echo -e "${YEL}       Tip: run with --kubeconfig /path/to/your.conf${RST}"
   echo -e "${YEL}       e.g. ./mongo-diagnose.sh -k ~/Downloads/mykubeconfig.conf${RST}"
   exit 2
   fi

   # ── platform auto-detection ───────────────────────────────────────────────────
   if [[ -z "$PLATFORM" ]]; then
   if $KCL get secret mongo-tls &>/dev/null; then
      PLATFORM="vertex"
   else
      PLATFORM="palette"
   fi
   PLATFORM_SRC="(auto-detected)"
   else
   PLATFORM_SRC="(explicit)"
   fi

   echo -e "\n${BOLD}╔══════════════════════════════════════════════════════════════╗${RST}"
   echo -e "${BOLD}║       MongoDB Replica Set Diagnostic — Palette/Vertex        ║${RST}"
   echo -e "${BOLD}╚══════════════════════════════════════════════════════════════╝${RST}"
   echo -e "  Namespace : ${CYN}${NAMESPACE}${RST}"
   echo -e "  Platform  : ${CYN}${PLATFORM} ${PLATFORM_SRC}${RST}"
   echo -e "  TLS mode  : ${CYN}$([ "$PLATFORM" = "vertex" ] && echo "enabled (mTLS)" || echo "disabled (plain auth)")$  {RST}"
   echo -e "  Kubeconfig: ${CYN}${KUBECONFIG:-"(current context)"}${RST}"
   echo -e "  Timestamp : ${CYN}$(date -u +"%Y-%m-%dT%H:%M:%SZ")${RST}"

   # ── helper: get mongo pods ────────────────────────────────────────────────────
   get_mongo_pods() {
   $KCL get pods -l role=mongo --no-headers 2>/dev/null
   }

   # ── helper: run mongosh on a pod (TLS or plain based on platform) ─────────────
   run_mongosh() {
   local pod="$1" eval_str="$2"

   if [[ "$PLATFORM" == "vertex" ]]; then
      # Vertex: mTLS — combine cert+key, then connect with full TLS flags
      $KCL exec "$pod" -c mongo -- bash -c \
         "cat /var/mongodb/tls/tls.crt /var/mongodb/tls/tls.key > /tmp/mc.pem 2>/dev/null
         PASS=\$(printenv MONGODB_INITDB_ROOT_PASSWORD)
         mongosh --quiet --tls \
            --tlsCAFile /var/mongodb/tls/ca.crt \
            --tlsCertificateKeyFile /tmp/mc.pem \
            --tlsAllowInvalidCertificates \
            -u root -p \"\$PASS\" --authenticationDatabase admin \
            --eval '${eval_str}' 2>/dev/null" 2>/dev/null
   else
      # Palette: no TLS — env var is MONGO_INITDB_ROOT_PASSWORD, db arg style
      $KCL exec "$pod" -c mongo -- bash -c \
         "PASS=\$(printenv MONGO_INITDB_ROOT_PASSWORD)
         mongosh --quiet \
            -u root -p \"\$PASS\" admin \
            --eval '${eval_str}' 2>/dev/null" 2>/dev/null
   fi
   }

   # ══════════════════════════════════════════════════════════════════════════════
   # STEP 1 — Pod Status
   # ══════════════════════════════════════════════════════════════════════════════
   hdr "STEP 1 — MongoDB Pod Status"

   CRASH_PODS=()
   RUNNING_PODS=()

   while IFS= read -r line; do
   [[ -z "$line" ]] && continue
   NAME=$(echo "$line"     | awk '{print $1}')
   READY=$(echo "$line"    | awk '{print $2}')
   STATUS=$(echo "$line"   | awk '{print $3}')
   RESTARTS=$(echo "$line" | awk '{print $4}')
   AGE=$(echo "$line"      | awk '{print $5}')

   case "$STATUS" in
      Running)
         ok "$NAME  ready=$READY  restarts=$RESTARTS  age=$AGE"
         RUNNING_PODS+=("$NAME")
         ;;
      CrashLoopBackOff|Error|OOMKilled)
         fail "$NAME  ready=$READY  restarts=$RESTARTS  status=${STATUS}  age=$AGE"
         CRASH_PODS+=("$NAME")
         EXIT_CODE=2
         ;;
      Init:*|PodInitializing)
         warn "$NAME  ready=$READY  status=${STATUS}  age=$AGE  (still initializing)"
         [[ $EXIT_CODE -lt 1 ]] && EXIT_CODE=1
         ;;
      *)
         warn "$NAME  ready=$READY  status=${STATUS}  restarts=$RESTARTS  age=$AGE"
         [[ $EXIT_CODE -lt 1 ]] && EXIT_CODE=1
         ;;
   esac
   done < <(get_mongo_pods)

   if [[ ${#RUNNING_PODS[@]} -eq 0 && ${#CRASH_PODS[@]} -eq 0 ]]; then
   fail "No MongoDB pods found in namespace '${NAMESPACE}' with label role=mongo"
   echo -e "${YEL}  Verify the namespace: kubectl get pods -n ${NAMESPACE} -l role=mongo${RST}"
   EXIT_CODE=2
   fi

   # ── 1a. Crash log analysis ────────────────────────────────────────────────────
   if [[ ${#CRASH_PODS[@]} -gt 0 ]]; then
   hdr "STEP 1a — Crash Log Analysis"

   for POD in "${CRASH_PODS[@]}"; do
      info "Scanning crash logs: $POD"
      LOG=$($KCL logs "$POD" -c mongo --previous --tail=150 2>/dev/null || \
            $KCL logs "$POD" -c mongo --tail=150 2>/dev/null            || echo "")

      if echo "$LOG" | grep -q "51121\|Common point must be at least stable timestamp"; then
         fail "${POD} → fassert 51121 confirmed — oplog divergence (rolling-update primary collision)"
         COMMON=$(echo "$LOG" | grep -oE '"commonPoint":\{"t":[0-9]+,"i":[0-9]+\}' | head -1)
         STABLE=$(echo "$LOG" | grep -oE '"stableTimestamp":\{"t":[0-9]+,"i":[0-9]+\}' | head -1)
         [[ -n "$COMMON" ]] && info "  commonPoint    : $COMMON"
         [[ -n "$STABLE" ]] && info "  stableTimestamp: $STABLE"
         echo -e "  ${YEL}  Fix: delete PVC + pod to force resync from healthy primary${RST}"
      elif echo "$LOG" | grep -q "OplogStartMissing\|sync source.*diverged\|diverged"; then
         fail "${POD} → Oplog divergence (OplogStartMissing)"
      elif echo "$LOG" | grep -q "fassert\|FASSERT"; then
         FASSERT=$(echo "$LOG" | grep -m1 "fassert\|FASSERT" || true)
         fail "${POD} → Fatal assertion: ${FASSERT}"
      elif echo "$LOG" | grep -q "WiredTiger\|WT_ERROR"; then
         fail "${POD} → WiredTiger storage error — possible PVC corruption"
      elif [[ -z "$LOG" ]]; then
         warn "${POD} → No logs available (pod may not have started)"
      else
         warn "${POD} → Crashing — no known pattern matched. Last lines:"
         echo "$LOG" | tail -5 | sed 's/^/         /'
      fi
   done
   fi

   # ══════════════════════════════════════════════════════════════════════════════
   # STEP 2 — Replica Set Status
   # ══════════════════════════════════════════════════════════════════════════════
   hdr "STEP 2 — Replica Set Status"

   if [[ ${#RUNNING_PODS[@]} -eq 0 ]]; then
   fail "No running pod available to query rs.status()"
   EXIT_CODE=2
   else
   QUERY_POD="${RUNNING_PODS[0]}"
   info "Querying via ${QUERY_POD}"

   RS_RAW=$(run_mongosh "$QUERY_POD" \
      'var s=rs.status(); var o=s.optimes||{};
      JSON.stringify({
         set:s.set, ok:s.ok, myState:s.myState, term:s.term+"",
         lastCommittedT: (o.lastCommittedOpTime&&o.lastCommittedOpTime.ts)?o.lastCommittedOpTime.ts.t+"":"0",
         appliedT:       (o.appliedOpTime&&o.appliedOpTime.ts)?o.appliedOpTime.ts.t+"":"0",
         members:s.members.map(function(m){return{
            name:m.name.split(".")[0], state:m.stateStr, health:m.health,
            uptime:m.uptime, lastHBMsg:m.lastHeartbeatMessage||"",
            syncSrc:(m.syncSourceHost||"").split(".")[0],
            optimeT:m.optime&&m.optime.ts?m.optime.ts.t+"":"0"
         }})
      })' 2>/dev/null || echo "")

   if [[ -z "$RS_RAW" ]]; then
      fail "Could not retrieve rs.status() — auth failure or MongoDB not ready"
      EXIT_CODE=2
   else
      RS_SET=$(echo "$RS_RAW"  | jq -r '.set')
      RS_TERM=$(echo "$RS_RAW" | jq -r '.term')
      COMMITTED=$(echo "$RS_RAW" | jq -r '.lastCommittedT')
      APPLIED=$(echo "$RS_RAW"   | jq -r '.appliedT')
      LAG_SECS=$(( ${APPLIED:-0} - ${COMMITTED:-0} ))

      PRIMARY_COUNT=$(echo "$RS_RAW" | jq '[.members[] | select(.state=="PRIMARY")] | length')
      HEALTHY_COUNT=$(echo "$RS_RAW" | jq '[.members[] | select(.health==1)] | length')
      TOTAL_COUNT=$(echo "$RS_RAW"   | jq '.members | length')

      info "ReplicaSet: ${RS_SET}  term=${RS_TERM}  members=${TOTAL_COUNT}  healthy=${HEALTHY_COUNT}"
      echo ""

      # print member table
      printf "  %-14s  %-12s  %9s  %s\n" "POD" "STATE" "UPTIME" "SYNC_SOURCE"
      printf "  %-14s  %-12s  %9s  %s\n" "--------------" "------------" "---------" "-----------"
      while IFS= read -r member; do
         M_NAME=$(echo "$member"   | jq -r '.name')
         M_STATE=$(echo "$member"  | jq -r '.state')
         M_HEALTH=$(echo "$member" | jq -r '.health')
         M_UP=$(echo "$member"     | jq -r '.uptime')
         M_SRC=$(echo "$member"    | jq -r '.syncSrc')
         M_HB=$(echo "$member"     | jq -r '.lastHBMsg')

         STATE_COL="$GRN"
         [[ "$M_STATE" != "PRIMARY" && "$M_STATE" != "SECONDARY" ]] && STATE_COL="$RED"
         HEALTH_COL="$GRN"; [[ "$M_HEALTH" != "1" ]] && HEALTH_COL="$RED"

         printf "  ${HEALTH_COL}%-14s${RST}  ${STATE_COL}%-12s${RST}  %9ss  ←%s\n" \
         "$M_NAME" "$M_STATE" "$M_UP" "${M_SRC:-—}"
         if [[ -n "$M_HB" && "$M_HB" != "null" ]]; then
         echo -e "  ${YEL}              hb: ${M_HB:0:90}${RST}"
         fi
      done < <(echo "$RS_RAW" | jq -c '.members[]')

      echo ""

      # primary check
      if [[ "$PRIMARY_COUNT" -eq 0 ]]; then
         fail "NO PRIMARY elected — replica set cannot accept writes"
         EXIT_CODE=2
      elif [[ "$PRIMARY_COUNT" -eq 1 ]]; then
         ok "Primary elected (term ${RS_TERM})"
      else
         fail "Multiple primaries detected (${PRIMARY_COUNT}) — split-brain!"
         EXIT_CODE=2
      fi

      # healthy member count
      if [[ "$HEALTHY_COUNT" -lt 2 ]]; then
         fail "Only ${HEALTHY_COUNT}/${TOTAL_COUNT} members healthy — below majority, writes blocked"
         EXIT_CODE=2
      elif [[ "$HEALTHY_COUNT" -lt "$TOTAL_COUNT" ]]; then
         warn "${HEALTHY_COUNT}/${TOTAL_COUNT} members healthy — degraded but majority maintained"
         [[ $EXIT_CODE -lt 1 ]] && EXIT_CODE=1
      else
         ok "All ${TOTAL_COUNT}/${TOTAL_COUNT} members healthy"
      fi

      # uncommitted oplog lag (sign of a long-solo-primary run)
      if [[ $LAG_SECS -gt 300 ]]; then
         warn "Uncommitted oplog lag: ${LAG_SECS}s — primary has writes not yet majority-acknowledged"
         [[ $EXIT_CODE -lt 1 ]] && EXIT_CODE=1
      elif [[ $LAG_SECS -gt 0 ]]; then
         info "Minor uncommitted lag: ${LAG_SECS}s (normal during catch-up)"
      else
         ok "lastCommittedOpTime == appliedOpTime — no uncommitted lag"
      fi
   fi
   fi

   # ══════════════════════════════════════════════════════════════════════════════
   # STEP 3 — PVC Status
   # ══════════════════════════════════════════════════════════════════════════════
   hdr "STEP 3 — PersistentVolumeClaim Status"

   PVC_LINES=$($KCL get pvc -l role=mongo --no-headers 2>/dev/null)

   if [[ -z "$PVC_LINES" ]]; then
   warn "No MongoDB PVCs found"
   else
   while IFS= read -r line; do
      [[ -z "$line" ]] && continue
      PVC_NAME=$(echo "$line"   | awk '{print $1}')
      PVC_STATUS=$(echo "$line" | awk '{print $2}')
      PVC_SIZE=$(echo "$line"   | awk '{print $4}')
      PVC_AGE=$(echo "$line"    | awk '{print $NF}')

      case "$PVC_STATUS" in
         Bound)       ok   "${PVC_NAME}  status=Bound  size=${PVC_SIZE}  age=${PVC_AGE}" ;;
         Terminating) warn "${PVC_NAME}  status=Terminating — pod still holds PV (will clear on pod delete)"
                     [[ $EXIT_CODE -lt 1 ]] && EXIT_CODE=1 ;;
         Pending)     fail "${PVC_NAME}  status=Pending — storage provisioner may be stuck"
                     EXIT_CODE=2 ;;
         *)           warn "${PVC_NAME}  status=${PVC_STATUS}" ;;
      esac
   done < <(echo "$PVC_LINES")
   fi

   # ══════════════════════════════════════════════════════════════════════════════
   # STEP 4 — PodDisruptionBudget
   # ══════════════════════════════════════════════════════════════════════════════
   hdr "STEP 4 — PodDisruptionBudget"

   # Try common PDB names
   PDB_JSON=""
   for pdb_name in mongo-pdb mongodb-pdb mongo; do
   PDB_JSON=$($KCL get pdb "$pdb_name" -o json 2>/dev/null || echo "")
   [[ -n "$PDB_JSON" ]] && break
   done

   if [[ -z "$PDB_JSON" ]]; then
   warn "No MongoDB PDB found (tried: mongo-pdb, mongodb-pdb, mongo)"
   else
   CURR=$(echo "$PDB_JSON"    | jq '.status.currentHealthy')
   DESIRED=$(echo "$PDB_JSON" | jq '.status.desiredHealthy')
   ALLOWED=$(echo "$PDB_JSON" | jq '.status.disruptionsAllowed')
   MAX_UNA=$(echo "$PDB_JSON" | jq -r '.spec.maxUnavailable // "N/A"')
   PDB_NAME=$(echo "$PDB_JSON" | jq -r '.metadata.name')

   info "PDB '${PDB_NAME}': maxUnavailable=${MAX_UNA}  desiredHealthy=${DESIRED}"
   if [[ "$CURR" -ge "$DESIRED" ]]; then
      ok "${CURR}/${DESIRED} pods healthy — ${ALLOWED} disruption(s) currently allowed"
   else
      warn "${CURR}/${DESIRED} healthy — disruptionsAllowed=${ALLOWED} (rolling updates will stall)"
      [[ $EXIT_CODE -lt 1 ]] && EXIT_CODE=1
   fi
   fi

   # ══════════════════════════════════════════════════════════════════════════════
   # STEP 5 — Downstream Init-blocked or Crashed Services
   # ══════════════════════════════════════════════════════════════════════════════
   hdr "STEP 5 — Downstream Services"

   INIT_LINES=$($KCL get pods --no-headers 2>/dev/null \
   | grep -v "^mongo" \
   | grep -E "Init:|PodInitializing|CrashLoopBackOff" || true)

   INIT_COUNT=$(echo "$INIT_LINES" | grep -c . || true)

   if [[ "$INIT_COUNT" -gt 0 ]]; then
   warn "${INIT_COUNT} non-MongoDB pod(s) still blocked (Init / CrashLoop):"
   echo "$INIT_LINES" | awk '{printf "    %-50s  %s\n", $1, $3}'
   [[ $EXIT_CODE -lt 1 ]] && EXIT_CODE=1
   else
   ok "All downstream services are running"
   fi

   # ══════════════════════════════════════════════════════════════════════════════
   # FINAL VERDICT
   # ══════════════════════════════════════════════════════════════════════════════
   hdr "DIAGNOSIS SUMMARY"

   case $EXIT_CODE in
   0)
      echo -e "${GRN}${BOLD}  ✔  HEALTHY — MongoDB RS is fully operational${RST}"
      ;;
   1)
      echo -e "${YEL}${BOLD}  ⚠  DEGRADED — RS operational but has warnings${RST}"
      echo -e "${YEL}      Review warnings above. No immediate data risk.${RST}"
      ;;
   2)
      echo -e "${RED}${BOLD}  ✘  CRITICAL — MongoDB RS requires immediate action${RST}"
      echo ""
      if [[ ${#CRASH_PODS[@]} -gt 0 ]]; then
         echo -e "${YEL}  Likely cause : Oplog divergence (rolling-update primary collision)${RST}"
         echo -e "${YEL}  Recommended fix (wipes crashed nodes and resyncs from healthy primary):${RST}"
         echo ""
         for POD in "${CRASH_PODS[@]}"; do
         echo -e "    ${CYN}kubectl delete pvc mongo-data-${POD} -n ${NAMESPACE}${RST}"
         done
         for POD in "${CRASH_PODS[@]}"; do
         echo -e "    ${CYN}kubectl delete pod ${POD} -n ${NAMESPACE}${RST}"
         done
         echo ""
         echo -e "  ${RED}⚠  Verify the healthy primary holds all committed data before running.${RST}"
      fi
      ;;
   esac

   echo ""
   exit $EXIT_CODE

   ```

6. Execute the script with local path to the kubeconfig file you downloaded.

   ```shell
   ./mongo-diagnose.sh --kubeconfig /path/to/kubeconfig.conf
   ```

   ```shell hideClipboard "Example Output"
   STEP 1 — MongoDB Pod Status
   ✘  mongo-0  ready=0/1  restarts=12  status=CrashLoopBackOff  age=1h
   ✔  mongo-1  ready=1/1   restarts=0  age=10d
   ✔  mongo-2  ready=1/1   restarts=0  age=10d

   STEP 1a — Crash Log Analysis
   ➜ Scanning crash logs: mongo-0
   ✘ mongo-0 → fassert 51121 confirmed — oplog divergence (rolling-update primary collision)
   commonPoint    : "commonPoint":{"t":1681234567,"i":1}
   stableTimestamp: "stableTimestamp":{"t":1681230000,"i":1}
   Fix: delete PVC + pod to force resync from healthy primary

   STEP 2 — Replica Set Status
   ➜ Querying via mongo-1

   ReplicaSet: rs0  term=4  members=3  healthy=2

   POD              STATE         UPTIME      SYNC_SOURCE
   --------------   ------------  ---------   -----------
   mongo-1          PRIMARY       900000s     ←—
   mongo-2          SECONDARY     890000s     ←mongo-1
   mongo-0          RECOVERING    0s          ←mongo-1
   hb: the sync source has diverged

   ✔  Primary elected (term 4)
   ✘  Only 2/3 members healthy — below majority, writes blocked   <-- (script may mark critical)
   ⚠  Uncommitted oplog lag: 3600s — primary has writes not yet majority-acknowledged

   STEP 3 — PersistentVolumeClaim Status
   ✔  mongo-pvc-mongo-1  status=Bound  size=20Gi  age=10d
   ✔  mongo-pvc-mongo-2  status=Bound  size=20Gi  age=10d
   ✔  mongo-pvc-mongo-0  status=Bound  size=20Gi  age=1h

   STEP 4 — PodDisruptionBudget
   ➜ PDB 'mongo': maxUnavailable=1  desiredHealthy=2
   ✔  2/2 pods healthy — 0 disruption(s) currently allowed

   STEP 5 — Downstream Services
   ✔  All downstream services are running

   DIAGNOSIS SUMMARY

   ✘  CRITICAL — MongoDB RS requires immediate action

   Likely cause : Oplog divergence (rolling-update primary collision)
   Recommended fix (wipes crashed nodes and resyncs from healthy primary):

   kubectl delete pvc mongo-data-mongo-0 -n hubble-system
   kubectl delete pod mongo-0 -n hubble-system

   ⚠  Verify the healthy primary holds all committed data before running.
   ```

7. Promote a healthy node to primary. Refer to
   [Force a Self-Managed Replica Set Member to Become Primary](https://www.mongodb.com/docs/manual/tutorial/force-member-to-be-primary/)
   for further guidance.

8. Delete persistent volume claims and the unhealthy pods.

   ```shell
   kubectl delete pvc <mongo-pod-pvc> --namespace hubble-system
   kubectl delete pod <mongo-pod> --namespace hubble-system
   ```

Palette recreates all resources with the correct configuration.

## Scenario - MongoDB Feature Compatibility Version Mismatch after Palette Upgrade

When you upgrade a self-hosted Palette or Palette VerteX management cluster to 4.8, the `mongo` Pods in the
`hubble-system` namespace can fail to start and enter `CrashLoopBackOff`. Palette 4.8 ships MongoDB 8.0, which requires
a MongoDB Feature Compatibility Version (FCV) of 7.0 or later. Clusters whose MongoDB data was first created on Palette
4.5.x through 4.6.9 might still be at FCV 6.0.

When an upgrade fails due to this problem, the following message is added to the `mongo` container log.

```shell title="Example error output" hideClipboard
"msg":"Wrong mongod version"
UPGRADE PROBLEM: Found an invalid featureCompatibilityVersion document
Invalid feature compatibility version value '6.0'; expected '7.0' or '7.3' or '8.0'
```

The number of affected members varies. Recovery depends on whether any member is still running the MongoDB 7 image and
is Ready.

### Debug Steps

1. Log in to the Palette or Palette VerteX
   [system console](../enterprise-version/system-management/system-management.md#access-the-system-console).

2. From the left main menu, select **Enterprise Cluster**.

3. On the **Overview** tab, download the **Kubernetes Config File**.

4. Open a terminal window and set `KUBECONFIG` to point to the kubeconfig file you downloaded.

   ```shell
   export KUBECONFIG=~/Downloads/spectro-mgmt-cluster.kubeconfig
   ```

5. Check which MongoDB Pods are still on the previous release's image.

   ```shell
   kubectl --namespace hubble-system get pods --selector role=mongo \
     --output custom-columns='POD:.metadata.name,READY:.status.containerStatuses[0].ready,IMAGE:.spec.containers[0].image'
   ```

6. Choose the recovery path based on the output of the previous step.

   - **If two Pods are still on the previous MongoDB 7 image**, proceed to step 7. The crash-looping Pod starts on its
     next restart once the FCV is raised, and the upgrade continues. No image rollback or `helm rollback` is required.

   - **If all three Pods are already on the MongoDB 8 image**, first roll the `mongo` container image back to the
     previous MongoDB 7 tag and wait for the Pods to become Ready, then proceed to step 7. After the FCV is raised,
     restore the MongoDB 8 image or re-run the upgrade.

     :::warning

     Rolling the image back is safe in this situation only because MongoDB 8 never completed startup and so never
     upgraded the on-disk data files. Do not roll a MongoDB 7 image onto data that a MongoDB 8 server has already opened
     successfully.

     :::

7. From the output of step 5, select any Pod that is Ready and still on the MongoDB 7 image, and save its name and an
   environment variable.

   ```shell
   export MONGO_POD=mongo-0
   ```

8. Run the following command to find the current MongoDB FCV.

   <Tabs queryString="platform" defaultValue={props.edition === "Palette VerteX" ? "vertex" : "palette"}>

   <TabItem label="Palette" value="palette">

   ```shell
   kubectl exec --namespace hubble-system "${MONGO_POD}" --container mongo -- bash -c \
   'mongosh \
      --username "$MONGO_INITDB_ROOT_USERNAME" \
      --password "$MONGO_INITDB_ROOT_PASSWORD" \
      admin --quiet \
      --eval "printjson(db.adminCommand({ getParameter: 1, featureCompatibilityVersion: 1 }))"'
   ```

   </TabItem>

   <TabItem label="Palette VerteX" value="vertex">

   ```shell
   kubectl exec --namespace hubble-system "${MONGO_POD}" --container mongo -- bash -c \
   'mongosh \
      --username "$MONGODB_INITDB_ROOT_USERNAME" \
      --password "$MONGODB_INITDB_ROOT_PASSWORD" \
      --host "$HOSTNAME" \
      --tls \
      --tlsCAFile /var/mongodb/tls/ca.crt \
      --tlsCertificateKeyFile /var/mongodb/tls/tls-combined.pem \
      --tlsAllowInvalidHostnames \
      admin --quiet \
      --eval "printjson(db.adminCommand({ getParameter: 1, featureCompatibilityVersion: 1 }))"'
   ```

   </TabItem>

   </Tabs>

9. If the value is `6.0`, you must raise it on the ReplicaSet primary. Run the following command to identify the primary
   Pod and save its name to `MONGO_PRIMARY`.

   <Tabs queryString="platform" defaultValue={props.edition === "Palette VerteX" ? "vertex" : "palette"}>

   <TabItem label="Palette" value="palette">

   ```shell
   MONGO_PRIMARY=$(
      kubectl exec --namespace hubble-system "${MONGO_POD}" --container mongo -- bash -c \
        'mongosh \
           --username "$MONGO_INITDB_ROOT_USERNAME" \
           --password "$MONGO_INITDB_ROOT_PASSWORD" \
           admin --quiet \
           --eval "print(JSON.stringify(rs.hello()))"' \
      | jq --raw-output .primary \
      | awk -F. '{print $1}'
   )
   ```

   </TabItem>

   <TabItem label="Palette VerteX" value="vertex">

   ```shell
   MONGO_PRIMARY=$(
      kubectl exec --namespace hubble-system "${MONGO_POD}" --container mongo -- bash -c \
        'mongosh \
           --username "$MONGODB_INITDB_ROOT_USERNAME" \
           --password "$MONGODB_INITDB_ROOT_PASSWORD" \
           --host "$HOSTNAME" \
           --tls \
           --tlsCAFile /var/mongodb/tls/ca.crt \
           --tlsCertificateKeyFile /var/mongodb/tls/tls-combined.pem \
           --tlsAllowInvalidHostnames \
           admin --quiet \
           --eval "print(JSON.stringify(rs.hello()))"' \
      | jq --raw-output .primary \
      | awk -F. '{print $1}'
   )
   ```

   </TabItem>

   </Tabs>

10. Raise FCV to 7.0 on the primary Pod.

::: warning Raising the feature compatibility version cannot be undone in place. Raise it to `7.0` only. Do not set a
higher value. :::

    <Tabs queryString="platform" defaultValue={props.edition === "Palette VerteX" ? "vertex" : "palette"}>

    <TabItem label="Palette" value="palette">

    ```shell
    kubectl exec --namespace hubble-system "${MONGO_PRIMARY}" --container mongo -- bash -c \
      'mongosh \
         --username "$MONGO_INITDB_ROOT_USERNAME" \
         --password "$MONGO_INITDB_ROOT_PASSWORD" \
         admin --quiet \
         --eval "printjson(db.adminCommand({ setFeatureCompatibilityVersion: \"7.0\", confirm: true }))"'
    ```

    </TabItem>

    <TabItem label="Palette VerteX" value="vertex">

    ```shell
    kubectl exec --namespace hubble-system "${MONGO_PRIMARY}" --container mongo -- bash -c \
      'mongosh \
         --username "$MONGODB_INITDB_ROOT_USERNAME" \
         --password "$MONGODB_INITDB_ROOT_PASSWORD" \
         --host "$HOSTNAME" \
         --tls \
         --tlsCAFile /var/mongodb/tls/ca.crt \
         --tlsCertificateKeyFile /var/mongodb/tls/tls-combined.pem \
         --tlsAllowInvalidHostnames \
         admin --quiet \
         --eval "printjson(db.adminCommand({ setFeatureCompatibilityVersion: \"7.0\", confirm: true }))"'
    ```

    </TabItem>

    </Tabs>

Confirm that the change replicated. Repeat the check command from step 8 for `mongo-0`, `mongo-1` and `mongo-2` in turn,
substituting the Pod name, and confirm each returns `7.0` before you resume the upgrade.

## Scenario - VerteX Management Appliance Fails to Upgrade due to Stuck LINSTOR Satellite Pods

When attempting to upgrade the VerteX Management Appliance, the `linstor-satellite.*` and `linstor-csi-node.*` pods may
become stuck, which causes the upgrade process to stall. This is because the `linstor-satellite.*` pods may be using an
incorrect [Distributed Replicated Block Device (DRBD)](https://linbit.com/drbd-user-guide/drbd-guide-9_0-en/) image for
the `drbd-module-loader` container.

To resolve this issue, you can check whether the pods are using an incorrect image and update them if necessary.

### Debug Steps

1. Log in to the Local UI of the leader node of your VerteX management cluster. By default, Local UI is accessible at
   `https://<node-ip>:5080`. Replace `<node-ip>` with the IP address of the leader node.

2. From the left main menu, click **Cluster**.

3. Under **Environment**, download the **Admin Kubeconfig File** by clicking on the `<cluster-name>.kubeconfig`
   hyperlink.

4. Open a terminal session in an environment that has network access to the VerteX management cluster.

5. Issue the following command to set the `KUBECONFIG` environment variable to the path of the kubeconfig file you
   downloaded in step 3.

   ```bash
   export KUBECONFIG=<path-to-kubeconfig-file>
   ```

6. Use the following command to check the status of these pods in the `piraeus-system` namespace.

   ```bash
   kubectl get pods --namespace piraeus-system
   ```

   In the output, look for the status of the `linstor-satellite.*` pods.

   ```shell hideClipboard title="Example output"
   NAME                                                            READY   STATUS                  RESTARTS         AGE
   ha-controller-2886l                                             1/1     Running                 0                25h
   ha-controller-nnvqt                                             1/1     Running                 1 (29m ago)      25h
   ha-controller-qhc26                                             1/1     Running                 1 (36m ago)      25h
   linstor-controller-69b8ff6479-ccpzx                             1/1     Running                 0                31m
   linstor-csi-controller-78c8bc4d55-5gk2b                         7/7     Running                 4 (28m ago)      38m
   linstor-csi-node-dp8lm                                          0/3     Error                   0                25h
   linstor-csi-node-r2hfv                                          0/3     Error                   0                25h
   linstor-csi-node-tpt6h                                          3/3     Running                 0                25h
   linstor-satellite.edge-1d3f3842cb0fdcef14b65cb510b5974f-5vkml   2/2     Running                 0                25h
   linstor-satellite.edge-53583842350d90345a1f7251033cb228-8s7js   0/2     Init:CrashLoopBackOff   10 (2m54s ago)   26m
   linstor-satellite.edge-c0913842383ebd183d13d1458bb762c5-78q97   0/2     Init:CrashLoopBackOff   11 (3m46s ago)   33m
   piraeusoperator-piraeus-controller-manager-6f8988d598-b2v57     1/1     Running                 1 (28m ago)      25h
   ```

7. If any of the `linstor-satellite.*` pods are not in a **Running** state, use the following command to describe the
   pods. Replace `<pod-name>` with the name of the LINSTOR satellite pod you want to inspect.

   ```bash
   kubectl describe pod <pod-name> --namespace piraeus-system
   ```

   Look for events indicating that the pod is attempting to use the `drbd9-jammy:v9.2.13` image for the
   `drbd-module-loader` container, such as the following example.

   ```shell hideClipboard title="Example output" {7,10}
   ...
   Events:
     Type     Reason     Age                   From               Message
     ----     ------     ----                  ----               -------
     Normal   Scheduled  34m                   default-scheduler  Successfully assigned piraeus-system/linstor-satellite.edge-c0913842383ebd183d13d1458bb762c5-78q97 to edge-c0913842383ebd183d13d1458bb762c5
     Warning  BackOff    26m (x6 over 31m)     kubelet            Back-off restarting failed container drbd-module-loader in pod linstor-satellite.edge-c0913842383ebd183d13d1458bb762c5-78q97_piraeus-system(71ea7db5-cc2c-4585-b1f7-fcc19bf14891)
     Normal   Pulled     26m (x5 over 34m)     kubelet            Container image "us-docker.pkg.dev/palette-images-fips/packs/piraeus-operator/2.8.1/drbd9-jammy:v9.2.13" already present on machine
     Normal   Created    26m (x5 over 34m)     kubelet            Created container: drbd-module-loader
     Normal   Started    26m (x5 over 34m)     kubelet            Started container drbd-module-loader
     Normal   Pulled     5m58s (x7 over 25m)   kubelet            Container image "us-docker.pkg.dev/palette-images-fips/packs/piraeus-operator/2.8.1/drbd9-jammy:v9.2.13" already present on machine
     Normal   Created    5m58s (x7 over 25m)   kubelet            Created container: drbd-module-loader
     Normal   Started    5m58s (x7 over 25m)   kubelet            Started container drbd-module-loader
     Warning  BackOff    3m41s (x53 over 23m)  kubelet            Back-off restarting failed container drbd-module-loader in pod linstor-satellite.edge-c0913842383ebd183d13d1458bb762c5-78q97_piraeus-system(71ea7db5-cc2c-4585-b1f7-fcc19bf14891)
   ```

8. If any of the `linstor-satellite.*` pods are using the `drbd9-jammy:v9.2.13` image, issue the following command to
   create a manifest that corrects the image reference for the `drbd-module-loader` container.

   ```bash
   kubectl apply --filename - <<EOF
   apiVersion: piraeus.io/v1
   kind: LinstorSatelliteConfiguration
   metadata:
     name: custom-loader-image
     namespace: piraeus-system
   spec:
     podTemplate:
       spec:
         initContainers:
           - name: drbd-module-loader
             image: us-docker.pkg.dev/palette-images-fips/packs/piraeus-operator/2.8.1/dbrd-loader:v2.8.1
             imagePullPolicy: IfNotPresent
   EOF
   ```

   ```shell hideClipboard title="Expected output"
   linstorsatelliteconfiguration.piraeus.io/custom-loader-image created
   ```

9. Wait for the `linstor-satellite.*` pods to be recreated with the new image.

10. Verify that the `drbd-module-loader` container is using the new image by describing the `linstor-satellite.*` pods.
    Replace `<pod-name>` with the name of the pod you want to check. You may need to issue
    `kubectl get pods --namespace piraeus-system` first as the pod names will have changed.

    ```bash
    kubectl describe pods <pod-name> --namespace piraeus-system
    ```

    Look for events indicating that the `drbd-module-loader` container is now using the `dbrd-loader:v2.8.1` image.

    ```shell hideClipboard title="Example output" {6}
    ...
    Events:
     Type    Reason     Age    From               Message
     ----    ------     ----   ----               -------
     Normal  Scheduled  4m44s  default-scheduler  Successfully assigned piraeus-system/linstor-satellite.edge-c0913842383ebd183d13d1458bb762c5-wfd4q to edge-c0913842383ebd183d13d1458bb762c5
     Normal  Pulled     4m45s  kubelet            Container image "us-docker.pkg.dev/palette-images-fips/packs/piraeus-operator/2.8.1/dbrd-loader:v2.8.1" already present on machine
     Normal  Created    4m45s  kubelet            Created container: drbd-module-loader
     Normal  Started    4m44s  kubelet            Started container drbd-module-loader
    ```

The VerteX Management Appliance upgrade process will then continue. You can monitor the upgrade progress in Local UI.

## Scenario - Palette/VerteX Management Appliance Installation Stalled due to piraeus-operator Pack in Error State

During the installation of the [Palette](../enterprise-version/install-palette/palette-management-appliance.md) or
[VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md), the `piraeus-operator`
pack can enter an error state in Local UI. This can be caused by stalled creation of Kubernetes secrets in the
`piraeus-system` namespace and can prevent the installation from completing successfully.

To resolve, you can manually delete any secrets in the `piraeus-system` namespace that have a `pending-install` status
label. This will allow the `piraeus-operator` pack to complete its deployment and the Palette/VerteX Management
Appliance installation to proceed.

### Debug Steps

1. Log in to the Local UI of the leader node of your Palette/VerteX management cluster. By default, Local UI is
   accessible at `https://<node-ip>:5080`. Replace `<node-ip>` with the IP address of the leader node.

2. From the left main menu, click **Cluster**.

3. Download the **Admin Kubeconfig File** by clicking on the `<cluster-name>.kubeconfig` hyperlink.

4. Open a terminal session in an environment that has network access to the Palette/VerteX management cluster.

5. Issue the following command to set the `KUBECONFIG` environment variable to the path of the kubeconfig file you
   downloaded in step 3.

   ```bash
   export KUBECONFIG=<path-to-kubeconfig-file>
   ```

6. Use `kubectl` to list all secrets in the `piraeus-system` namespace.

   ```bash
   kubectl get secrets --namespace piraeus-system
   ```

   ```bash hideClipboard title="Example output"
   NAME                                                      TYPE                             DATA   AGE
   sh.helm.release.v1.piraeusoperator-linstor-gui.v1         helm.sh/release.v1               1      1h
   sh.helm.release.v1.piraeusoperator-linstor-gui.v2         helm.sh/release.v1               1      1h
   sh.helm.release.v1.piraeusoperator-piraeus-cluster.v1     helm.sh/release.v1               1      1h
   sh.helm.release.v1.piraeusoperator-piraeus-dashboard.v1   helm.sh/release.v1               1      1h
   sh.helm.release.v1.piraeusoperator-piraeus.v1             helm.sh/release.v1               1      1h
   sh.helm.release.v1.piraeusoperator-piraeus.v2             helm.sh/release.v1               1      1h
   ```

7. Use the following command to check each secret for a `pending-install` status label. Replace `<secret-name>` with the
   name of the secret you want to check.

   ```bash
   kubectl describe secrets <secret-name> --namespace piraeus-system
   ```

   ```shell hideClipboard title="Example output" {6}
   Name:         sh.helm.release.v1.piraeusoperator-piraeus-cluster.v1
   Namespace:    piraeus-system
   Labels:       modifiedAt=0123456789
                 name=piraeusoperator-piraeus-cluster
                 owner=helm
                 status=pending-install
                 version=1
   Annotations:  <none>

   Type:  helm.sh/release.v1

   Data
   ====
   release:  7156 bytes
   ```

   :::tip

   You can also try using the following command to filter for secrets with a `pending-install` status label.

   ```bash
   kubectl describe secrets --namespace piraeus-system --selector status=pending-install
   ```

   :::

8. If you find any secrets with this label, delete them using the following command. Replace `<secret-name>` with the
   name of the secret you want to delete.

   ```bash
   kubectl delete secrets <secret-name> --namespace piraeus-system
   ```

9. After deleting any secrets with a `pending-install` status label, wait for the `piraeus-operator` pack to enter a
   **Running** status in Local UI. The installation of Palette/VerteX Management Appliance should then proceed
   successfully.

## Scenario - Unexpected Logouts in Tenant Console After Palette/VerteX Management Appliance Installation

After installing self-hosted Palette/Palette VerteX using the
[Palette Management Appliance](../enterprise-version/install-palette/palette-management-appliance.md) or
[VerteX Management Appliance](../vertex/install-palette-vertex/vertex-management-appliance.md), you may experience
unexpected logouts when using the tenant console. This can be caused by a time skew on your Palette/VerteX management
cluster nodes, which leads to authentication issues.

To verify the system time, open a terminal session on each node in your Palette/VerteX management cluster and issue the
following command to check the system time.

```bash
timedatectl
```

An output similar to the following will be displayed. A time skew is indicated by the `Local time` and `Universal time`
values being different across the nodes.

<Tabs>

<TabItem value="node1" label="Example output from node 1">

```shell hideClipboard
               Local time: Fri 2025-07-11 09:41:42 UTC
           Universal time: Fri 2025-07-11 09:41:42 UTC
                 RTC time: Fri 2025-07-11 09:41:42
                Time zone: UTC (UTC, +0000)
System clock synchronized: no
              NTP service: active
          RTC in local TZ: no
```

</TabItem>

<TabItem value="node2" label="Example output from node 2">

```shell hideClipboard
               Local time: Fri 2025-07-11 09:41:45 UTC
           Universal time: Fri 2025-07-11 09:41:45 UTC
                 RTC time: Fri 2025-07-11 09:41:45
                Time zone: UTC (UTC, +0000)
System clock synchronized: no
              NTP service: active
          RTC in local TZ: no
```

</TabItem>

<TabItem value="node3" label="Example output from node 3">

```shell hideClipboard
               Local time: Fri 2025-07-11 09:41:49 UTC
           Universal time: Fri 2025-07-11 09:41:49 UTC
                 RTC time: Fri 2025-07-11 09:41:49
                Time zone: UTC (UTC, +0000)
System clock synchronized: no
              NTP service: active
          RTC in local TZ: no
```

</TabItem>

</Tabs>

You may also notice errors in the `auth-*` pod logs in the `hubble-system` namespace similar to the following.

```bash title="Example command to extract logs from auth pod"
kubectl logs --namespace hubble-system auth-5f95c77cb-49jtv
```

```shell hideClipboard title="Example output"
auth-5f95c77cb-49jtv Jul  7 17:22:46.378 ERROR [hubble_token.go:426/hucontext.getClaimsFromToken] [Unable to parse the token 'abcd...1234' due to Token used before
issued]
auth-5f95c77cb-49jtv Jul  7 17:22:46.378 ERROR [auth_service.go:282/service.(*AuthService).Logout] [provided token 'xxxxx' is not valid Token used before issued]
```

This indicates that the system time on your Palette/VerteX management cluster nodes is not synchronized with a Network
Time Protocol (NTP) server. To resolve this issue, you can configure an NTP server in the Palette/VerteX management
cluster settings.

### Debug Steps

1. Log in to Local UI of the leader node of your Palette/VerteX management cluster.

2. On the left main menu, click **Cluster**.

3. Click **Actions** in the top-right corner and select **Cluster Settings** from the drop-down menu.

4. In the **Network Time Protocol (NTP) (Optional)** field, enter the NTP server that you want to use for your
   Palette/VerteX management cluster. For example, you can use `pool.ntp.org` or any other NTP server that is accessible
   from your Palette/VerteX management cluster nodes.

5. Click **Save Changes** to apply the changes.

## Scenario - IP Pool Exhausted During Airgapped Upgrade

When upgrading a self-hosted airgapped cluster to version 4.6.32, the IPAM controller may report an `Exhausted IP Pools`
error despite having available IP addresses. This is due to a race condition in CAPV version 1.12.0, which may lead to
an orphaned IP claim when its associated VMware vSphere machine is deleted during the control plane rollout. When this
occurs, the IP claim and IP address are not cleaned up, keeping the IP reserved and exhausting the IP pool. To complete
the upgrade, you must manually release the orphaned claim holding the IP address.

### Debug Steps

1. Open up a terminal session in an environment that has network access to the cluster. Refer to
   [Access Cluster with CLI](../clusters/cluster-management/palette-webctl.md) for additional guidance.

2. Issue the following command to list the IP addresses of the current nodes in the cluster.

   :::info

   The airgap support VM is not listed, only the nodes in the cluster.

   :::

   ```bash
   kubectl get nodes \
   --output jsonpath='{range .items[*]}{.status.addresses[?(@.type=="InternalIP")].address}{"\n"}{end}'
   ```

   ```bash hideClipboard title="Example output"
   10.10.227.13
   10.10.227.11
   10.10.227.14
   ```

3. List all IP claims in the `spectro-mgmt` namespace. The base `spectro-mgmt-cluster` claim belongs to the airgap
   support VM.

   ```bash
   kubectl get ipclaim --namespace spectro-mgmt
   ```

   ```bash hideClipboard title="Example output"
   NAMESPACE      NAME                                   AGE
   spectro-mgmt   spectro-mgmt-cluster                   29h
   spectro-mgmt   spectro-mgmt-cluster-cp-43978-dw858-0  14h
   spectro-mgmt   spectro-mgmt-cluster-cp-43978-p2bpg-0  29h
   spectro-mgmt   spectro-mgmt-cluster-cp-dt44d-0        14h
   spectro-mgmt   spectro-mgmt-cluster-cp-qx4vw-0        6m
   ```

4. Map each claim to its allocated IP.

   ```bash
   kubectl get ipclaim --namespace spectro-mgmt \
   --output jsonpath='{range .items[*]}{.metadata.name}{"\t"}{.status.address.name}{"\n"}{end}'
   ```

   Compare the IP addresses of the nodes in the cluster to the IP addresses in the claim list, ignoring the
   `spectro-mgmt-cluster` claim of the airgap support VM. The IP that appears in the claim list that does not appear in
   the node list is the orphaned claim. In the below example, the orphaned claim is `spectro-mgmt-cluster-cp-qx4vw-0`,
   which is tied to the IP address 10.10.227.12 (`spectro-mgmt-cluster-cluster1-10-10-227-12`).

   ```bash hideClipboard title="Example output" {5}
   spectro-mgmt-cluster                   spectro-mgmt-cluster-cluster1-10-10-227-10
   spectro-mgmt-cluster-cp-43978-dw858-0  spectro-mgmt-cluster-cluster1-10-10-227-14
   spectro-mgmt-cluster-cp-43978-p2bpg-0  spectro-mgmt-cluster-cluster1-10-10-227-13
   spectro-mgmt-cluster-cp-dt44d-0        spectro-mgmt-cluster-cluster1-10-10-227-11
   spectro-mgmt-cluster-cp-qx4vw-0        spectro-mgmt-cluster-cluster1-10-10-227-12
   ```

5. Delete the orphaned claim.

   ```bash
   kubectl delete ipclaim --namespace spectro-mgmt <claim-name>
   ```

   ```bash hideClipboard title="Example command"
   kubectl delete ipclaim --namespace spectro-mgmt spectro-mgmt-cluster-cp-qx4vw-0
   ```

6. Re-run the upgrade. For guidance, refer to the applicable upgrade guide for your airgapped instance of
   [Palette](../enterprise-version/upgrade/upgrade-vmware/airgap.md) or
   [VerteX](../vertex/upgrade/upgrade-vmware/airgap.md).

## Scenario - Self-Linking Error

When installing an Enterprise Cluster, you may encounter an error stating that the enterprise cluster is unable to
self-link. Self-linking is the process of Palette or VerteX becoming aware of the Kubernetes cluster it is installed on.
This error may occur if the self-hosted pack registry specified in the installation is missing the Certificate Authority
(CA). This issue can be resolved by adding the CA to the pack registry.

### Debug Steps

1. Log in to the pack registry server that you specified in the Palette or VerteX installation.

2. Download the CA certificate from the pack registry server. Different OCI registries have different methods for
   downloading the CA certificate. For Harbor, check out the
   [Download the Harbor Certificate](https://goharbor.io/docs/1.10/working-with-projects/working-with-images/pulling-pushing-images/#download-the-harbor-certificate)
   guide.

3. Log in to the system console. Refer to
   [Access Palette system console](../enterprise-version/system-management/system-management.md#access-the-system-console)
   or [Access Vertex system console](../vertex/system-management/system-management.md#access-the-system-console) for
   additional guidance.

4. From the left navigation menu, select **Administration** and click on the **Pack Registries** tab.

5. Click on the **three-dot Menu** icon for the pack registry that you specified in the installation and select
   **Edit**.

6. Click on the **Upload file** button and upload the CA certificate that you downloaded in step 2.

7. Check the box **Insecure Skip TLS Verify** and click on **Confirm**.

![A pack registry configuration screen.](/troubleshooting_enterprise-install_pack-registry-tls.webp)

After a few moments, a system profile will be created and Palette or VerteX will be able to self-link successfully. If
you continue to encounter issues, contact our support team by emailing
[support@spectrocloud.com](mailto:support@spectrocloud.com) so that we can provide you with further guidance.

## Scenario - Enterprise Backup Stuck

In the scenario where an enterprise backup is stuck, a restart of the management pod may resolve the issue. Use the
following steps to restart the management pod.

### Debug Steps

1. Open up a terminal session in an environment that has network access to the Kubernetes cluster. Refer to the
   [Access Cluster with CLI](../clusters/cluster-management/palette-webctl.md) for additional guidance.

2. Identify the `mgmt` pod in the `hubble-system` namespace. Use the following command to list all pods in the
   `hubble-system` namespace and filter for the `mgmt` pod.

   ```shell
   kubectl get pods --namespace hubble-system | grep mgmt
   ```

   ```shell hideClipboard
   mgmt-f7f97f4fd-lds69                   1/1     Running   0             45m
   ```

3. Restart the `mgmt` pod by deleting it. Use the following command to delete the `mgmt` pod. Replace `<mgmt-pod-name>`
   with the actual name of the `mgmt` pod that you identified in step 2.

   ```shell
   kubectl delete pod <mgmt-pod-name> --namespace hubble-system
   ```

   ```shell hideClipboard
   pod "mgmt-f7f97f4fd-lds69" deleted
   ```

## Scenario - Non-Unique vSphere CNS Mapping

In Palette and VerteX releases 4.4.8 and earlier, Persistent Volume Claims (PVCs) metadata do not use a unique
identifier for self-hosted Palette clusters. This causes incorrect Cloud Native Storage (CNS) mappings in vSphere,
potentially leading to issues during node operations and upgrades.

This issue is resolved in Palette and VerteX releases starting with 4.4.14. However, upgrading to 4.4.14 will not
automatically resolve this issue. If you have self-hosted instances of Palette in your vSphere environment older than
4.4.14, you should execute the following utility script manually to make the CNS mapping unique for the associated PVC.

### Debug Steps

1. Ensure your machine has network access to your self-hosted Palette instance with `kubectl`. Alternatively, establish
   an SSH connection to a machine where you can access your self-hosted Palette instance with `kubectl`.

2. Log in to your self-hosted Palette instance System Console.

3. In the **Main Menu**, click **Enterprise Cluster**.

4. In the cluster details page, scroll down to the **Kubernetes Config File** field and download the kubeconfig file.

5. Issue the following command to download the utility script.

   ```bash
   curl --output csi-helper https://software.spectrocloud.com/tools/csi-helper/csi-helper
   ```

6. Adjust the permission of the script.

   ```bash
   chmod +x csi-helper
   ```

7. Issue the following command to execute the utility script. Replace the placeholder with the path to your kubeconfig
   file.

   ```bash
   ./csi-helper --kubeconfig=<PATH_TO_KUBECONFIG>
   ```

8. Issue the following command to verify that the script has updated the cluster ID.

   ```bash
   kubectl describe configmap vsphere-cloud-config --namespace=kube-system
   ```

   If the update is successful, the cluster ID in the ConfigMap will have a unique ID assigned instead of
   `spectro-mgmt/spectro-mgmt-cluster`.

   ```hideClipboard {12}
   Name:         vsphere-cloud-config
   Namespace:    kube-system
   Labels:       component=cloud-controller-manager
               vsphere-cpi-infra=config
   Annotations:  cluster.spectrocloud.com/last-applied-hash: 17721994478134573986

   Data
   ====
   vsphere.conf:
   ----
   [Global]
   cluster-id = "896d25b9-bfac-414f-bb6f-52fd469d3a6c/spectro-mgmt-cluster"

   [VirtualCenter "vcenter.spectrocloud.dev"]
   insecure-flag = "true"
   user = "example@vsphere.local"
   password = "************"

   [Labels]
   zone = "k8s-zone"
   region = "k8s-region"


   BinaryData
   ====

   Events:  <none>
   ```

## Scenario - "Too Many Open Files" in Cluster

When viewing logs for Enterprise or [Private Cloud Gateway](../clusters/pcg/pcg.md) clusters, you may encounter a "too
many open files" error, which prevents logs from tailing after a certain point. To resolve this issue, you must increase
the maximum number of file descriptors for each node on your cluster.

### Debug Steps

Repeat the following process for each node in your cluster.

1. Log in to a node in your cluster.

   ```bash
   ssh -i <key-name> <spectro@hostname>
   ```

2. Switch to `sudo` mode using the command that best fits your system and preferences.

   ```bash
   sudo --login
   ```

3. Increase the maximum number of file descriptors that the kernel can allocate system-wide.

   ```bash
   echo "fs.file-max = 1000000" > /etc/sysctl.d/99-maxfiles.conf
   ```

4. Apply the updated `sysctl` settings. The increased limit is returned.

   ```bash
   sysctl -p /etc/sysctl.d/99-maxfiles.conf
   ```

   ```bash hideClipboard
   fs.file-max = 1000000
   ```

5. Restart the `kubelet` and `containerd` services.

   ```bash
   systemctl restart kubelet containerd
   ```

6. Confirm that the change was applied.

   ```bash
   sysctl fs.file-max
   ```

   ```bash hideClipboard
   fs.file-max = 1000000
   ```

## Scenario - MAAS and VMware vSphere Clusters Fail Image Resolution in Non-Airgap Environments

In Palette or VerteX non-airgap installations with versions 4.2.13 to 4.5.22, MAAS and VMware vSphere clusters may fail
to provision due to image resolution errors. These environments have incorrectly configured default image endpoints. To
resolve this issue, you must manually set these endpoints.

### Debug Steps

1. Open a terminal with connectivity to your self-hosted environment.

2. Execute the following command to save the base URL of your Palette instance API to the `BASE_URL` environment value.
   Add your correct URL in place of `REPLACE_ME`.

   ```shell
   export BASE_URL="REPLACE ME"
   ```

3. Use the following command to log in to the Palette System API by using the `/v1/auth/syslogin` endpoint. Ensure you
   replace the credentials below with your system console credentials.

   ```bash
   curl --location '$BASE_URL/v1/auth/syslogin' \
   --header 'Content-Type: application/json' \
   --data '{
     "password": "**********",
     "username": "**********"
   }'
   ```

   The output displays the authorization token.

   ```json hideClipboard
   {
     "Authorization": "**********.",
     "IsPasswordReset": true
   }
   ```

4. Copy the authorization token to your clipboard and assign it to an environment variable. Replace the placeholder
   below with the value from the output.

   ```shell hideClipboard
   export TOKEN=**********
   ```

5. Execute the following command to set the MAAS image endpoint to `https://maasgoldenimage.s3.amazonaws.com`. Replace
   the `caCert` value below with the Certificate Authority (CA) certificate for your self-hosted environment.

   ```shell
   curl --request PUT '$BASE_URL/v1/system/config/maas/image' \
   --header 'Authorization: $TOKEN' \
   --header 'Content-Type: application/json' \
   --data '{
      "spec": {
         "imagesHostEndpoint": "https://maasgoldenimage.s3.amazonaws.com",
         "insecureSkipVerify": false,
         "caCert": "**********"
      }
   }'
   ```

6. Execute the following command to set the VMware vSphere image endpoint to
   `https://vmwaregoldenimage.s3.amazonaws.com`. Replace the `caCert` value below with the Certificate Authority (CA)
   certificate for your self-hosted environment.

   ```shell
   curl --request PUT '$BASE_URL/v1/system/config/vsphere/image' \
   --header 'Authorization: $TOKEN' \
   --header 'Content-Type: application/json' \
   --data '{
      "spec": {
         "imagesHostEndpoint": "https://vmwaregoldenimage.s3.amazonaws.com",
         "insecureSkipVerify": false,
         "caCert": "**********"
      }
   }'
   ```

MAAS and VMware vSphere clusters will now be successfully provisioned on your self-hosted Palette environment.

## Scenario - Rollback LINSTOR High Availability Configuration on Single Node Environments

[Palette Management Appliance](../enterprise-version/upgrade/palette-management-appliance.md) and
[VerteX Management Appliance](../vertex/upgrade/vertex-management-appliance.md) upgrades from 4.7.27 require executing
an additional script that configures the `linstor-lvm-storage` StorageClass. This script should only be executed for
High Availability (HA) environments.

If you accidentally used the script in a single-node environment, take the following steps to rollback the changes and
restore your environment configuration.

### Debug Steps

1. Log in to Local UI of the leader node of your Palette management cluster. For example,
   `https://<palette-leader-node-ip>:5080`.

2. From the left main menu, click **Cluster**.

3. On the **Overview** tab, within the **Environment** section, click the link for the **Admin Kubeconfig File** to
   download the kubeconfig file.

4. On your local machine, ensure you have `kubectl` installed and set the `KUBECONFIG` environment variable to point to
   the downloaded kubeconfig file.

   ```bash
   export KUBECONFIG=/path/to/downloaded/kubeconfig/file
   ```

5. Export the `linstor-lvm-storage` StorageClass configuration and save it to the `linstor-lvm-storage.yaml` YAML file.

   ```bash
   kubectl get storageclass linstor-lvm-storage --output yaml > linstor-lvm-storage.yaml
   ```

6. Use your preferred editor to modify the `linstor-lvm-storage.yaml`. Change value of the `placementCount` field to
   `1`. The upgrade script will have set it to `3`.

   ```yaml {12}
   allowVolumeExpansion: true
   apiVersion: storage.k8s.io/v1
   kind: StorageClass
   metadata:
     annotations:
       helm.sh/hook: post-install,post-upgrade
       kubectl.kubernetes.io/last-applied-configuration: |
         {"allowVolumeExpansion":true,"apiVersion":"storage.k8s.io/v1","kind":"StorageClass","metadata":{"annotations":{"helm.sh/hook":"post-install,post-upgrade","storageclass.kubernetes.io/is-default-class":"false"},"name":"linstor-lvm-storage"},"parameters":{"placementCount":"3","resourceGroup":"lvm-ha","storagePool":"lvm-thin"},"provisioner":"linstor.csi.linbit.com","reclaimPolicy":"Delete","volumeBindingMode":"WaitForFirstConsumer"}
       storageclass.kubernetes.io/is-default-class: "false"
       name: linstor-lvm-storage
   parameters:
     placementCount: "1"
     resourceGroup: lvm-ha
     storagePool: lvm-thin
   provisioner: linstor.csi.linbit.com
   reclaimPolicy: Delete
   volumeBindingMode: WaitForFirstConsumer
   ```

7. Navigate back to your terminal. Execute the following command to delete the existing StorageClass.

   ```bash
   kubectl delete storageclass linstor-lvm-storage
   ```

8. Create the StorageClass using the modified file.

   ```bash
   kubectl apply --file linstor-lvm-storage.yaml
   ```

<!-- prettier-ignore-start -->

9. Delete the <VersionedLink text="Zot Registry" url="/integrations/packs/?pack=zot-registry" /> pack from the cluster. Replace the `cluster-namespace` placeholder with your own value.


   <Tabs>

   <TabItem label="Palette" value="palette">

   ```bash
   kubectl delete pack --namespace <cluster-namespace> zot-registry
   ```

   </TabItem>

   <TabItem label="Palette VerteX" value="vertex">

   ```bash
   kubectl delete pack --namespace <cluster-namespace> zot-registry-fips
   ```

   </TabItem>
   </Tabs>

<!-- prettier-ignore-end -->

10. Upload the content bundle for your current version of the management appliance to reinstall the Zot Registry pack.
    Refer to the [Upload Content Bundle](../clusters/edge/local-ui/cluster-management/upload-content-bundle.md) guide
    for further information.
