---
sidebar_label: "Detach a Cluster from a Cluster Template"
title: "Detach a Cluster from a Cluster Template"
description:
  "Learn how to detach a cluster from its cluster template, or cancel a pending attachment, without changing the running
  cluster."
hide_table_of_contents: false
sidebar_position: 17
tags: ["cluster templates"]
---

You can detach a cluster from its [cluster template](./cluster-templates.md) when you no longer want the template to
govern the cluster. The cluster keeps running with its current configuration, and Palette does not install, remove, or
restart anything on it.

If you attached a cluster to a template and the template has not yet applied its configuration to the cluster, you can
[cancel the attachment](#cancel-a-pending-attachment) instead.

## How Detaching Works

When you detach a cluster, Palette creates a new version of each cluster profile that the cluster uses, and then
switches the cluster to those versions. The new versions match the configuration that runs on the cluster. You enter one
version number, and Palette uses it for every new cluster profile version. Palette creates the new versions in the
cluster's project.

After you detach the cluster, the following changes apply.

- The cluster keeps its current variable values. Profile variables that have no value assigned stay empty.

- Palette cancels any upgrade that the template scheduled for the cluster. The template's
  [maintenance policy](./create-cluster-template-policies/maintenance-policy.md) no longer applies to the cluster.

- The cluster template, and the other clusters attached to it, do not change.

- Palette records the detach in the [audit logs](../audit-logs/audit-logs.md).

Detaching does not repave the cluster. If the request fails, Palette does not create any cluster profile versions, and
the cluster stays attached to the template.

When you attach a cluster to a template, the template applies its configuration at the next window of its maintenance
policy. Until then, the attachment is pending, and you cannot detach the cluster. Cancelling a pending attachment
returns the cluster to its state before the attachment and creates no cluster profile versions.

## Limitations

- You cannot detach a cluster or cancel its attachment while the cluster template applies changes to the cluster or to
  its other clusters. The menu option is unavailable, and its tooltip shows the reason.

## Prerequisites

- A Palette-provisioned cluster that is attached to a [cluster template](./cluster-templates.md).

- Your Palette account role must include the `cluster.update` permission. To detach a cluster, your role must also
  include the `clusterProfile.create` permission in the cluster's project. Refer to
  [Permissions](../user-management/palette-rbac/permissions.md) for more information about roles and permissions.

## Detach the Cluster

1. Log in to [Palette](https://console.spectrocloud.com).

2. From the left main menu, select **Clusters**, and then select the cluster you want to detach.

3. Select the **Profile** tab.

4. From the top right of the page, select **Settings** > **Detach from Template**.

5. In the **Enter new version name** field, enter the version that Palette assigns to each new cluster profile version,
   such as `1.0.1`. The version must use semantic versioning, and it must not already exist for any cluster profile that
   the cluster uses.

6. In the **Enter cluster name** field, enter the name of the cluster to confirm the detach.

7. Select **Detach**.

### Validate {#validate-detach-cluster}

1. Log in to [Palette](https://console.spectrocloud.com).

2. From the left main menu, select **Cluster Configurations**.

3. Select the **Templates** tab.

4. Locate the template that you detached the cluster from, and select the icon in the **In use clusters** column. The
   **Clusters attached to this template** dialog opens.

5. Confirm that your cluster is not listed.

6. From the left main menu, select **Clusters**, and then select the cluster you detached.

7. Select the **Profile** tab. Confirm that the cluster uses the cluster profile version you entered.

## Cancel a Pending Attachment

1. Log in to [Palette](https://console.spectrocloud.com).

2. From the left main menu, select **Clusters**, and then select the cluster whose attachment you want to cancel.

3. Select the **Profile** tab.

4. From the top right of the page, select **Settings** > **Cancel cluster attachment**.

   You can also select **Cancel attachment** in the banner on the cluster **Overview** tab. The banner shows when the
   next maintenance window starts.

5. In the confirmation dialog, select **Cancel attachment**.

### Validate {#validate-cancel-attachment}

1. Log in to [Palette](https://console.spectrocloud.com).

2. From the left main menu, select **Clusters**, and then select the cluster whose attachment you cancelled.

3. Select the **Overview** tab. Confirm that the banner about the next maintenance window no longer appears.

## Next Steps

- To attach the cluster to a different cluster template, refer to
  [Attach an Existing Cluster to a Cluster Template](./attach-cluster-to-template.md).

- To change the cluster's cluster profiles or variable values, refer to
  [Update a Cluster](../clusters/cluster-management/cluster-updates.md).
