---
sidebar_label: "Add a Knowledge Source"
title: "Add a Knowledge Source"
description:
  "Step-by-step guidance for platform administrators on how to connect a Model Context Protocol (MCP) server as a
  knowledge source and allow its read-only tools, so that answers on a PaletteAI Inference Launchpad appliance can use
  its content."
hide_table_of_contents: false
sidebar_position: 2.6
tags: ["paletteai-inference-launchpad", "how-to", "integrations", "knowledge-sources"]
keywords: ["launchpad", "ai", "knowledge source", "mcp", "model context protocol", "tools", "allowlist", "retrieval"]
---

This guide explains how to add a knowledge source so that answers can use content from your Model Context Protocol (MCP)
server. For how a model uses a source, refer to [Knowledge Sources](../explanation/knowledge-sources.md).

## Prerequisites

- A running PaletteAI Inference Launchpad appliance, with the console reachable.

- Console access as a platform administrator.

- A deployed model that can call tools. To deploy a model, refer to [Deploy a Model](./deploy-a-model.md).

- External inferencing permitted on the appliance. To permit it, refer to
  [Permit External Access](./configure-web-tools.md#permit-external-access).

- A client in a workspace whose policy offers knowledge sources. To let a policy offer them, refer to
  [Let a Policy Offer the Sources](#let-a-policy-offer-the-sources).

- _(Policies with **Enable external inferencing** off only)_ A registered external inference endpoint. To register one,
  refer to [Register the Endpoint](./register-an-external-inference-endpoint.md#register-the-endpoint).

- The URL of an MCP server that the appliance can reach.

- _(Servers that require authentication only)_ The authorization header value that the server expects, such as
  `Bearer <api-token>`.

## Add the Source

1. From the left main menu, select **Settings**.

2. On the **Settings** menu, under **External access**, select **Knowledge Sources**.

3. Select **Add Source**.

4. In the **Add a knowledge source** dialog, enter a unique **Source ID**, such as `company-kb`.

5. In **MCP server URL**, enter the server's URL, such as `https://mcp.example.com/mcp`.

6. _(Servers that require authentication only)_ In **Authorization header**, enter the header value that the server
   expects, such as `Bearer <api-token>`. Replace `<api-token>` with your token for the server.

7. Select **Save Source**. The dialog lists the server's tools under **Tools found**.

   - If the dialog reads **No tools exposed**, select **Cancel** to avoid adding a source that offers no tools.

8. Under **Tools found**, clear each tool that a model must not call. You can allow only read-only tools.

9. Select **Confirm & apply**.

## Let a Policy Offer the Sources

Use these steps to change which sources the clients of a workspace can use. You change the policy that the workspace
follows. For what a policy can change, refer to
[Which Clients Can Use a Source](../explanation/knowledge-sources.md#which-clients-can-use-a-source).

1. In the workspace drop-down menu in the console header, select **All workspaces**.

2. From the left main menu, select **Access Management**, and then select the **Policies** tab.

3. In the **Followed by** column, find the policy that the workspace follows. Open the three-dot menu on the policy's
   row and select **Edit**.

4. In the **External access** section of the policy's page, confirm that **Enable external inferencing** is on.

   - If **Enable external inferencing** is off, turn it on and add an external inference endpoint. Follow steps 5
     through 9 of [Authorize a Policy](./register-an-external-inference-endpoint.md#authorize-a-policy).

5. Under **Knowledge sources**, make one or more of the following changes:

   - To offer the sources added in **Settings**, turn on **Offer Inference Launchpad's knowledge sources**. To stop
     offering them, turn the same switch off.

   - To stop offering one source added in **Settings**, turn off the switch on that source's row.

   - To add a source that only the clients of this policy can use, select **Add Source**. Then complete steps 4 through
     9 of [Add the Source](#add-the-source).

6. If you turned a switch on or off in step 4 or 5, select **Save changes**.

## Verify the Source

1. From the left main menu, select **Settings**. On the **Settings** menu, under **External access**, select **Knowledge
   Sources**.

2. Confirm that the source's row reads **all clients**. For a source that you added to a policy, the row reads **1
   policy**.

3. Confirm that the source's health changes from **Checking…** to **Healthy**.

   - To find out what **Unreachable** or **Credential refused** means, refer to
     [When a Source Fails](../explanation/knowledge-sources.md#when-a-source-fails).

4. From a client that uses the deployed model, ask a question that only the source's content can answer. Confirm that
   the answer uses content from the source.

   - To find out why an answer does not use the source, refer to
     [Which Clients Can Use a Source](../explanation/knowledge-sources.md#which-clients-can-use-a-source),
     [Which Turns Can Use a Source](../explanation/knowledge-sources.md#which-turns-can-use-a-source), and
     [Sources and External Inferencing](../explanation/knowledge-sources.md#sources-and-external-inferencing).

## Next Steps

- To let models search the web and read web pages too, refer to [Configure Web Tools](./configure-web-tools.md).
