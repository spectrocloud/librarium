---
sidebar_label: "Generate an API Token"
title: "Generate an API Token"
description:
  "Step-by-step guidance on how to generate an API token in the PaletteAI Inference Launchpad console so that coding
  assistants and other clients can authenticate to the appliance."
hide_table_of_contents: false
sidebar_position: 4
tags: ["paletteai-inference-launchpad", "api-token", "how-to"]
keywords: ["launchpad", "ai", "api token", "authentication", "lpai", "coding agent"]
---

This guide explains how to generate an API token in the PaletteAI Inference Launchpad console. Clients such as coding
assistants use the token to authenticate their requests to the appliance. To understand how tokens, clients, and quotas
relate, refer to [Clients and Quotas](../explanation/clients-and-quotas.md). To create a client and then set its quotas
and model access, start with [Create a Client](./create-a-client.md).

## Prerequisites

- A running PaletteAI Inference Launchpad appliance, with the console reachable.
- A client to issue the token to. You can use your
  [default client](../explanation/clients-and-quotas.md#default-clients), which is named after your email address, such
  as **Default (jo)** for `jo@example.com`. To create a different client, refer to
  [Create a Client](./create-a-client.md).
- Console access with permission to create API tokens. Creating a token can require operator access.

## Generate an API Token

If an administrator already gave you an API token, you can use it and skip the following steps.

1. In the workspace drop-down menu in the console header, select the workspace that holds the client.

2. From the left main menu, select **Access Management**. The **Clients** list opens.

3. In the client's row, open the three-dot menu and select **Manage Client**. The client's detail panel opens to the
   **Overview** section.

4. Select the **API keys** section, and then select **Create API key**. The **Create API key** dialog opens.

5. _(Optional)_ In the **Label** field, enter a name that identifies the token, such as the coding assistant that uses
   it.

6. In the **Expires** field, choose the last day the token works. The field is required, and the console accepts a date
   up to 366 days ahead. The token stops working at the end of the day you choose.

7. Select **Create API key**.

8. When the console reveals the token, select **Copy**. The token begins with `lpai_`.

:::warning

The console shows the token only once and stores only a hash of it. Copy it now. If you lose it, revoke the token and
create a new one.

:::

Once a token is within seven days of its expiration date, the **API keys** list marks it **expiring soon**. Create a
replacement token before the current one expires, then update the coding assistant that uses it.

## Next Steps

Use the token to connect a coding assistant to the appliance. To read the connection steps without leaving the reveal
dialog, select **Connect a Coding Agent**, and then select the tab for your agent. The dialog has no Claude Desktop tab,
so use the Claude Desktop guide instead.

- [Use Claude Code](./use-claude-code.md)
- [Use Claude Desktop](./use-claude-desktop.md)
- [Use Cursor](./use-cursor.md)
- [Use OpenAI Codex](./use-codex.md)
- [Use OpenCode](./use-opencode.md)
