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

Palette does not provide dedicated fields for access entries. You configure them in one of the following places:

- The cluster's
  [Cluster API (CAPI) override](../../../architecture/override-capi-properties/override-capi-properties.md), for one
  cluster.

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
  `accessConfig` once the mode is `api_and_config_map` or `api`.

- If you changed the authentication mode of a cluster outside Palette, for example with the AWS CLI, set
  `accessConfig.authenticationMode` to the mode that the cluster already uses, or to `api`. Amazon EKS rejects a change
  back toward `config_map`, and the cluster displays an error.

- Amazon EKS creates a cluster admin access entry for the IAM principal of your Palette cloud account when it creates
  the cluster, or when you switch an existing cluster to `api_and_config_map` or `api`. Palette uses this entry to
  manage the cluster, so do not add the principal of your cloud account to your access entries. Do not set
  `accessConfig.bootstrapClusterCreatorAdminPermissions` to `false`, because Amazon EKS then does not create the entry,
  and Palette loses access to the cluster.

- Palette manages only the access entries that it creates. It never updates or deletes entries that Palette did not
  create, such as the cluster admin entry, the entries that Amazon EKS creates for managed node groups, or entries that
  you create with the AWS CLI. If you list one of these principals in your access entries, Palette only adds the access
  policies that the entry is missing.

- Adding, updating, or removing access entries and access policies does not repave the nodes of the cluster.

## Limitations

- You cannot move the authentication mode back toward `config_map`. Amazon EKS does not support the change, and Palette
  rejects it.

