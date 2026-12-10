---
sidebar_label: "Cluster Deployment"
title: "Troubleshooting Steps for Errors During Cluster Deployment"
description: "Troubleshooting steps for errors during a cluster deployment."
icon: ""
hide_table_of_contents: false
sidebar_position: 10
tags: ["troubleshooting", "cluster-deployment"]
---

The following steps will help you troubleshoot errors in the event issues arise while deploying a cluster.

## Scenario - Parallel Worker Pool Updates Repave Only One Zone

<!-- Release day: replace 4.10.c with the Palette version in this scenario. -->

In Palette 4.3 and later, but earlier than 4.10.c, IaaS clusters that have **Update worker pools in parallel** turned on
do not fully apply a cluster profile change that modifies only pack values. Such changes include commands or files added
to the `kubeadmconfig` section of the OS or Kubernetes layer. This affects AWS, Azure, GCP, VMware vSphere, MAAS, Apache
CloudStack, and custom cloud clusters. Palette repaves the control plane nodes, but in each worker node pool that spans
more than one availability zone or placement, it repaves the worker nodes in only one zone. The worker nodes in the
other zones keep the previous configuration, the cluster status remains healthy, and the cluster events repeat the
following warning.

```text hideClipboard
Pack values change detected but not performing an upgrade as hubble hash is not updated
```

Kubernetes version and OS image upgrades are not affected. Clusters created from the Palette UI before Palette 4.10.44
have **Update worker pools in parallel** turned on by default, and the Palette UI does not show the option for existing
clusters.

Starting with Palette 4.10.c, Palette repaves the worker nodes in every zone. Workload clusters remain affected until
their Palette agent is upgraded. This includes clusters with
[paused agent upgrades](../clusters/cluster-management/platform-settings/pause-platform-upgrades.md).

### Debug Steps {#debug-steps-parallel-worker-pool-updates}

:::warning

Do not force a node rollout in the zones that Palette skipped, for example, by setting `rolloutAfter`. The replacement
nodes use the previous configuration.

:::

1. Contact Spectro Cloud support and ask them to switch the cluster to sequential worker node pool updates.

2. _(Optional)_ If you manage the cluster with Terraform, set `update_worker_pools_in_parallel = false` in your
   configuration. If your configuration still sets it to `true`, Palette rejects the next `terraform apply`. Terraform
   still saves the new pack values to its state, so your next `terraform plan` shows no changes. In that case, refresh
   the state or change the values again.

3. Apply the cluster profile change again.

4. After Palette finishes repaving the nodes,
   [connect to your cluster](../clusters/cluster-management/palette-webctl.md) via `kubectl` and list its nodes.

   ```bash
   kubectl get nodes
   ```

   ```text hideClipboard title="Example Output"
   NAME                                 STATUS   ROLES           AGE   VERSION
   my-cluster-cp-7h2kq                  Ready    control-plane   38m   v1.33.5
   my-cluster-worker-pool-6d8f9-4xkzp   Ready    <none>          21m   v1.33.5
   my-cluster-worker-pool-6d8f9-9tmwb   Ready    <none>          14m   v1.33.5
   ```

   Verify that the `AGE` column shows that every worker node, in every zone, joined the cluster after you applied the
   change.

## Scenario - AKS CSI Drivers Fail to Restart After Palette Upgrade

After Palette is upgraded to 4.10.44 or later, an AKS cluster deployed with a service principal cloud account shows an
`AKSCSIDriversOff` or `AKSCSIDriverRestartFailed` warning event. To view the events of a cluster, log in to Palette.
From the left main menu, select **Clusters**, select the cluster, and then select the **Events** tab.

