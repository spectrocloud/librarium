---
sidebar_label: "Set the Default Model"
title: "Set the Default Model"
description:
  "Step-by-step guidance for platform administrators on how to set the default model on a PaletteAI Inference Launchpad
  appliance for the whole appliance, for a policy, or for one client."
hide_table_of_contents: false
sidebar_position: 2.15
tags: ["paletteai-inference-launchpad", "settings", "routing", "how-to"]
keywords:
  [
    "launchpad",
    "ai",
    "default model",
    "box default model",
    "model management",
    "automatic",
    "policy",
    "client",
    "settings",
  ]
---

Set the model that answers a request when routing does not choose a model for it. You can set it for the appliance, a
policy, or one client. For the order in which the appliance checks these levels, refer to
[The Box Default Model](../explanation/routing-behavior.md#the-box-default-model).

## Prerequisites

- A running PaletteAI Inference Launchpad appliance, with the console reachable.

- Console access as a person who holds the **Platform administrator** role.

- A model that runs on the appliance, or an external model while external inferencing is on. To deploy a model, refer to
  [Deploy a Model](./deploy-a-model.md).

- _(Client default only)_ A client that has **Override policy settings** turned on. The client's workspace must follow a
  policy other than the default policy. To create a client, refer to [Create a Client](./create-a-client.md).

## Set the System Default Model

1. From the left main menu, select **Settings**.

2. On the **Settings** menu, under **Model Management**, select **Default model**.

3. In the drop-down menu, select the model. To let the appliance choose, select **Automatic: the largest running local
   model**.

4. Select **Apply**. The console confirms the change with `The default model is applied.`

## Set a Policy's Default Model

1. In the workspace drop-down menu in the console header, select **All workspaces**.

2. From the left main menu, select **Access Management**, and then select the **Policies** tab.

3. Select **Create Policy** to start a new policy, or open the three-dot menu on a policy's row and select **Edit**. For
   a new policy, complete the **Overview**, **External access**, and **Cache sharing** steps.

4. On the **Model management** step of the wizard, or in the **Model management** section of the policy's page, select
   the model in the **Default model** drop-down menu. To use the system default, select **Automatic: the largest running
   local model**.

5. For a new policy, select **Next**, complete the **Routing** and **Quotas** steps, and then select **Create policy**.
   For an existing policy, select **Save changes**.

## Set a Client's Default Model

1. In the workspace drop-down menu in the console header, select the workspace that holds the client.

2. From the left main menu, select **Access Management**. The **Clients** list opens.

3. Select the client to open its detail panel, and then select the **Model management** tab.

4. In the **Default model** drop-down menu, select the model. To use the policy default, select **Automatic: the largest
   running local model**.

5. Select **Save**.

To set the default while you create a client, refer to [Create a Client](./create-a-client.md).

## Verify the System Default Model

1. At the top right of the console, select the heartbeat icon. Confirm that the console displays
   `Default model: <model>`, where `<model>` is the system default.

2. _(Local model only)_ From the left main menu, select **Cluster**, and then select the **Models** tab. Confirm that
   the **Default** badge is on the same model.

## Next Steps

- To route a client's model aliases to specific models, refer to
  [Manage a Client's Model Access](./manage-client-model-access.md#route-a-client-to-specific-models).

- To route requests by the category of the prompt, refer to
  [Configure Semantic Routing](./configure-semantic-routing.md).