- Palette does not delete an access entry when you set `accessEntries` to an empty list or remove `accessEntries` from
  your configuration. To revoke the last access entry, use the AWS CLI. Refer to
  [Remove an Access Entry](#remove-an-access-entry).

- Changing the `type` of an access entry deletes the entry and creates it again, so the principal loses access to the
  cluster until Amazon EKS creates the new entry.

- Palette does not create access entries for self-managed nodes. In `api` mode, nodes whose IAM role is mapped only in
  `iamAuthenticatorConfig` cannot join the cluster.

  <!-- layout: GAP Confirm whether Karpenter nodes in api mode need their own ec2_linux access entry, or whether the entry that Amazon EKS creates for the managed node group role covers them, because both use the same node role. -->

- Configure access entries in the pack values or in the cluster override, but not in both. The override replaces the
  list from the pack values, and entries in the override can pick up fields from the pack entry in the same position.

<!-- layout: GAP Confirm whether access entries are supported on Palette VerteX and in AWS GovCloud. -->

<!-- layout: GAP Confirm what users must do when they rotate the credentials of the cloud account, because the new IAM principal has no access entry. -->

## Prerequisites

- An EKS cluster, or the prerequisites to deploy one. Refer to
  [Create and Manage AWS EKS Cluster](./eks.md#prerequisites).

- The IAM policy of your Palette cloud account must allow the access entry actions, `eks:UpdateClusterConfig`, and
  `eks:TagResource`. The
  [Controllers EKS Policy](./required-iam-policies/additional-iam-policies-specific-use-cases.md#controllers-eks-policy)
  and the [minimum EKS permissions policies](./required-iam-policies/minimum-permissions-policies.md) include these
  actions. If you add access entries of type `ec2_linux` or `ec2_windows`, the policy must also allow `iam:PassRole` on
  the IAM role of the nodes.

  <!-- layout: GAP The minimum EKS permissions policies must include the access entry actions and eks:UpdateClusterConfig before release. -->

- The Amazon Resource Name (ARN) of each IAM role or IAM user that needs access to the cluster.

- Before you change the authentication mode to `api`, an access entry for every principal that is mapped only in
  `iamAuthenticatorConfig`. Otherwise, those principals lose access to the cluster.

  <!-- layout: GAP Confirm the replacement for the iamAuthenticatorConfig.mapUsers entry that EKS Pod Identity cloud accounts need, for clusters in api mode. -->

- The [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) installed and configured
  with credentials for the AWS account that hosts the cluster, to validate the access entries. The credentials need the
  `eks:DescribeCluster`, `eks:ListAccessEntries`, and `eks:ListAssociatedAccessPolicies` permissions.

## Access Entry Configuration

Access entries use the `accessConfig` and `accessEntries` fields of the CAPI `AWSManagedControlPlane` resource. The
following example sets the authentication mode to `api_and_config_map` and creates two access entries. The first entry
grants an IAM role read-only access to every namespace whose name starts with `dev-`. The second entry grants an IAM
user cluster admin access.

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

Replace `<aws-account-id>` with the ID of the AWS account of the principal, `<role-name>` and `<user-name>` with the
names of the IAM role and IAM user, `<kubernetes-username>` with the Kubernetes username of the role, and
`<kubernetes-group>` with a Kubernetes group to add the role to.

The following table describes the fields.

| **Field**                                      | **Description**                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `accessConfig.authenticationMode`              | The authentication mode of the cluster: `api_and_config_map` or `api`. Omit `accessConfig` to keep the `config_map` mode.                                                                                                                                                                                                                                                    |
| `accessEntries[].principalARN`                 | The ARN of the IAM role or IAM user. Required. Each principal can have only one access entry.                                                                                                                                                                                                                                                                                |
| `accessEntries[].type`                         | The type of the access entry. Defaults to `standard`. Only `standard` entries can have Kubernetes groups and access policies. The other types, such as `ec2_linux` and `ec2_windows`, are for node IAM roles.                                                                                                                                                                |
| `accessEntries[].username`                     | The Kubernetes username of the principal. Optional. If you omit it, Amazon EKS generates a username.                                                                                                                                                                                                                                                                         |
| `accessEntries[].kubernetesGroups`             | The Kubernetes groups of the principal. Optional. Use groups to grant permissions with your own Kubernetes Roles and RoleBindings instead of access policies or together with them.                                                                                                                                                                                          |
| `accessEntries[].accessPolicies[].policyARN`   | The ARN of an access policy, such as `AmazonEKSClusterAdminPolicy`, `AmazonEKSAdminPolicy`, `AmazonEKSEditPolicy`, or `AmazonEKSViewPolicy`. Each entry can have up to 20 access policies, and each policy only once. Refer to [Review access policy permissions](https://docs.aws.amazon.com/eks/latest/userguide/access-policy-permissions.html) for the list of policies. |
| `accessEntries[].accessPolicies[].accessScope` | Required. Set `type` to `cluster` to apply the policy to the whole cluster, or to `namespace` and list the namespaces in `namespaces`. Namespace names can use wildcards, such as `dev-*`. Do not list namespaces for the `cluster` type.                                                                                                                                    |

Palette validates the configuration when you save it, and rejects it in the following cases:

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

   - To remove an access entry, delete its item from `accessEntries`. To remove the last access entry, refer to
     [Remove an Access Entry](#remove-an-access-entry).

   - To change the authentication mode, set `accessConfig.authenticationMode`. Before you set `api`, ensure that every
     principal in `iamAuthenticatorConfig` also has an access entry.

7. Select **Save changes**, and then select **Save Changes** in the **Cluster Configuration** drawer.

## Configure Access Entries in the Cluster Profile

Use the following steps to configure access entries in the Kubernetes (EKS) pack values, so that every cluster that uses
the cluster profile receives them.

<!-- prettier-ignore-start -->

For the other values of the pack, refer to <VersionedLink text="Kubernetes (EKS)" url="/integrations/packs/?pack=kubernetes-eks" />.

<!-- prettier-ignore-end -->

1. Log in to [Palette](https://console.spectrocloud.com/).

2. From the left main menu, select **Profiles**, and then select your AWS EKS cluster profile.

3. Select the **Kubernetes** layer of the cluster profile.

4. In the YAML editor, add `accessConfig` and `accessEntries` under `managedControlPlane`. The fields are the same as in
   the cluster override. Refer to [Access Entry Configuration](#access-entry-configuration).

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

## Remove an Access Entry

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

   The output lists the ARN of each principal that you configured, as well as the entries that Amazon EKS created, such
   as the entry for the IAM principal of your cloud account and the entries for managed node groups.

3. List the access policies of a principal, and verify that the policies and scopes match your configuration.

   ```shell
   aws eks list-associated-access-policies --cluster-name <eks-cluster-name> --principal-arn <principal-arn> --region <region>
   ```

   Replace `<principal-arn>` with the ARN of the IAM principal.

## Next Steps

To access the cluster with kubectl, refer to [Access EKS Cluster](./eks.md#access-eks-cluster). To grant permissions to
principals that have Kubernetes groups but no access policies, refer to
[Create Role Bindings](../../cluster-management/cluster-rbac.md#create-role-bindings). To learn more about the other
properties you can set in the cluster override, refer to
[AWS CAPI Override Reference](../../../architecture/override-capi-properties/aws-capi-override-reference.md).
