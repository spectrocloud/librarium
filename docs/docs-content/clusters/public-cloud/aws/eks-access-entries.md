---
sidebar_label: "Configure EKS Access Entries"
title: "Grant Cluster Access with EKS Access Entries"
description:
  "Learn how to grant IAM principals access to an Amazon EKS cluster with EKS access entries instead of the aws-auth
  ConfigMap."
hide_table_of_contents: false
sidebar_position: 32
tags: ["public cloud", "aws", "eks", "iam"]
---

Amazon EKS access entries grant AWS Identity and Access Management (IAM) principals access to an EKS cluster through the
Amazon EKS API, instead of through the `aws-auth` ConfigMap that AWS has deprecated. You can configure access entries
when you create an EKS cluster or on an existing cluster, and grant each principal Kubernetes permissions with access
policies that AWS manages. Refer to
[Grant IAM users access to Kubernetes with EKS access entries](https://docs.aws.amazon.com/eks/latest/userguide/access-entries.html)
in the AWS documentation to learn how access entries work.

Palette does not provide dedicated UI fields for access entries. You configure them in one of the following places:

- The [Cluster API (CAPI) override](../../../architecture/override-capi-properties/override-capi-properties.md) of a
  cluster, for one cluster.

- The pack values of the Kubernetes layer in your cluster profile, for every cluster that uses the profile.

## How Access Entries Work

The authentication mode of an EKS cluster determines where Amazon EKS looks up the Kubernetes identity of an IAM
principal.

| **Authentication Mode** | **Description**                                                                                                                                                                                      |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `config_map`            | Amazon EKS uses only the `aws-auth` ConfigMap, which you configure with `iamAuthenticatorConfig` in the Kubernetes (EKS) pack. This is the default mode for clusters that do not set `accessConfig`. |
| `api_and_config_map`    | Amazon EKS uses access entries and the `aws-auth` ConfigMap. If a principal has an access entry and an `aws-auth` mapping, the access entry takes precedence.                                        |
| `api`                   | Amazon EKS uses only access entries and ignores the `aws-auth` ConfigMap. Mappings in `iamAuthenticatorConfig` no longer grant access, but Palette continues to write them to the ConfigMap.         |

Keep the following behaviors in mind when you configure access entries.

- The authentication mode can only move toward `api`. You can change `config_map` to `api_and_config_map` or directly to
  `api`, and `api_and_config_map` to `api`. Palette rejects any change that moves the mode back, and you cannot remove
  `accessConfig` after the mode is `api_and_config_map` or `api`.

- If you changed the authentication mode of a cluster outside Palette, for example with the AWS CLI, set
  `accessConfig.authenticationMode` to the mode that the cluster already uses, or to `api`. Amazon EKS rejects a change
  back toward `config_map`, and the cluster displays an error.

- Amazon EKS creates a cluster admin access entry for the IAM principal of your AWS cloud account when it creates the
  cluster, or when you switch an existing cluster to `api_and_config_map` or `api`. Palette uses this entry to manage
  the cluster, so do not add the principal of your AWS cloud account to your access entries.

- Do not set `accessConfig.bootstrapClusterCreatorAdminPermissions` to `false`. If you do, Amazon EKS does not create
  the cluster admin access entry, and Palette loses access to the cluster.

- Palette manages only the access entries that it creates. It never deletes an entry that Palette did not create, such
  as the cluster admin entry, the entries that Amazon EKS creates for managed node groups, or entries that you create
  with the AWS CLI. If you list the principal of a managed node group or of an entry that you created with the AWS CLI,
  Palette adds only the access policies that the entry is missing.

- Adding, updating, or removing access entries and access policies does not repave the nodes of the cluster.

- Amazon EKS rejects access entries with a username or Kubernetes group name that starts with `system:`, `amazon:`,
  `aws:`, `eks:`, or `iam:`. To grant cluster admin access, create a `standard` access entry with no Kubernetes groups
  and the `AmazonEKSClusterAdminPolicy` access policy at cluster scope. Refer to
  [Migrating existing aws-auth ConfigMap entries to access entries](https://docs.aws.amazon.com/eks/latest/userguide/migrating-access-entries.html)
  in the AWS documentation.

## Limitations

- Palette does not delete an access entry when you set `accessEntries` to an empty list or remove `accessEntries` from
  your configuration. To revoke the last access entry, use the AWS CLI. Refer to
  [Remove the Last Access Entry](#remove-the-last-access-entry).

- Changing the `type` of an access entry deletes the entry and creates it again, so the principal loses access to the
  cluster until Amazon EKS creates the new entry.

- Palette does not create access entries for self-managed nodes. In `api` mode, nodes whose IAM role is mapped only in
  `iamAuthenticatorConfig` cannot join the cluster.

- In `api` mode, Karpenter nodes need an access entry for the IAM role that they assume. If they use the node role of
  the managed node pool, as in [Configure Karpenter for EKS Clusters](./configure-karpenter-eks-clusters.md), the access
  entry that Amazon EKS creates for that role covers them. If they use a dedicated IAM role, add an access entry of type
  `ec2_linux` for it.

- Configure access entries in the pack values or in the cluster override, but not in both. The override replaces the
  list from the pack values, and an entry in the override can inherit fields from the pack entry in the same position.
  This behavior is a defect and differs from the array replacement that the
  [override page](../../../architecture/override-capi-properties/override-capi-properties.md#array-replacement)
  describes. Check the username, Kubernetes groups, and access policies of each entry that you add to the override.

## Prerequisites

- An EKS cluster, or the prerequisites to deploy one. Refer to
  [Create and Manage AWS EKS Cluster](./eks.md#prerequisites).

- The IAM policy of your AWS cloud account must allow the access entry actions, `eks:UpdateClusterConfig`, and
  `eks:TagResource`. The
  [Controllers EKS Policy](./required-iam-policies/additional-iam-policies-specific-use-cases.md#controllers-eks-policy)
  and the [minimum EKS permissions policies](./required-iam-policies/minimum-permissions-policies.md) include these
  actions. If you add access entries of type `ec2_linux` or `ec2_windows`, the policy must also allow `iam:PassRole` on
  the IAM role of the nodes.

- The Amazon Resource Name (ARN) of each IAM role or IAM user that needs access to the cluster.

- If you plan to change the authentication mode to `api`, an access entry for every principal that is mapped only in
  `iamAuthenticatorConfig`. Create these entries before you change the mode, because the principals lose access to the
  cluster otherwise. If your cloud account uses EKS Pod Identity, this includes the IAM users in the
  `iamAuthenticatorConfig.mapUsers` entry. Add an access entry for each user with the `AmazonEKSClusterAdminPolicy`
  access policy. This grants cluster administrator access without a Kubernetes group mapping. The Palette management
  cluster keeps access through the access entry that Amazon EKS creates for the IAM principal of your cloud account.

- The [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) installed and configured
  with credentials for the AWS account that hosts the cluster, to validate the access entries and to remove the last
  access entry. The credentials need the `eks:DescribeCluster`, `eks:ListAccessEntries`,
  `eks:ListAssociatedAccessPolicies`, and `eks:DeleteAccessEntry` permissions.

## Access Entry Configuration

Access entries use the `accessConfig` and `accessEntries` fields of the CAPI `AWSManagedControlPlane` resource. The
following example sets the authentication mode to `api_and_config_map` and creates two access entries. The first entry
grants an IAM role read-only access to every namespace whose name starts with `dev-`. The second entry grants an IAM
user cluster admin access.

The example shows the fields only. Add them under `awsManagedControlPlane.spec` in the cluster override, or under
`managedControlPlane` in the pack values.

```yaml
accessConfig:
  authenticationMode: api_and_config_map
accessEntries:
  - principalARN: arn:aws:iam::<aws-account-id>:role/<role-name>
    type: standard
    username: <kubernetes-username>
    kubernetesGroups:
      - <kubernetes-group>
    accessPolicies:
      - policyARN: arn:aws:eks::aws:cluster-access-policy/AmazonEKSViewPolicy
        accessScope:
          type: namespace
          namespaces:
            - dev-*
  - principalARN: arn:aws:iam::<aws-account-id>:user/<user-name>
    accessPolicies:
      - policyARN: arn:aws:eks::aws:cluster-access-policy/AmazonEKSClusterAdminPolicy
        accessScope:
          type: cluster
```

Replace `<aws-account-id>` with the ID of the principal's AWS account, `<role-name>` and `<user-name>` with the names of
the IAM role and the IAM user, `<kubernetes-username>` with the Kubernetes username for the role, and
`<kubernetes-group>` with a Kubernetes group for the role.

The following table describes the fields.

| **Field**                                              | **Description**                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `accessConfig.authenticationMode`                      | The authentication mode of the cluster: `api_and_config_map` or `api`. Omit `accessConfig` to keep the `config_map` mode.                                                                                                                                                                                                                                                                |
| `accessConfig.bootstrapClusterCreatorAdminPermissions` | Whether Amazon EKS creates the cluster admin access entry for the IAM principal that creates the cluster. Applies only when Amazon EKS creates the cluster. Defaults to `true`. Do not set it to `false`, because Palette then loses access to the cluster.                                                                                                                              |
| `accessEntries[].principalARN`                         | The ARN of the IAM role or IAM user. Required. Each principal can have only one access entry.                                                                                                                                                                                                                                                                                            |
| `accessEntries[].type`                                 | The type of the access entry. Defaults to `standard`. Only `standard` entries can have Kubernetes groups and access policies. The other types, such as `ec2_linux` and `ec2_windows`, are for node IAM roles.                                                                                                                                                                            |
| `accessEntries[].username`                             | The Kubernetes username of the principal. Optional. If you omit it, Amazon EKS generates a username.                                                                                                                                                                                                                                                                                     |
| `accessEntries[].kubernetesGroups`                     | The Kubernetes groups of the principal. Optional. Use groups to grant permissions with your own Kubernetes Roles and RoleBindings instead of access policies or together with them.                                                                                                                                                                                                      |
| `accessEntries[].accessPolicies[].policyARN`           | The ARN of an access policy, such as `AmazonEKSClusterAdminPolicy`, `AmazonEKSAdminPolicy`, `AmazonEKSEditPolicy`, or `AmazonEKSViewPolicy`. Each entry can have up to 20 access policies, and you can add each policy only once. Refer to [Review access policy permissions](https://docs.aws.amazon.com/eks/latest/userguide/access-policy-permissions.html) for the list of policies. |
| `accessEntries[].accessPolicies[].accessScope`         | Required. Set `type` to `cluster` to apply the policy to the whole cluster, or to `namespace` and list the namespaces in `namespaces`. Namespace names can use wildcards, such as `dev-*`. Do not list namespaces for the `cluster` type.                                                                                                                                                |

When you configure access entries in the cluster override, Palette validates the configuration when you save it, and
rejects it in the following cases:

- The authentication mode is not `api_and_config_map` or `api`, and the configuration contains access entries.

- Two access entries have the same principal, or one access entry lists the same access policy twice.

- An access entry that is not of type `standard` has Kubernetes groups or access policies.

- An access entry has more than 20 access policies.

- An access policy has no scope `type`, a `namespace` scope without namespaces, or a `cluster` scope with namespaces.

- The authentication mode moves back toward `config_map`, or `accessConfig` is removed or set to `null` after the mode
  is `api_and_config_map` or `api`.

## Configure Access Entries for a New Cluster

Use the following steps to configure access entries in the cluster override when you deploy an EKS cluster.

1. Start the deployment of an EKS cluster. Refer to [Deploy an AWS EKS Cluster](./eks.md#deploy-an-aws-eks-cluster).

2. In the **Cluster Config** step, enable **Override Cluster API cluster configuration**, and then select **Update
   Cluster API cluster configuration**.

3. In the YAML editor, add your access configuration under `awsManagedControlPlane.spec`. Refer to
   [Access Entry Configuration](#access-entry-configuration) for the fields.

   ```yaml
   awsManagedControlPlane:
     spec:
       accessConfig:
         authenticationMode: api_and_config_map
       accessEntries:
         - principalARN: arn:aws:iam::<aws-account-id>:role/<role-name>
           accessPolicies:
             - policyARN: arn:aws:eks::aws:cluster-access-policy/AmazonEKSViewPolicy
               accessScope:
                 type: cluster
   ```

   Replace `<aws-account-id>` with the ID of the AWS account of the IAM role, and `<role-name>` with the name of the
   role.

4. Select **Save changes**.

5. Complete the remaining steps to deploy the cluster.

## Configure Access Entries for an Existing Cluster

Use the following steps to add, update, or remove access entries on a running EKS cluster, or to change its
authentication mode. Palette applies the change within a few minutes and does not repave the nodes.

1. Log in to [Palette](https://console.spectrocloud.com/).

2. From the left main menu, select **Clusters**, and then select your EKS cluster.

3. From the cluster details page, select **Settings** > **Cluster Settings**.

4. Select **Cluster Configuration**.

5. Enable **Override Cluster API cluster configuration** if it is not already enabled, and then select **Update Cluster
   API cluster configuration**.

6. In the YAML editor, add or update `accessConfig` and `accessEntries` under `awsManagedControlPlane.spec`. Refer to
   [Access Entry Configuration](#access-entry-configuration) for the fields.

   - To add an access entry, add an item to `accessEntries`.

   - To update the username, Kubernetes groups, or access policies of an access entry, edit its fields. Palette updates
     the entry in place.

   - To remove an access entry, delete its item from `accessEntries`. If the cluster uses the `api_and_config_map` mode
     and the principal is also mapped in `iamAuthenticatorConfig`, remove that mapping too, or the principal keeps
     access through the `aws-auth` ConfigMap. To remove the last access entry, refer to
     [Remove the Last Access Entry](#remove-the-last-access-entry).

   - To change the authentication mode, set `accessConfig.authenticationMode`. Before you set `api`, ensure that every
     principal in `iamAuthenticatorConfig` also has an access entry.

7. Select **Save changes** in the YAML editor drawer, and then select **Save Changes** in the **Cluster Configuration**
   drawer.

## Configure Access Entries in the Cluster Profile

Use the following steps to configure access entries in the Kubernetes (EKS) pack values, so that every cluster that uses
the cluster profile receives them.

1. Log in to [Palette](https://console.spectrocloud.com/).

2. From the left main menu, select **Profiles**, and then select your AWS EKS cluster profile.

3. Select the **Kubernetes** layer of the cluster profile.

4. In the YAML editor, add `accessConfig` and `accessEntries` under `managedControlPlane`. The field names are the same
   as in the cluster override, but you nest them under `managedControlPlane`. Refer to
   [Access Entry Configuration](#access-entry-configuration).

   ```yaml
   managedControlPlane:
     accessConfig:
       authenticationMode: api_and_config_map
     accessEntries:
       - principalARN: arn:aws:iam::<aws-account-id>:role/<role-name>
         kubernetesGroups:
           - <kubernetes-group>
         accessPolicies:
           - policyARN: arn:aws:eks::aws:cluster-access-policy/AmazonEKSViewPolicy
             accessScope:
               type: namespace
               namespaces:
                 - dev-*
   ```

   Replace `<aws-account-id>` with the ID of the AWS account of the IAM role, `<role-name>` with the name of the role,
   and `<kubernetes-group>` with a Kubernetes group to add the role to.

5. Select **Confirm Updates**, and then select **Save Changes** on the cluster profile page.

6. Apply the cluster profile update to your clusters. Refer to
   [Update a Cluster](../../cluster-management/cluster-updates.md#update-a-cluster) for guidance.

If the pack values are not valid, the cluster does not apply them and displays an event that describes the error.

<!-- prettier-ignore-start -->

For the other values of the pack, refer to <VersionedLink text="Kubernetes (EKS)" url="/integrations/packs/?pack=kubernetes-eks" />.

<!-- prettier-ignore-end -->

## Remove the Last Access Entry

When you delete an access entry from a list that still contains other access entries, Palette deletes the entry from
Amazon EKS. Palette does not delete the last access entry, because it ignores an empty list. Use the following steps to
revoke the last access entry with the AWS CLI.

1. Remove the access entry from the cluster override or the pack values, and wait for Palette to apply the change. If
   you do not remove it first, Palette creates the entry again.

2. Use the AWS CLI to delete the access entry.

   ```shell
   aws eks delete-access-entry --cluster-name <eks-cluster-name> --principal-arn <principal-arn> --region <region>
   ```

   Replace `<eks-cluster-name>` with the name of the cluster in the Amazon EKS console, `<principal-arn>` with the ARN
   of the IAM principal, and `<region>` with the AWS region of the cluster.

3. If the cluster uses the `api_and_config_map` mode and the principal is also mapped in `iamAuthenticatorConfig`,
   remove the mapping from the Kubernetes (EKS) pack values. Otherwise, the principal keeps access through the
   `aws-auth` ConfigMap.

## Validate

Use the following steps to confirm that Amazon EKS applied your access configuration.

1. Use the AWS CLI to check the authentication mode of the cluster.

   ```shell
   aws eks describe-cluster --name <eks-cluster-name> --region <region> --query "cluster.accessConfig.authenticationMode" --output text
   ```

   Replace `<eks-cluster-name>` with the name of the cluster in the Amazon EKS console and `<region>` with the AWS
   region of the cluster.

   The output shows the mode that you configured, in uppercase.

   ```shell hideClipboard title="Example Output"
   API_AND_CONFIG_MAP
   ```

2. List the access entries of the cluster.

   ```shell
   aws eks list-access-entries --cluster-name <eks-cluster-name> --region <region>
   ```

   Replace `<eks-cluster-name>` with the name of the cluster in the Amazon EKS console and `<region>` with the AWS
   region of the cluster.

   The output lists the ARN of each principal that you configured, as well as the entries that Amazon EKS created, such
   as the entry for the IAM principal of your cloud account and the entries for managed node groups.

3. List the access policies of a principal, and verify that the policies and scopes match your configuration.

   ```shell
   aws eks list-associated-access-policies --cluster-name <eks-cluster-name> --principal-arn <principal-arn> --region <region>
   ```

   Replace `<principal-arn>` with the ARN of the IAM principal.

## Next Steps

To access the cluster with `kubectl`, refer to [Access EKS Cluster](./eks.md#access-eks-cluster). To grant permissions
to principals that have Kubernetes groups but no access policies, refer to
[Create Role Bindings](../../cluster-management/cluster-rbac.md#create-role-bindings). To learn more about the other
properties you can set in the cluster override, refer to
[AWS CAPI Override Reference](../../../architecture/override-capi-properties/aws-capi-override-reference.md).
