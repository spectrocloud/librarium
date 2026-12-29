---
sidebar_label: "DRBD Upgrade Preparation"
title: "Prepare Existing DRBD Volumes for an Upgrade"
description:
  "Set existing Piraeus volumes to plain TCP before you upgrade a FIPS PaletteAI VM Launchpad appliance to version
  4.10.27 or later, so that they keep attaching after the upgrade turns on DRBD TLS."
icon: " "
hide_table_of_contents: false
sidebar_position: 25
tags: ["vmo", "vm launchpad", "infrastructure", "storage"]
---

Starting with version 4.10.27, FIPS PaletteAI VM Launchpad appliances encrypt the
[Distributed Replicated Block Device (DRBD)](https://linbit.com/drbd-user-guide/drbd-guide-9_0-en/) replication traffic
of their Piraeus volumes with TLS. Volumes that you create after the upgrade use TLS. The upgrade does not switch
existing volumes to TLS, and they can fail to attach after a node restarts. Use this page to set the existing volumes to
plain TCP before you upgrade a FIPS appliance from an earlier version.

Non-FIPS VM Launchpad appliances do not encrypt DRBD replication traffic, so this page does not apply to them.

## How the Upgrade Affects Existing Volumes

The upgrade turns on TLS for DRBD replication traffic. DRBD cannot switch a connected volume to TLS. When LINSTOR tries
to apply TLS to a volume that existed before the upgrade, it reports the `transport net_conf_change failed: -22` error.
The volume keeps replicating over plain TCP, so the upgrade appears to succeed. After a node restarts, the volume can
fail to attach on every node, and the VMs and pods that use it cannot start.

To prevent this, set the `DrbdOptions/Net/tls` property to `no` on each existing LINSTOR resource definition before you
upgrade. The property applies only to the volume of that resource definition, so the volumes that you create after the
upgrade still use TLS.

:::warning

The volumes that existed before the upgrade keep replicating over plain TCP after the upgrade, so their replication
traffic is not encrypted.

:::

## Prerequisites

- A FIPS VM Launchpad appliance that runs a version earlier than 4.10.27.

- `kubectl` access to the VM Launchpad cluster. From the cluster **Overview** tab, download the
  [Kubeconfig](../../../clusters/cluster-management/kubeconfig.md) file.

- [jq](https://jqlang.org/) and Bash installed on the machine where you run the commands.

## Prepare Existing Volumes

Complete these steps shortly before you upgrade. The steps set the `DrbdOptions/Net/tls` property to `no` on each
resource definition, and the existing volumes keep replicating over plain TCP as before. Do not set the cluster-wide
`DrbdOptions/Net/tls` property to `no`. If you create VMs or volumes after you complete these steps, repeat steps 9 - 11
before you upgrade.

Set the `KUBECONFIG` environment variable to point to the kubeconfig file of your VM Launchpad cluster. Run steps 1 - 11
in the same terminal session and from the same directory, because later steps reuse the `RD` variable and the
`resources-before.txt` file. If you open a new terminal session, for example to validate after the upgrade, set the
`KUBECONFIG` variable again.

```shell
export KUBECONFIG="<path-to-kubeconfig>"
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

4. List the resource definitions.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor resource-definition list
   ```

5. Set a variable for one of the resource definitions. You set the property on this resource definition first, to
   confirm that LINSTOR accepts it before you change the others.

   ```shell
   RD="<resource-definition-name>"
   ```

   Replace `<resource-definition-name>` with the name of a resource definition from step 4.

6. Set the `DrbdOptions/Net/tls` property to `no` on the resource definition.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
     linstor resource-definition set-property "$RD" DrbdOptions/Net/tls no
   ```

   The command reports success. If it reports an error, stop and contact your Spectro Cloud support representative.

7. Confirm that the resource definition carries the property.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
     linstor resource-definition list-properties "$RD"
   ```

   The output lists the `DrbdOptions/Net/tls` property with the value `no`.

8. Confirm that the volume of the resource definition did not change.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor resource list --resources "$RD"
   ```

   Compare the `State` column with `resources-before.txt`. Each resource shows the same state as before. If a resource
   changed state, stop and contact your Spectro Cloud support representative.

9. Set the `DrbdOptions/Net/tls` property to `no` on every resource definition.

   ```shell
   for NAME in $(kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
     linstor --machine-readable resource-definition list | \
     jq --raw-output 'if (.[0] | type) == "array" then .[0] else . end | .[].name'); do
     echo "== $NAME"
     kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
       linstor resource-definition set-property "$NAME" DrbdOptions/Net/tls no
   done
   ```

   The output lists each resource definition, and the command reports success for each one.

10. Confirm that every resource definition carries the property.

    ```shell
    kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
      linstor --machine-readable resource-definition list | \
      jq --raw-output 'if (.[0] | type) == "array" then .[0] else . end | .[] | "\(.name) \(.props["DrbdOptions/Net/tls"] // "unset")"'
    ```

    Each line ends with `no`. If a line ends with `unset`, repeat step 9.

11. Confirm that the volumes did not change.

    ```shell
    kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor resource list
    ```

    Compare the `State` column with `resources-before.txt`. Each resource shows the same state as before. If a resource
    changed state, do not upgrade, and contact your Spectro Cloud support representative.

## Upgrade the Appliance

Upgrade the appliance to version 4.10.27 or later. Upload the content bundle of the new version, and redeploy the
cluster. Refer to [Upload the Content Bundle](../install.md#upload-content-bundle) and
[Update Local Cluster](../../../clusters/edge/local-ui/cluster-management/update-cluster.md).

## Validate

1. Confirm that the resource definitions that existed before the upgrade still carry the property.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- \
     linstor --machine-readable resource-definition list | \
     jq --raw-output 'if (.[0] | type) == "array" then .[0] else . end | .[] | "\(.name) \(.props["DrbdOptions/Net/tls"] // "unset")"'
   ```

   The line of each resource definition that existed before the upgrade ends with `no`.

2. Confirm the states of the resources.

   ```shell
   kubectl --namespace piraeus-system exec deploy/linstor-controller -- linstor resource list
   ```

   The `State` column shows `UpToDate` for each resource that stores data and `Diskless` for each resource that a node
   accesses over the network.

## Next Steps

- Learn how VM Launchpad provisions storage for VM disks. Refer to [Storage](./storage.md).

- If volumes fail to attach after an upgrade, refer to
  [Troubleshooting](../troubleshooting.md#scenario---drbd-volumes-fail-to-attach-after-an-upgrade-on-fips-appliances).
