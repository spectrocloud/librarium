---
sidebar_label: "Create a Client"
title: "Create a Client"
description:
  "Step-by-step guidance for platform administrators on how to create a client on a PaletteAI Inference Launchpad
  appliance by stepping through the Add client wizard and issuing the client's first API token."
hide_table_of_contents: false
sidebar_position: 3
tags: ["paletteai-inference-launchpad", "clients", "how-to"]
keywords: ["launchpad", "ai", "clients", "add client", "api token", "lpai"]
---

This guide explains how a platform administrator creates a client on a PaletteAI Inference Launchpad appliance. A client
is a named team, business unit, or workload, represented by one or more API tokens. To understand what a client is and
how clients, API tokens, and quotas relate, refer to [Clients and Quotas](../explanation/clients-and-quotas.md).

To generate an API token by itself, without stepping through the full client setup, refer to
[Generate an API Token](./generate-an-api-token.md).

## Prerequisites

- A running PaletteAI Inference Launchpad appliance, with the console reachable.
- Console access with permission to manage clients. Managing clients can require operator access.
- A workspace to hold the client. To give a team its own workspace, refer to
  [Create a Workspace](./create-a-workspace.md).

## Create a Client

Create a client through the **Add client** wizard. The wizard names the client and optionally issues its first API
token. With **Override policy settings** on, it also sets the client's external access, quotas, default model, and
routing.

1. In the workspace drop-down menu in the console header, select the workspace that holds the client.

2. From the left main menu, select **Access Management**. The **Clients** list opens.

3. Select **Add client**. The **Add client** wizard opens on the **Overview** step.

4. On the **Overview** step, enter a **Client name**. To give the client its own external access, quotas, default model,
   and routing settings instead of its policy's, turn on **Override policy settings**. Then select **Next**.

5. _(Optional)_ On the **API keys** step, select **Add API Token**. In the **Add API token** dialog, optionally enter a
   **Label**, choose an **Expires** date up to 366 days ahead, and then select **Add Token**.

6. _(Override policy settings only)_ Select **Next**. On the **External access** step, turn on **Enable external
   inferencing**, and add each external inference endpoint the client can reach. Then select **Next**. For the endpoint
   table and the **Key** field, refer to
   [Manage a Client's Model Access](./manage-client-model-access.md#allow-a-client-to-reach-external-models).

7. _(Optional, override policy settings only)_ On the **Quotas** step, select **Add Limit**. Set **Model** to **Local**
   or to an external endpoint, and then choose a **Dimension**, a **Window**, and a **Limit**. For an external endpoint,
   add every limit the client needs, including a **Cost** limit, and set **On exceed** to **Serve locally** or **Refuse
   the request**. For the dimensions and windows, refer to [Set and Manage Client Quotas](./manage-client-quotas.md).
   For the order in which budgets apply, refer to
   [Quota Precedence](../explanation/clients-and-quotas.md#quota-precedence).

8. _(Override policy settings only)_ Select **Next**. On the **Model management** step, select the model in the
   **Default model** drop-down menu. To use the policy default, select **Automatic: the largest running local model**.
   If the workspace follows the default policy, the drop-down menu is locked. Then select **Next**. For details, refer
   to [Set the Default Model](./set-the-default-model.md).

9. _(Optional, override policy settings only)_ On the **Routing** step, leave the **Tier map** unchanged to keep the
   routing that the client inherits, or edit the **Tier map** to route the client's model aliases to specific models.
   For details, refer to
   [Manage a Client's Model Access](./manage-client-model-access.md#route-a-client-to-specific-models).

10. Select **Create**.

11. _(If you added a token)_ When the console reveals the token, select **Copy**. The token begins with `lpai_`. To read
    the connection steps for a coding assistant without leaving the dialog, select **Connect Agent**.

:::warning

The console shows the token only once and stores only a hash of it. Copy it now. If you lose it, revoke the token and
create a new one.

:::

A client can hold more than one API token. To add another token to a client later, refer to
[Generate an API Token](./generate-an-api-token.md).

## Verify the Client

Confirm that the appliance registered the client and its API token.

1. In the console header, confirm that the workspace drop-down menu shows the workspace that holds the client, and then
   from the left main menu, select **Access Management**.

2. On the **Clients** list, confirm that the new client appears under the name you gave it.

3. Select the client to open its detail panel, and then select the **API tokens** section.

4. _(If you added a token)_ Confirm that the token appears with a state of **active**.

The client is ready to use once its token is active. To confirm the token works from end to end, connect a coding
assistant to the appliance with it, as described in [Use Claude Code](./use-claude-code.md).

## Next Steps

After you create a client, configure how much it can consume and which models it can reach.

- [Set and Manage Client Quotas](./manage-client-quotas.md)
- [Manage a Client's Model Access](./manage-client-model-access.md)
- [Register an External Inference Endpoint](./register-an-external-inference-endpoint.md)
- [View Client Usage](./view-client-usage.md)
- [Revoke or Delete a Client](./revoke-or-delete-a-client.md)
