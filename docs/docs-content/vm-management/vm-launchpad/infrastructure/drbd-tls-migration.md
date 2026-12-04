---
sidebar_label: "DRBD TLS Migration"
title: "Migrate Existing DRBD Volumes to TLS"
description:
  "Protect existing Piraeus volumes before you upgrade a FIPS PaletteAI VM Launchpad appliance, and migrate them to DRBD
  TLS after the upgrade."
icon: " "
hide_table_of_contents: false
sidebar_position: 25
tags: ["vmo", "vm launchpad", "infrastructure", "storage"]
---

Starting with version 4.10.27, FIPS PaletteAI VM Launchpad appliances encrypt the
[Distributed Replicated Block Device (DRBD)](https://linbit.com/drbd-user-guide/drbd-guide-9_0-en/) replication traffic
of their Piraeus volumes with TLS. Volumes that you create after the upgrade use TLS. Volumes that existed before the
upgrade keep using plain TCP until you migrate them. Use this page to protect the existing volumes before you upgrade,
and to migrate them to TLS after the upgrade.

Non-FIPS VM Launchpad appliances do not encrypt DRBD replication traffic, so this page does not apply to them.

## How DRBD TLS Migration Works

The upgrade turns on TLS for every volume through the cluster-wide `DrbdOptions/Net/tls` LINSTOR property. DRBD cannot
switch a connected volume to TLS. When the property changes, LINSTOR fails to apply it to the existing volumes and
reports the `transport net_conf_change failed: -22` error. The volumes keep replicating over plain TCP, so the upgrade
appears to succeed. After a node restarts, the volumes can fail to attach on every node, and the VMs and pods that use
them cannot start.

To prevent this, set the `DrbdOptions/Net/tls` property to `no` on every existing LINSTOR resource definition before you
upgrade. The resource definition property overrides the cluster-wide property, so the existing volumes stay on plain TCP
through the upgrade, and new volumes still use TLS.

After the upgrade, migrate the existing volumes to TLS during a maintenance window. For each volume, the migration
script sets the property to `yes`, pauses I/O on every node that holds the volume, closes the DRBD connections, and
applies the configuration again, which reopens the connections with TLS. The script migrates one volume at a time, and
I/O to each volume pauses only while the script migrates it.

:::warning

Until you migrate them, the volumes that existed before the upgrade replicate over plain TCP. If your compliance
requirements call for encrypted replication traffic, plan the migration for the first maintenance window after the
upgrade.

:::

## Prerequisites

- A FIPS VM Launchpad appliance. Complete [Prepare Existing Volumes](#prepare-existing-volumes) while the appliance runs
  a version earlier than 4.10.27.

- `kubectl` access to the VM Launchpad cluster. From the cluster **Overview** tab, download the
  [Kubeconfig](../../../clusters/cluster-management/kubeconfig.md) file.

- [jq](https://jqlang.org/) and Bash installed on the machine where you run the commands.

- The `drbd-tls-migrate.sh` migration script.

  <!-- layout: GAP how readers obtain the drbd-tls-migrate.sh script (download location or support request) -->

- A maintenance window for [Migrate Existing Volumes](#migrate-existing-volumes). I/O to each volume pauses briefly
  while the script migrates it.

## Prepare Existing Volumes

Complete these steps shortly before you upgrade. They change the configuration of the existing volumes in LINSTOR, but
the volumes keep replicating over plain TCP as they do today. If you create VMs or volumes after you complete these
steps, repeat step 4 before you upgrade.

Do not set the cluster-wide `DrbdOptions/Net/tls` property to `no`. New volumes get TLS from the cluster-wide property.

Set the `KUBECONFIG` environment variable to point to the kubeconfig file of your VM Launchpad cluster. Run every
command on this page in the same terminal session, or set the variable again in a new one.

```shell
export KUBECONFIG=<path-to-kubeconfig>
```

Replace `<path-to-kubeconfig>` with the path to the kubeconfig file.

1. Confirm that every LINSTOR node is online.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor node list
   ```

   The `State` column shows `Online` for every node. If a node is not online, resolve the issue before you continue.

2. Save the current state of the LINSTOR resources to a file.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor resource list > resources-before.txt
   ```

3. Review the saved states.

   ```shell
   cat resources-before.txt
   ```

   The `State` column shows `UpToDate` for each resource that stores data. A resource that a node accesses over the
   network shows `Diskless`. If any resource shows another state, such as `Inconsistent` or `Outdated`, resolve the
   issue before you continue.

4. Set the `DrbdOptions/Net/tls` property to `no` on every resource definition.

   ```shell
   for RD in $(kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
     linstor --machine-readable resource-definition list | \
     jq --raw-output 'if (.[0] | type) == "array" then .[0] else . end | .[].name'); do
     echo "== $RD"
     kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
       linstor resource-definition set-property "$RD" DrbdOptions/Net/tls no
   done
   ```

   The output lists each resource definition, and the command reports success for each one.

5. Confirm that every resource definition carries the property.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
     linstor --machine-readable resource-definition list | \
     jq --raw-output 'if (.[0] | type) == "array" then .[0] else . end | .[] | "\(.name) \(.props["DrbdOptions/Net/tls"] // "unset")"'
   ```

   Each line ends with `no`. If a line ends with `unset`, repeat step 4.

6. Confirm that the volumes did not change.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor resource list
   ```

   Compare the `State` column with `resources-before.txt`. Each resource shows the same state as before. If a resource
   changed state, do not upgrade, and contact your Spectro Cloud support representative.

## Upgrade the Appliance

Upgrade the appliance to version 4.10.27 or later. Upload the content bundle of the new version, and redeploy the
cluster. Refer to [Upload the Content Bundle](../install.md#upload-content-bundle) and
[Update Local Cluster](../../../clusters/edge/local-ui/cluster-management/update-cluster.md).

After the upgrade, the existing volumes keep replicating over plain TCP, and new volumes use TLS.

## Migrate Existing Volumes

Before it changes any volume, the script confirms that every LINSTOR satellite is online, that the `ktls-utils`
container in each satellite pod is ready, that each node supports kernel TLS, and that each node runs DRBD 9.2.6 or
later. If a check fails, the script stops with an error that names the node.

By default, the script selects the resource definitions whose `DrbdOptions/Net/tls` property is `no`, and the resource
definitions whose property is `yes` but whose volume does not use TLS yet. It skips a volume whose connections are not
connected or whose replicas are not `UpToDate`, and it leaves that volume unchanged.

### Preview the Migration

1. Make the script executable.

   ```shell
   chmod +x drbd-tls-migrate.sh
   ```

2. Preview the migration. Without the `--apply` option, the script changes nothing.

   ```shell
   ./drbd-tls-migrate.sh
   ```

   For each volume that it selects, the output shows a `candidate:` line with the resource definition name, its current
   property value, and the nodes that hold the volume. A `dry run:` line follows with the steps that the script would
   run. If the output shows `no candidate resource definitions found`, no volume is left to migrate.

### Run the Migration

1. Migrate the volumes. The script asks you to confirm each volume before it migrates it.

   ```shell
   ./drbd-tls-migrate.sh --apply
   ```

   To migrate every selected volume without confirmation, add the `--yes` option. To migrate only some volumes, add the
   `--resources <resource-names>` option, and replace `<resource-names>` with a comma-separated list of resource
   definition names from the preview.

2. Review the output for each volume.

   - `done: <resource-name> tls=yes` means that the volume now uses TLS.

   - A `WARN: set-property returned non-zero` line is expected. The LINSTOR CLI can report an error when the property
     changes, because DRBD cannot apply TLS while the volume is connected. The script confirms that the property is set
     and continues.

   - `WARN: skip <resource-name>` means that the script left the volume unchanged, for example because a replica was not
     `UpToDate`. Resolve the issue, and then run the script again.

   - `WARN: aborting <resource-name>` or `did not settle` means that the migration of the volume did not finish. Do not
     migrate other volumes. Inspect the volume as described in [Validate](#validate), and contact your Spectro Cloud
     support representative.

   <!-- layout: GAP confirm the recovery path when the script reports aborting or did not settle -->

3. Check the exit status of the script.

   ```shell
   echo $?
   ```

   The script returns `0` when no volume failed to migrate. Skipped volumes do not change the exit status, so run the
   preview again to list the volumes that still use plain TCP.

## Validate

1. List the LINSTOR satellite pods. Each pod name includes the name of its node.

   ```shell
   kubectl get pods --namespace piraeus-system --selector app.kubernetes.io/component=linstor-satellite --output wide
   ```

2. Set a variable for the satellite pod of one of the nodes that hold a migrated volume.

   ```shell
   SATELLITE=<satellite-pod-name>
   ```

   Replace `<satellite-pod-name>` with the name of a satellite pod from step 1.

3. Check the connections of a migrated volume.

   ```shell
   kubectl exec --namespace piraeus-system $SATELLITE --container linstor-satellite -- \
     drbdsetup status --verbose <resource-name>
   ```

   Replace `<resource-name>` with the name of a migrated resource definition. Every connection shows `Connected` and
   `tls:yes`, and every `disk:` and `peer-disk:` value shows `UpToDate` or `Diskless`.

4. Check the kernel TLS counters on the node.

   ```shell
   kubectl exec --namespace piraeus-system $SATELLITE --container linstor-satellite -- cat /proc/net/tls_stat
   ```

   The `TlsTxSw` and `TlsRxSw` counters are greater than zero.

5. Check the TLS handshakes in the `ktls-utils` container logs.

   ```shell
   kubectl logs --namespace piraeus-system $SATELLITE --container ktls-utils | grep --ignore-case handshake
   ```

   The output includes successful handshakes with the other nodes that hold the volume.

6. Preview the migration again.

   ```shell
   ./drbd-tls-migrate.sh
   ```

   The output shows `no candidate resource definitions found`.

## Roll Back a Volume

To return a migrated volume to plain TCP, run the script with the `--rollback` option and the name of the resource
definition. The script sets the `DrbdOptions/Net/tls` property to `no` and runs the same sequence, so I/O to the volume
pauses briefly.

```shell
./drbd-tls-migrate.sh --apply --rollback --resources <resource-name> --yes
```

Replace `<resource-name>` with the name of the resource definition.

<!-- layout: GAP confirm when to roll back a volume -->

## Next Steps

- Learn how VM Launchpad provisions storage for VM disks. Refer to [Storage](./storage.md).

- If volumes fail to attach after an upgrade, refer to
  [Troubleshooting](../troubleshooting.md#scenario---drbd-volumes-fail-to-attach-after-an-upgrade-on-fips-appliances).