Palette versions earlier than 4.10.44 created the `azure-cloud-provider` secret in the `kube-system` namespace of these
clusters. The AKS-managed Azure Files, Azure Disk, and Azure Blob CSI drivers read this secret when they start, so they
used the cloud account's service principal instead of the
[AKS control plane identity](https://learn.microsoft.com/en-us/azure/aks/managed-identity-overview#summary-of-managed-identities-used-by-aks).
After the upgrade, Palette removes the secret that it created and restarts the enabled CSI drivers so that they use the
AKS control plane identity. If a restart does not complete, Palette retries it and raises one of the following warning
events.

| **Event**                   | **Description**                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AKSCSIDriversOff`          | Palette turned the drivers off but could not turn them back on, for example, because another AKS operation was in progress. Palette keeps retrying every 5 minutes until the drivers are back on. Use steps 1 - 3 of the [debug steps](#debug-steps-csi-driver-restart) to check the cluster. If the drivers are still off more than 5 minutes after the provisioning state of the cluster returns to `Succeeded`, contact Spectro Cloud support. |
| `AKSCSIDriverRestartFailed` | Palette stopped retrying after five attempts. The drivers are on, but they still use the cloud account's service principal. To restart the drivers manually, use the [debug steps](#debug-steps-csi-driver-restart).                                                                                                                                                                                                                              |

### Debug Steps {#debug-steps-csi-driver-restart}

While a CSI driver is turned off, volumes that use it cannot be attached, detached, or mounted. Pods that start or move
during this time wait until the driver is back, and running pods keep their volumes.

1. Open a terminal session, log in to the Azure CLI with an account that can update the AKS cluster, select the
   subscription of the cluster, and set variables for the cluster.

   ```shell
   az login
   az account set --subscription "<subscription-id>"
   export RESOURCE_GROUP="<resource-group>"
   export CLUSTER_NAME="<cluster-name>"
   ```

   Replace `<subscription-id>` with the ID of the Azure subscription that contains the AKS cluster, `<resource-group>`
   with the resource group of the AKS cluster, and `<cluster-name>` with the name of the AKS cluster.

2. Check that the provisioning state of the cluster is `Succeeded`. If another operation is in progress, wait until it
   completes.

   ```shell
   az aks show --resource-group $RESOURCE_GROUP --name $CLUSTER_NAME --query provisioningState --output tsv
   ```

   ```text hideClipboard title="Example Output"
   Succeeded
   ```

3. Check which CSI drivers are enabled on the cluster. A driver is enabled when its value is `true`. AKS enables the
   Azure Files and Azure Disk CSI drivers by default, but not the Azure Blob CSI driver.

   ```shell
   az aks show --resource-group $RESOURCE_GROUP --name $CLUSTER_NAME --output json \
     --query "storageProfile.{azureBlob: blobCsiDriver.enabled, azureDisk: diskCsiDriver.enabled, azureFiles: fileCsiDriver.enabled}"
   ```

   ```json hideClipboard title="Example Output"
   {
     "azureBlob": null,
     "azureDisk": true,
     "azureFiles": true
   }
   ```

4. If the Azure Files CSI driver is enabled, turn it off and back on. Each command returns when the update completes.

   ```shell
   az aks update --resource-group $RESOURCE_GROUP --name $CLUSTER_NAME --disable-file-driver --yes
   az aks update --resource-group $RESOURCE_GROUP --name $CLUSTER_NAME --enable-file-driver
   ```

5. If the Azure Disk CSI driver is enabled, turn it off and back on.

   ```shell
   az aks update --resource-group $RESOURCE_GROUP --name $CLUSTER_NAME --disable-disk-driver --yes
   az aks update --resource-group $RESOURCE_GROUP --name $CLUSTER_NAME --enable-disk-driver
   ```

6. If the Azure Blob CSI driver is enabled, turn it off and back on.

   ```shell
   az aks update --resource-group $RESOURCE_GROUP --name $CLUSTER_NAME --disable-blob-driver --yes
   az aks update --resource-group $RESOURCE_GROUP --name $CLUSTER_NAME --enable-blob-driver
   ```

After the drivers restart, they use the AKS control plane identity, and persistent volume claims stuck in `Pending` bind
automatically.

## Scenario - Cluster RBAC and Workspace Namespaces Deleted and Recreated Empty

If the Palette management plane briefly loses access to its database, the Palette agent on a workload cluster can delete
the namespaces that Palette created through
[cluster Role-Based Access Control (RBAC) settings](../clusters/cluster-management/namespace-management.md) or a
[workspace](../workspace/workspace.md). After the management plane regains access to its database, the agent recreates
the namespaces empty on its next reconciliation, which runs every 2 minutes. The deletion removes all resources in the
namespaces, including workloads, Helm releases, ConfigMaps, and Secrets. Recreating the namespaces does not restore
them. The agent does not delete namespaces that existed on the cluster before you added them in Palette.

The management plane can lose access to its database during Palette upgrades or whenever the MongoDB replica set loses
its primary, even briefly. On self-hosted Palette and Palette VerteX, for example, a MongoDB crash, a failover, or
overlapping node maintenance can cause this.

Starting with Palette agent version 4.10.19, the agent does not delete these namespaces when the management plane loses
access to its database. Workload clusters remain affected until their Palette agent is upgraded. This includes clusters
with [paused agent upgrades](../clusters/cluster-management/platform-settings/pause-platform-upgrades.md).

To prevent the deletion until the Palette agent is upgraded, remove the label that marks each namespace as created by
Palette. The Palette agent does not delete a namespace without this label and does not add the label back. As a result,
removing the namespace from the cluster RBAC or workspace settings no longer deletes it from the cluster. If you no
longer need one of these namespaces, delete it with `kubectl delete namespace <namespace-name>`, replacing
`<namespace-name>` with the name of the namespace.

### Debug Steps {#debug-steps-rbac-workspace-namespaces}

1. Open a terminal session and set the `KUBECONFIG` environment variable to the
   [kubeconfig](../clusters/cluster-management/kubeconfig.md) file of the workload cluster.

   ```shell
   export KUBECONFIG=<path-to-kubeconfig>
   ```

   Replace `<path-to-kubeconfig>` with the path to the kubeconfig file of the workload cluster.

2. List the namespaces that Palette created through cluster RBAC settings, and record the namespace names so that you
   can delete the namespaces yourself when you no longer need them.

   ```shell
   kubectl get namespaces --selector spectrocloud.com/clusterRbac=true
   ```

   ```text hideClipboard title="Example Output"
   NAME          STATUS   AGE
   team-a-dev    Active   41d
   team-a-prod   Active   41d
   ```

3. List the namespaces that Palette created through workspaces, and record the namespace names.

   ```shell
   kubectl get namespaces --selector spectrocloud.com/workspace=true
   ```

4. Remove the cluster RBAC label from every namespace that step 2 returned.

   ```shell
   kubectl label namespaces --selector spectrocloud.com/clusterRbac=true spectrocloud.com/clusterRbac-
   ```

   ```text hideClipboard title="Example Output"
   namespace/team-a-dev unlabeled
   namespace/team-a-prod unlabeled
   ```

5. Remove the workspace label from every namespace that step 3 returned.

   ```shell
   kubectl label namespaces --selector spectrocloud.com/workspace=true spectrocloud.com/workspace-
   ```

6. Repeat steps 2 and 3 to confirm that no namespaces carry either label. Both commands return `No resources found`.

7. Repeat steps 1 - 6 on each workload cluster.

### Restore the Labels After the Agent Upgrade

After the Palette agent on a workload cluster is upgraded to version 4.10.19 or later, you can restore the labels that
you removed. With the labels restored, removing a namespace from the cluster RBAC or workspace settings deletes it from
the cluster again.

:::danger

Restore a label only on namespaces that are still listed in the cluster RBAC or workspace settings. If you restore the
label on a namespace that you removed from these settings, the Palette agent deletes the namespace and all its resources
on its next reconciliation.

:::

1. Log in to [Palette](https://console.spectrocloud.com/).

2. From the left main menu, select **Clusters**, and then select the workload cluster.

3. On the **Overview** tab, check that the **Agent version** field shows version 4.10.19 or later. If it shows an
   earlier version, do not restore the labels on this cluster.

4. On the **Workloads** > **Namespaces** tab, select **Manage Namespaces**, and then record the namespaces listed on the
   **Namespaces** tab in the **Settings** pane.

5. _(Clusters in a workspace only)_ From the left main menu, select **Workspaces**, and then select the workspace that
   contains the cluster. Select **Settings** > **Namespaces**, and then record the namespaces listed in the pane.

6. Open a terminal session and set the `KUBECONFIG` environment variable to the kubeconfig file of the workload cluster.

   ```shell
   export KUBECONFIG=<path-to-kubeconfig>
   ```

   Replace `<path-to-kubeconfig>` with the path to the kubeconfig file of the workload cluster.

7. Add the cluster RBAC label back to each namespace that you recorded both in step 2 of the
   [debug steps](#debug-steps-rbac-workspace-namespaces) and in step 4.

   ```shell
   kubectl label namespaces <namespace-names> spectrocloud.com/clusterRbac=true
   ```

   Replace `<namespace-names>` with the names of the namespaces, separated by spaces.

   ```text hideClipboard title="Example Output"
   namespace/team-a-dev labeled
   namespace/team-a-prod labeled
   ```

8. _(Clusters in a workspace only)_ Add the workspace label back to each namespace that you recorded both in step 3 of
   the debug steps and in step 5.

   ```shell
   kubectl label namespaces <namespace-names> spectrocloud.com/workspace=true
   ```

   Replace `<namespace-names>` with the names of the namespaces, separated by spaces.

9. Repeat steps 2 and 3 of the debug steps to confirm that the namespaces carry their labels again.

10. Repeat steps 2 - 9 on each workload cluster.

## Scenario - GCP IaaS Control Plane Repaved Repeatedly

[GCP IaaS clusters](../clusters/public-cloud/gcp/create-gcp-iaas-cluster.md) deployed with Palette versions earlier than
4.9.38 can take much longer to provision than expected because the control plane node is repaved repeatedly. The health
check on the API server load balancer does not mark the control plane node as healthy before `kubeadm init` times out,
so the node never registers with the cluster and is replaced. Palette 4.9.38 and later configure the health check to
mark the control plane node as healthy sooner.

Use the following steps to lower the health check thresholds on an affected cluster.

### Debug Steps

1. Open a terminal session and ensure you have the [Google Cloud CLI](https://cloud.google.com/sdk/docs/install)
   installed and authenticated with access to the GCP project that hosts the cluster.

2. Update the health check of the cluster's API server load balancer to use a lower healthy threshold and check
   interval.

   ```shell
   gcloud compute health-checks update https <cluster-name>-apiserver \
     --global \
     --project=<project-id> \
     --healthy-threshold=2 \
     --check-interval=5
   ```

   Replace `<cluster-name>` with the name of your cluster and `<project-id>` with the ID of the GCP project that hosts
   the cluster.

3. Wait for the next control plane repave. With the lower thresholds, the new control plane node completes
   `kubeadm init` and the cluster finishes provisioning.

## Scenario - Insufficient Resources for `palette-controller-manager` and `cluster-management-agent` Pods

Palette deploys system components such as `palette-controller-manager` and `cluster-management-agent` to each workload
cluster. These components have default resource limits that are sufficient for most workloads. However, clusters with a
large number of nodes, packs, or workloads can cause these components to exceed their limits, resulting in `OOMKilled`
errors and `CrashLoopBackOff` states.

Beginning with Palette version 4.8.x, you can add the `palette-agent-config` manifest pack as an add-on layer to adjust
resource requirements for these system components. When this pack is included in a cluster profile, Palette installs it
before all other packs, ensuring that the updated resource configuration is in place before resource-intensive workloads
begin.

### Debug Steps

1.  Log in to [Palette](https://console.spectrocloud.com).

2.  From the left main menu, select **Profiles**.

3.  Select an existing **Full** or **Add-on** cluster profile, or create a new one. If creating a new, standalone
    profile for resource requirements, select the **Add-on** type.

4.  Select **Add Manifest** to add a new manifest layer.

5.  In the **Layer name** field, enter `palette-agent-config`.

    :::warning

    The manifest layer must be named `palette-agent-config` verbatim; otherwise, Palette does not assign the layer
    special install priority.

    :::

6.  Select **New manifest**. Assign an applicable name to the manifest and select the blue check mark. An empty editor
    displays on the right side of the screen.

7.  Paste the following YAML into the editor. The snippet displays the default resource requirements for the
    `cluster-management-agent` pod and the `manager` container in the `palette-controller-manager` pod. Adjust the
    resource `requests` and `limits` according to your cluster requirements.

    :::tip

    The `palette-controller-manager` pod also contains `atop-manager` and `kube-rbac-proxy` containers. To configure
    resource requirements for these containers, add the appropriate `atop-manager` or `kube-rbac-proxy` entry to the
    `containers` map using the same format as `manager`.

    :::

    ```yaml {9-10,16-17}
    apiVersion: v1
    kind: ConfigMap
    metadata:
      name: palette-agent-config
      namespace: "cluster-{{ .spectro.system.cluster.uid }}"
    data:
      resource.cluster-management-agent: |
        {
          "requests": { "cpu": "0.1", "memory": "100Mi" },        
          "limits": { "cpu": "500m", "memory": "512Mi" }
        }
      resource.palette-controller-manager: |
        {
          "containers": {
            "manager": {
              "requests": { "cpu": "100m", "memory": "100Mi" },
              "limits": { "cpu": "3", "memory": "1000Mi" }
            }
          }
        }
    ```

8.  Select **Confirm & Create** to save the manifest.

9.  Select **Save Changes** to create or update the cluster profile.

10. Use the cluster profile to deploy a new cluster or
    [update an existing cluster](../clusters/cluster-management/cluster-updates.md).

    When Palette deploys a new cluster, it installs the `palette-agent-config` manifest pack first before downloading
    and installing other packs. If you need to update the requests and limits on an existing cluster, change the
    appropriate resource values in the cluster profile, and update your cluster. If Palette detects updated resource
    requirements, it deletes the existing `cluster-management-agent` and `palette-controller-manager` pods and deploys
    new pods with the updated values.

11. To verify your cluster is using the latest resources requirements,
    [connect to your cluster using the kubectl CLI](../clusters/cluster-management/palette-webctl.md), and issue the
    following command. Replace `<cluster-namespace>` with the namespace of your cluster.

        ```shell
        kubectl describe deployment cluster-management-agent palette-controller-manager \
          --namespace <cluster-namespace> | grep --after-context 3 "Limits\|Requests"
        ```

        The output displays the updated resource requirements for the `cluster-management-agent` pod and the `manager` and `atop-manager` containers, which are part of the `palette-controller-manager` pod. By default, the `kube-rbac-proxy` container does not define resource requests or limits and therefore does not appear in the output.

        ```shell title="Example output" hideClipboard
            Limits:
              cpu:                11
              ephemeral-storage:  512Mi
              memory:             1111Mi
            Requests:
              cpu:                1
              ephemeral-storage:  64Mi
              memory:             111Mi
        --
            Limits:
              cpu:                44
              ephemeral-storage:  5Gi
              memory:             4444Mi
            Requests:
              cpu:                1
              ephemeral-storage:  256Mi
              memory:             444Mi
        --
            Limits:
              cpu:                3
              ephemeral-storage:  5Gi
              memory:             1000Mi
            Requests:
              cpu:                100m
              ephemeral-storage:  256Mi
              memory:             100Mi
        ```

## Scenario - EKS Worker Nodes Configured with Autoscaler Fail to Upgrade

<!-- prettier-ignore-start -->
[EKS clusters](../clusters/public-cloud/aws/eks.md) deployed with the <VersionedLink text="AWS Cluster Autoscaler" url="/integrations/packs/?pack=aws-cluster-autoscaler" /> pack fail to upgrade the Kubernetes version of their worker node groups or `MachinePools`.
<!-- prettier-ignore-end -->

Use the following steps to manually trigger the upgrade.

### Debug Steps

1. Open a terminal session and ensure you have the `kubectl` CLI installed. If you do not have the CLI installed, you
   can download it from the [Kubernetes](https://kubernetes.io/docs/tasks/tools/install-kubectl/) website.

2. Set up your terminal session to use the kubeconfig file for your EKS cluster. You can find the kubeconfig for your
   cluster in the Palette UI by visiting the cluster's details page. Check out the
   [Access Cluster with CLI](../clusters/cluster-management/palette-webctl.md#access-cluster-with-cli) guide for
   guidance on how to set up your terminal session to use the kubeconfig file.

3. Confirm that the control plane has been upgraded. Wait for the upgrade to complete before proceeding to the next
   steps.

   ```shell
   kubectl version --short
   ```

   ```shell title="Example output"
   Server Version: v1.34.2
   ```

4. Export the Kubernetes version to an environment variable.

   ```shell
   K8S_VERSION="v1.34.2"
   ```

5. Execute the following command to trigger a rolling worker repave.

   ```shell
   kubectl get machinepools --all-namespaces --no-headers \
   | awk '{print $1, $2}' \
   | while read ns name; do
    echo "Patching $ns/$name to $K8S_VERSION"
    kubectl patch machinepool "$name" --namespace "$ns" --type merge \
      --patch "{\"spec\":{\"template\":{\"spec\":{\"version\":\"$K8S_VERSION\"}}}}"
   done
   ```

6. Verify that all worker nodes have been upgraded to the same Kubernetes version as the control plane.

   ```shell
   kubectl get nodes --output wide
   ```

   ```shell title="Example output"
    NAME        STATUS   ROLES           AGE  VERSION   INTERNAL-IP   OS-IMAGE        KERNEL   RUNTIME
    node-1      Ready    <none>          1d   v1.34.2   10.0.1.10     Ubuntu 24.04    6.14     containerd
    node-2      Ready    <none>          1d   v1.34.2   10.0.1.11     Ubuntu 24.04    6.14     containerd
   ```

## Scenario - Unable to Upgrade EKS Worker Nodes from AL2 to AL2023

AWS does not provide a direct upgrade path from Amazon Linux 2 (AL2) to Amazon Linux 2023 (AL2023) for EKS worker nodes.
This is due to significant changes between AL2 and AL2023, including differences in worker node initialization and
bootstrapping prior to joining an EKS cluster. Refer to the
[AWS documentation](https://docs.aws.amazon.com/eks/latest/userguide/al2023.html) for more details.

In addition, Kubernetes upgrades to v1.33 and later are not supported on EKS clusters with AL2 worker nodes. If you want
to upgrade your cluster to v1.33 or later, you must first migrate your workloads to AL2023 worker nodes.

You can use the following debug steps for existing clusters that were deployed using AL2 worker nodes and need to be
upgraded to AL2023 worker nodes.

:::info

AL2 AMIs are disabled in Palette. If AL2 is needed, consider using custom AMIs. Ensure you have accounted for this
change in any of your automation, such as Terraform, API, etc.

:::

### Debug Steps

1. Check the
   [Compatibility Requirements](https://docs.aws.amazon.com/eks/latest/userguide/al2023.html#al2023-compatibility-requirements)
   for AL2023 to ensure your applications run correctly on AL2023.

   If your applications are not ready to run on AL2023, continue with the following steps but use a custom AL2 AMI
   instead of AL2023.

2. Log in to [Palette](https://console.spectrocloud.com/).

3. Ensure you are in the correct project scope.

4. From the left main menu, click **Profiles** and select the profile used to deploy your EKS cluster.

5. [Create a new version of the cluster profile](../profiles/cluster-profiles/modify-cluster-profiles/version-cluster-profile.md).

6. Select the **Kubernetes** layer of your cluster profile.

7. On the **Edit Pack** page, select **Values** under **Pack Details**.

8. Add your IRSA roles to the `managedControlPlane.irsaRoles` and `managedMachinePool.roleAdditionalPolicies` sections
   if they are not already configured.

   ```yaml hideClipboard title="Example configuration"
   managedControlPlane:
     ...
     irsaRoles:
       - name: "{{.spectro.system.cluster.name}}-irsa-cni"
         policies:
           - arn:aws:iam::aws:policy/AmazonEKS_CNI_Policy
         serviceAccount:
           name: aws-node
           namespace: kube-system
       - name: "{{.spectro.system.cluster.name}}-irsa-csi" # optional, defaults to audience sts.amazonaws.com
         policies:
           - arn:aws:iam::aws:policy/service-role/AmazonEBSCSIDriverPolicy
   ...
   managedMachinePool:
     ...
     roleAdditionalPolicies:
       - "arn:aws:iam::aws:policy/service-role/AmazonEBSCSIDriverPolicy"
   ```

   Refer to the
   [Scenario - PV/PVC Stuck in Pending Status for EKS Cluster Using AL2023 AMI](#scenario---pvpvc-stuck-in-pending-status-for-eks-cluster-using-al2023-ami)
   section for further information on why it is necessary to configure IRSA roles for AL2023.

9. Click **Confirm Updates** after editing.

10. Select the **Storage** layer of your cluster profile.

11. On the **Edit Pack** page, select **Values** under **Pack Details**.

12. Use the YAML editor to add an IAM role ARN annotation to the AWS EBS CSI Driver so that the IRSA role is correctly
    referenced. Replace `<aws-account-id>` with your AWS account ID.

    ```yaml hideClipboard title="Example configuration" {12}
    charts:
    ...
    aws-ebs-csi-driver:
    ...
      controller:
        ...
        serviceAccount:
          # A service account will be created for you if set to true. Set to false if you want to use your own.
          create: true
          name: ebs-csi-controller-sa
          annotations: {
            "eks.amazonaws.com/role-arn":"arn:aws:iam::<aws-account-id>:role/{{.spectro.system.cluster.name}}-irsa-csi"
          }
          ## Enable if EKS IAM for SA is used
          # eks.amazonaws.com/role-arn: arn:<partition>:iam::<account>:role/ebs-csi-role
          automountServiceAccountToken: true
    ```

13. Click **Confirm Updates** after editing.

14. Click **Save Changes** on the cluster profile page.

15. From the left main menu, click **Clusters** and select your EKS cluster.

16. Select the **Profile** tab.

17. Click the version drop-down for **INFRASTRUCTURE LAYERS** and select the new version of the cluster profile that you
    created with these changes.

18. Click **Review & Save**. In the pop-up window, click **Review changes in Editor**.

19. Review your changes and click **Apply Changes** when ready.

20. Select the **Nodes** tab.

21. Click **New Node Pool**.

22. Fill out the input fields in the **Add node pool** page as per your requirements.

    Ensure that you select an **Amazon Linux 2023** AMI type, or, if you are using a custom AL2 AMI, select **Custom
    AMI** and provide the AMI ID.

23. Click **Confirm** to create the new node pool.

24. Wait for the new nodes to be **Healthy** (green tick) in the **Health** column and show a **Status** of **Running**.

25. Repeat steps 20-24 to create additional AL2023 node pools as needed. Ensure that the total number of nodes in the
    AL2023 node pools meets your requirements to replace the AL2 node pools.

26. On the **Nodes** tab, click the **Edit** option for your existing AL2 node pool.

27. Click the **Add New Taint** option and add a
    [taint](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/) to the AL2 node pool. Use the
    `NoExecute` effect to evict workloads from the AL2 nodes.

    Example:

    - **Key** = `migrate-to-al2023`
    - **Value** = `true`
    - **Effect** = `NoExecute`

28. Click **Confirm** to update the AL2 node pool.

29. Wait for the workloads to be evicted from the AL2 nodes and rescheduled on the AL2023 nodes.

    You can check for running pods on the AL2 nodes by issuing the following command. Replace `<al2-node-identifier>`
    with part of the name of one of your AL2 nodes.

    ```bash title="Example command"
    kubectl get pods --all-namespaces --output wide --field-selector spec.nodeName=<al2-node-identifier>
    ```

    The AL2 nodes will display only system pods, such as `aws-node`, `ebs-csi-controller`, `ebs-csi-node`, `kube-proxy`,
    and potentially `palette-webhook`.

    ```shell hideClipboard title="Example output from AL2 node"
    NAMESPACE        NAME                                  READY   STATUS    RESTARTS   AGE   IP             NODE                           NOMINATED NODE   READINESS GATES
    kube-system      aws-node-rvkbv                        2/2     Running   0          29m   10.0.206.110   ip-10-11-12-13.ec2.internal    <none>           <none>
    kube-system      ebs-csi-controller-6f6f7d776b-q7hlj   5/5     Running   0          58m   10.0.196.103   ip-10-11-12-13.ec2.internal    <none>           <none>
    kube-system      ebs-csi-node-tbm7t                    3/3     Running   0          29m   10.0.215.130   ip-10-11-12-13.ec2.internal    <none>           <none>
    kube-system      kube-proxy-xqm5w                      1/1     Running   0          29m   10.0.206.110   ip-10-11-12-13.ec2.internal    <none>           <none>
    palette-system   palette-webhook-86c7b5f99d-tdcf7      1/1     Running   0          29m   10.0.205.155   ip-10-11-12-13.ec2.internal    <none>           <none>
    ```

    You can compare this output with the output from the same command issued for one of your AL2023 nodes to confirm
    that the workloads have been successfully migrated.

    ```shell hideClipboard title="Example output from AL2023 node"
    NAMESPACE                          NAME                                                             READY   STATUS    RESTARTS   AGE     IP             NODE                           NOMINATED NODE   READINESS GATES
    capi-webhook-system                capa-controller-manager-59c947b948-lwwrv                         1/1     Running   0          8m22s   10.0.201.130   ip-20-21-22-23.ec2.internal   <none>           <none>
    capi-webhook-system                capi-controller-manager-5455d67696-pv69l                         1/1     Running   0          8m21s   10.0.215.178   ip-20-21-22-23.ec2.internal   <none>           <none>
    capi-webhook-system                capi-kubeadm-control-plane-controller-manager-67b7d996cd-96lqp   1/1     Running   0          8m21s   10.0.252.246   ip-20-21-22-23.ec2.internal   <none>           <none>
    cert-manager                       cert-manager-webhook-6b5c469577-wwsqb                            1/1     Running   0          8m22s   10.0.234.189   ip-20-21-22-23.ec2.internal   <none>           <none>
    cluster-68ee17be1ccd1304cf843c0f   cluster-management-agent-645f84964f-sw9n4                        1/1     Running   0          8m21s   10.0.212.43    ip-20-21-22-23.ec2.internal   <none>           <none>
    cluster-68ee17be1ccd1304cf843c0f   metrics-server-56594bcd99-mkjlp                                  1/1     Running   0          8m17s   10.0.209.82    ip-20-21-22-23.ec2.internal   <none>           <none>
    cluster-68ee17be1ccd1304cf843c0f   palette-controller-manager-68c698776c-xjnn4                      3/3     Running   0          8m22s   10.0.204.59    ip-20-21-22-23.ec2.internal   <none>           <none>
    kube-system                        aws-node-77hv6                                                   2/2     Running   0          43m     10.0.200.120   ip-20-21-22-23.ec2.internal   <none>           <none>
    kube-system                        coredns-6b9575c64c-trp5v                                         1/1     Running   0          8m22s   10.0.204.97    ip-20-21-22-23.ec2.internal   <none>           <none>
    kube-system                        ebs-csi-controller-6f6f7d776b-q7hlj                              5/5     Running   0          42m     10.0.196.103   ip-20-21-22-23.ec2.internal   <none>           <none>
    kube-system                        ebs-csi-node-mjth6                                               3/3     Running   0          42m     10.0.216.41    ip-20-21-22-23.ec2.internal   <none>           <none>
    kube-system                        kube-proxy-544fg                                                 1/1     Running   0          40m     10.0.200.120   ip-20-21-22-23.ec2.internal   <none>           <none>
    palette-system                     palette-webhook-86c7b5f99d-f8n5v                                 1/1     Running   0          40m     10.0.206.77    ip-20-21-22-23.ec2.internal   <none>           <none>
    ```

30. Once all workloads have been successfully migrated to the AL2023 nodes, you can
    [delete](../clusters/cluster-management/node-pool.md#delete-a-node-pool) the AL2 node pools.

## Scenario - IRSA Role Reconcile Warning

After editing `irsaRoles` in an EKS cluster profile, the cluster's **Events Tab** shows a warning event and Palette does
not modify the IAM role.

Palette runs a compatibility check before adopting an IAM role that already exists in AWS. If the role's policies or
trust policy do not match what the cluster profile defines, or the role is already managed by another cluster, Palette
leaves the role untouched and emits one of the following events.

| Event                                 | Cause                                                                                                          |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `Warning IRSARoleOutOfBandPolicies`   | The role has managed or inline policies attached that are not listed in the profile's `policies`.              |
| `Warning IRSARoleTrustPolicyMismatch` | The role's trust policy targets a different service account or OIDC provider than the profile.                 |
| `Warning IRSARoleForeignOwner`        | A role with the same name is already managed by a different cluster.                                           |
| `Warning IRSARoleUntaggedSkipped`     | Cluster deletion or an `irsaRoles` removal reached a role that Palette does not manage. No action is required. |

### Debug Steps

1. Log in to [Palette](https://console.spectrocloud.com/) and open the cluster's **Events Tab** to identify which event
   was emitted and against which role.

2. Resolve the mismatch in one of the following ways.

   - Edit `irsaRoles` in the cluster profile so that it matches the current state of the role in AWS. For example, add
     the missing policy ARN or correct the `serviceAccount` name.
   - Edit the role in AWS so that it matches the cluster profile. For example, detach the extra managed policy, delete
     the inline policy, or correct the trust policy.

   If the event is `IRSARoleForeignOwner`, investigate the name collision with the cluster that owns the role. The
   conflicting role must be renamed or removed before Palette can manage a role of the same name on this cluster.

3. Wait for the next reconcile. Palette re-runs the compatibility check and adopts the role if it now matches. Confirm
   by returning to the **Events Tab** and looking for a `Normal IRSARoleAdopted` event.

## Scenario - PV/PVC Stuck in Pending Status for EKS Cluster Using AL2023 AMI

After deploying an Amazon EKS cluster using an
[Amazon Linux 2023 (AL2023) Amazon Machine Image (AMI)](../clusters/public-cloud/aws/eks.md#cloud-configuration-settings),
PersistentVolumes (PVs) or PersistentVolumeClaims (PVCs) are stuck in a pending status.

```shell title="Example"
NAMESPACE   NAME                                 STATUS    VOLUME   CAPACITY   ACCESS MODES   STORAGECLASS            VOLUMEATTRIBUTESCLASS   AGE   VOLUMEMODE
wordpress   data-wordpress-wordpress-mariadb-0   Pending                                      spectro-storage-class   <unset>                 16m   Filesystem
wordpress   wordpress-wordpress                  Pending                                      spectro-storage-class   <unset>                 16m   Filesystem
```

This issue can arise when an add-on pack or Helm chart that requires a PV or PVC is deployed to an existing cluster or
while creating a new cluster.

The PV or PVC provisioning fails because IAM Roles for Service Accounts (IRSA) have not been configured for the AWS CSI
packs such as Amazon EBS CSI, Amazon EFS CSI, and Amazon Cloud Native. It is also required if using the AWS Application
Load Balancer.

For instances launched on AL2023,
[IMDSv2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-transition-to-version-2.html) is enforced
by default, and IRSA is the recommended approach for providing IAM permissions to
[Amazon EBS CSI](https://docs.aws.amazon.com/eks/latest/userguide/ebs-csi.html) and
[Amazon EFS CSI](https://docs.aws.amazon.com/eks/latest/userguide/efs-csi.html).

### Debug Steps

1. Log in to [Palette](https://console.spectrocloud.com/).

2. Ensure you are in the correct project scope.

3. From the left main menu, navigate to the **Profiles** page. Find and click on your cluster profile.

4. [Create a new version of the cluster profile](../profiles/cluster-profiles/modify-cluster-profiles/version-cluster-profile.md).

5. Select the **Kubernetes** layer of your cluster profile.

6. Use the YAML editor to configure IRSA roles for the `managedControlPlane` and `managedMachinePool` resources.

   <Tabs groupId="aws-csi">

   <TabItem value="AWS EBS CSI" label="AWS EBS CSI">

   ```yaml hideClipboard title="Example configuration"
   managedControlPlane:
   ---
   irsaRoles:
     - name: "{{.spectro.system.cluster.name}}-irsa-cni"
       policies:
         - arn:aws:iam::aws:policy/AmazonEKS_CNI_Policy
       serviceAccount:
         name: aws-node
         namespace: kube-system
     - name: "{{.spectro.system.cluster.name}}-irsa-csi"
       policies:
         - arn:aws:iam::aws:policy/service-role/AmazonEBSCSIDriverPolicy
   ---
   managedMachinePool:
     roleAdditionalPolicies:
       - "arn:aws:iam::aws:policy/service-role/AmazonEBSCSIDriverPolicy"
   ```

   </TabItem>

   <TabItem value="AWS EFS CSI" label="AWS EFS CSI">

   ```yaml hideClipboard title="Example configuration"
   managedControlPlane:
   ---
   irsaRoles:
     - name: "{{.spectro.system.cluster.name}}-irsa-cni"
       policies:
         - arn:aws:iam::aws:policy/AmazonEKS_CNI_Policy
       serviceAccount:
         name: aws-node
         namespace: kube-system
     - name: "{{.spectro.system.cluster.name}}-irsa-csi"
       policies:
         - arn:aws:iam::aws:policy/service-role/AmazonEFSCSIDriverPolicy
   ---
   managedMachinePool:
     roleAdditionalPolicies:
       - "arn:aws:iam::aws:policy/service-role/AmazonEFSCSIDriverPolicy"
   ```

   </TabItem>

   </Tabs>

7. Click **Confirm Updates** after editing.

8. Select the **Storage** layer of your cluster profile.

9. Use the YAML editor to add an IAM role ARN annotation to the AWS CSI Driver so that the IRSA role is correctly
   referenced. Replace `<aws-account-id>` with your AWS account ID.

   <Tabs groupId="aws-csi">

   <TabItem value="AWS EBS CSI" label="AWS EBS CSI">

   ```yaml hideClipboard title="Example configuration" {12}
   charts:
   ...
     aws-ebs-csi-driver:
     ...
       controller:
       ...
         serviceAccount:
           # A service account will be created for you if set to true. Set to false if you want to use your own.
           create: true
           name: ebs-csi-controller-sa
           annotations: {
             "eks.amazonaws.com/role-arn":"arn:aws:iam::<aws-account-id>:role/{{.spectro.system.cluster.name}}-irsa-csi"
           }
           ## Enable if EKS IAM for SA is used
           # eks.amazonaws.com/role-arn: arn:<partition>:iam::<account>:role/ebs-csi-role
           automountServiceAccountToken: true
   ```

   </TabItem>

   <TabItem value="AWS EFS CSI" label="AWS EFS CSI">

   ```yaml hideClipboard title="Example configuration" {12}
   charts:
   ...
     aws-efs-csi-driver:
     ...
       controller:
       ...
         serviceAccount:
           # A service account will be created for you if set to true. Set to false if you want to use your own.
           create: true
           name: efs-csi-controller-sa
           annotations: {
             "eks.amazonaws.com/role-arn":"arn:aws:iam::<aws-account-id>:role/{{.spectro.system.cluster.name}}-irsa-csi"
           }
           ## Enable if EKS IAM for SA is used
           #  eks.amazonaws.com/role-arn: arn:aws:iam::111122223333:role/efs-csi-role
   ```

   </TabItem>

   </Tabs>

10. Update the custom labels for the AWS CSI Driver to retrigger the deployment.

    <Tabs groupId="aws-csi">

    <TabItem value="AWS EBS CSI" label="AWS EBS CSI">

    ```yaml hideClipboard title="Example"
    charts:
    ...
      aws-ebs-csi-driver:
      ...
        customLabels: {
          restart: "true"
        }
    ```

    </TabItem>

    <TabItem value="AWS EFS CSI" label="AWS EFS CSI">

    ```yaml hideClipboard title="Example"
    charts:
    ...
      aws-efs-csi-driver:
      ...
        controller:
          podLabels: {
            restart: "true"
          }
        ...
        node:
          podLabels: {
            restart: "true"
          }
    ```

    </TabItem>

    </Tabs>

11. Click **Confirm Updates** after editing.

12. Click **Save Changes** on the cluster profile page.

13. Update your cluster to use the new cluster profile version that you created with these changes. Refer to
    [Update a Cluster](../clusters/cluster-management/cluster-updates.md#enablement) for guidance.

14. Wait for the nodes to be repaved and the AWS CSI Driver to be redeployed.

15. Check that the PV or PVC status is `Bound` by issuing one of the following `kubectl` commands.

    ```shell title="Example command for PVs"
    kubectl get pv --output wide
    ```

    ```shell title="Example output for PVs"
    NAME               CAPACITY   ACCESS MODES   RECLAIM POLICY   STATUS   CLAIM                                         STORAGECLASS            VOLUMEATTRIBUTESCLASS   AGE   VOLUMEMODE
    pv-xyz...          10Gi       RWO            Delete           Bound    wordpress/data-wordpress-wordpress-mariadb-0  spectro-storage-class   <unset>                 16m   Filesystem
    pv-abc...          8Gi        RWO            Delete           Bound    wordpress/wordpress-wordpress                 spectro-storage-class   <unset>                 16m   Filesystem
    ```

    ```shell title="Example command for PVCs"
    kubectl get pvc --all-namespaces --output wide
    ```

    ```shell title="Example output for PVCs"
    NAMESPACE   NAME                                 STATUS    VOLUME      CAPACITY   ACCESS MODES   STORAGECLASS            VOLUMEATTRIBUTESCLASS   AGE   VOLUMEMODE
    wordpress   data-wordpress-wordpress-mariadb-0   Bound     pvc-xyz...  10Gi       RWO            spectro-storage-class   <unset>                 16m   Filesystem
    wordpress   wordpress-wordpress                  Bound     pvc-abc...  8Gi        RWO            spectro-storage-class   <unset>                 16m   Filesystem
    ```

## Scenario - Instances Continuously Delete Every 30 Minutes

An instance is launched and terminated every 30 minutes prior to completion of its deployment, and the **Events Tab**
lists errors with the following message:

```hideClipboard bash
Failed to update kubeadmControlPlane Connection timeout connecting to Kubernetes Endpoint
```

This behavior can occur when Kubernetes services for the launched instance fail to start properly. Common reasons for
why a service may fail are:

- The specified image could not be pulled from the image repository.
- The cloud init process failed.

### Debug Steps

1. Initiate an SSH session with the Kubernetes instance using the SSH key provided during provisioning, and log in as
   user `spectro`. If you are initiating an SSH session into an installer instance, log in as user `ubuntu`.

   ```shell
   ssh --identity_file <_pathToYourSSHkey_> spectro@X.X.X.X
   ```

2. Elevate the user access.

   ```shell
   sudo -i
   ```

3. Verify the Kubelet service is operational.

   ```shell
   systemctl status kubelet.service
   ```

4. If the Kubelet service does not work as expected, do the following. If the service operates correctly, you can skip
   this step.

   1. Navigate to the **/var/log/** folder.

      ```shell
      cd /var/log/
      ```

   2. Scan the **cloud-init-output** file for any errors. Take note of any errors and address them.

      ```shell
      cat cloud-init-output.log
      ```

5. If the kubelet service works as expected, do the following.

   - Export the kubeconfig file.

     ```shell
     export KUBECONFIG=/etc/kubernetes/admin.conf
     ```

   - Connect with the cluster's Kubernetes API.

     ```shell
     kubectl get pods --all-namespaces
     ```

   - When the connection is established, verify the pods are in a _Running_ state. Take note of any pods that are not in
     _Running_ state.

     ```shell
     kubectl get pods -o wide
     ```

   - If all the pods are operating correctly, verify their connection with the Palette API.

     - For clusters using Gateway, verify the connection between the Installer and Gateway instance:

       ```shell
       curl -k https://<KUBE_API_SERVER_IP>:6443
       ```

     - For Public Clouds that do not use Gateway, verify the connection between the public Internet and the Kubernetes
       endpoint:

       ```shell
       curl -k https://<KUBE_API_SERVER_IP>:6443
       ```

       :::info

       You can obtain the URL for the Kubernetes API using this command: `kubectl cluster-info`.

       :::

6. Check `stdout` for errors. You can also open a support ticket. Visit our
   [support page](http://support.spectrocloud.io/).

## Scenario - Deployment Violates Pod Security

Cluster deployment fails with the following message.

```
Error creating: pods <name of pod> is forbidden: violates PodSecurity "baseline:v<k8s version>": non-default capabilities …
```

This can happen when the cluster profile uses Kubernetes 1.25 or later and also includes packs that create pods that
require elevated privileges.

### Debug Steps

To address this issue, you can change the Pod Security Standards of the namespace where the pod is being created.

1. Log in to [Palette](https://console.spectrocloud.com).

2. Navigate to the left **Main Menu** and click on **Profiles**.

3. Select the profile you are using to deploy the cluster. Palette displays the profile stack and details.
4. Click on the pack layer in the profile stack that contains the pack configuration.

5. In the pack's YAML file, add a subfield in the `pack` section called `namespaceLabels` if it does not already exist.

6. In the `namespaceLabels` section, add a line with the name of your namespace as the key and add
   `pod-security.kubernetes.io/enforce=privileged,pod-security.kubernetes.io/enforce-version=v<k8s_version>` as its
   value. Replace `<k8s_version>` with the version of Kubernetes on your cluster and only include the major and minor
   version following the lowercase letter `v`. For example, `v1.25` and `v1.28`.
7. If a key matching your namespace already exists, add the labels to the value corresponding to that key.

:::warning

We recommend only applying the labels to namespaces where pods fail to be created. If your pack creates multiple
namespaces, and you are unsure which ones contain pods that need the elevated privileges, you can access the cluster
with the kubectl CLI and use the `kubectl get pods` command. This command lists pods and their namespaces so you can
identify the pods that are failing at creation.

For guidance in using the CLI, review
[Access Cluster with CLI](../clusters/cluster-management/palette-webctl.md#access-cluster-with-cli). To learn more about
kubectl pod commands, refer to the
[Kubernetes](https://kubernetes.io/docs/reference/generated/kubectl/kubectl-commands#get) documentation.

:::

### Examples

The following example shows a pack that creates a namespace called `"monitoring"`. In this example, the `monitoring`
namespace does not have any pre-existing labels. You need to add the `namespaceLabels` line as well as the corresponding
key-value pair under it to apply the labels to the `monitoring` namespace.

```yaml
pack:
  namespace: "monitoring"

  namespaceLabels:
    "monitoring": "pod-security.kubernetes.io/enforce=privileged,pod-security.kubernetes.io/enforce-version=v1.28"
```

This second example is similar to the first one. However, in this example, the `monitoring` key already exists under
`namespaceLabels`, with its original value being `"org=spectro,team=dev"`. Therefore, you add the labels to the existing
value:

```yaml
pack:
  namespace: "monitoring"

  namespaceLabels:
    "monitoring": "org=spectro,team=dev,pod-security.kubernetes.io/enforce=privileged,pod-security.kubernetes.io/enforce-version=v1.28"
```

## Scenario - Nutanix CAPI Deployment Updates

In the event that the internal Nutanix cluster Cluster API (CAPI) configurations are updated, there is a possibility
that the cluster's Kubernetes deployments may encounter issues, resulting in an unhealthy cluster. This can occur when
the CAPI changes may be incompatible with the newer version of Palette. The following steps will help you troubleshoot
and resolve this issue.

### Debug Steps

1. Open a terminal session and ensure you have the `kubectl` CLI installed. If you do not have the CLI installed, you
   can download it from the [Kubernetes](https://kubernetes.io/docs/tasks/tools/install-kubectl/) website.

2. Set up your terminal session to use the kubeconfig file for your Nutanix cluster. You can find the kubeconfig for
   your cluster in the Palette UI by visiting the Nutanix cluster's details page. Check out the
   [Access Cluster with CLI](../clusters/cluster-management/palette-webctl.md#access-cluster-with-cli) guide for
   guidance on how to set up your terminal session to use the kubeconfig file.

3. To restore the cluster to a healthy state, you need to delete the following deployments so that Palette can re-create
   them with the updated machine template. Issue the following commands to delete the following three deployments.

   ```shell
    kubectl delete deployment capi-controller-manager --namespace capi-system
   ```

   ```shell
    kubectl delete deployment capi-kubeadm-bootstrap-controller-manager --namespace capi-kubeadm-bootstrap-system
   ```

   ```shell
    kubectl delete deployment capi-kubeadm-control-plane-controller-manager --namespace capi-kubeadm-control-plane-system
   ```

4. Palette will automatically re-create the deleted deployments with the updated machine template. You can monitor the
   progress of the re-creation by checking the status of the deployments using the following command.

   ```shell
   kubectl get deployments --all-namespaces
   ```
