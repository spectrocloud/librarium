---
sidebar_label: "Set the Reasoning Level"
title: "Set the Reasoning Level"
description:
  "Step-by-step guidance for platform and workspace administrators on how to set the reasoning depth of a model for a
  policy or a client on a PaletteAI Inference Launchpad appliance."
hide_table_of_contents: false
sidebar_position: 2.4
tags: ["paletteai-inference-launchpad", "routing", "tier-map", "thinking", "how-to"]
keywords:
  [
    "launchpad",
    "ai",
    "thinking",
    "reasoning",
    "reasoning level",
    "tier map",
    "semantic routing",
    "mid-task model switching",
    "routing",
  ]
---

Set the reasoning level, the depth at which a model reasons, for a policy or for one client. For how the depth trades
speed and cost against thoroughness, refer to [Reasoning Depth](../explanation/thinking-directive.md). For each depth,
refer to [Reasoning Depths](../reference/thinking-modes.md).

## Prerequisites

- A running PaletteAI Inference Launchpad appliance, with the console reachable.

- _(Policy steps only)_ Console access as a person who holds the **Platform administrator** role.

- _(Client steps only)_ Console access as a person who holds the **Platform administrator** role, or the **Workspace
  administrator** role in the client's workspace.

- A served model that offers reasoning. To deploy a model, refer to [Deploy a Model](./deploy-a-model.md).

- _(Mid-Task Model Switching steps only)_ Mid-Task Model Switching turned on. To turn it on, refer to
  [Turn Mid-Task Model Switching On or Off](./set-up-mid-task-model-switching.md#turn-mid-task-model-switching-on-or-off).

- _(Client steps only)_ A client that has **Override policy settings** turned on. To create a client, refer to
  [Create a Client](./create-a-client.md).

## Set the Reasoning Level for a Policy

1. In the workspace drop-down menu in the console header, select **All workspaces**.

2. From the left main menu, select **Access Management**, and then select the **Policies** tab.

3. Open the three-dot menu on a policy's row and select **Edit**.

4. In the **Routing** section of the policy's page, find the **Tier map**. Choose the **Model** for an alias, and then
   select one of the depths that the model shows in the **Thinking** column. If you select **effort**, also select a
   level.

5. _(Semantic routing only)_ In **Semantic routing**, choose the **Model** for a category rule, and then select one of
   the depths that the model shows in the **Thinking** column. If you select **effort**, also select a level.

   - To show the **Semantic routing** rules, set the **Model** of at least one alias to **Use Semantic Router rules**.

   - To clear a warning in the **Thinking** column after you change the rule's **Model**, select a different level.

6. _(Mid-Task Model Switching only)_ In **Mid-Task Model Switching**, choose the **Efficient model** and the **Capable
   model**. In the **Thinking** column of each model, select its depth. If you select **effort**, also select a level.

   - To show **Mid-Task Model Switching**, set the **Model** of at least one alias to **Use Mid-Task Model Switching for
     routing**.

7. Select **Save changes**.

## Set the Reasoning Level for a Client

1. In the workspace drop-down menu in the console header, select the client's workspace.

2. From the left main menu, select **Access Management**. The **Clients** list opens.

3. Select the client to open its detail panel, and then select the **Routing** tab.

4. In the **Tier map**, choose the **Model** for an alias, and then select one of the depths that the model shows in the
   **Thinking** column. If you select **effort**, also select a level.

   - To show the **Semantic routing** rules, set the **Model** of at least one alias to **Use Semantic Router rules**.

5. _(Mid-Task Model Switching only)_ On the **Mid-Task Model Switching** card, choose the **Efficient model** and the
   **Capable model**. In the **Thinking** column of each model, select its depth. If you select **effort**, also select
   a level.

   - To show the **Mid-Task Model Switching** card, set the **Model** of at least one alias to **Use Mid-Task Model
     Switching for routing**.

6. On the **Tier map**, select **Save**, and then select **Save** in the **Save alias routing** dialog.

   - To make **Save** available, map every alias in the **Tier map** to a model.

7. _(Semantic routing only)_ On the **Semantic routing** card, choose the **Model** for a category rule, and then select
   one of the depths that the model shows in the **Thinking** column. If you select **effort**, also select a level.

   - To clear a warning in the **Thinking** column after you change the rule's **Model**, select a different level.

8. _(Semantic routing only)_ On the **Semantic routing** card, select **Save**, and then select **Save** in the **Save
   semantic routing** dialog.

## Validate

1. Open the policy or the client again, as described in
   [Set the Reasoning Level for a Policy](#set-the-reasoning-level-for-a-policy) or
   [Set the Reasoning Level for a Client](#set-the-reasoning-level-for-a-client).

2. Confirm that the **Thinking** column of each row you changed shows the depth that you selected, with no warning. If
   you selected **effort**, also confirm the level.

## Next Steps

- To route requests by the category of the prompt, refer to
  [Configure Semantic Routing](./configure-semantic-routing.md).

- To move the hard turns of a coding assistant's task to a stronger model, refer to
  [Set Up Mid-Task Model Switching](./set-up-mid-task-model-switching.md).
