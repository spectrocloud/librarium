---
sidebar_label: "Configure Web Tools"
title: "Configure Web Tools"
description:
  "Step-by-step guidance for platform administrators on how to turn on web search and the page reader, choose a search
  provider, and let a policy offer the tools to clients on a PaletteAI Inference Launchpad appliance."
hide_table_of_contents: false
sidebar_position: 2.55
tags: ["paletteai-inference-launchpad", "how-to", "integrations", "web-tools"]
keywords: ["launchpad", "ai", "web search", "web tools", "searxng", "tavily", "brave", "web reader", "policy", "egress"]
---

This guide explains how to turn on web search and the page reader on a PaletteAI Inference Launchpad appliance, choose a
search provider, and let a policy offer the tools to clients. Web search and the page reader are off by default. A model
can use them only after a platform administrator turns them on and a policy offers them. To learn how the appliance
handles a request that leaves the box, refer to
[Sovereignty and Egress](../explanation/clients-and-quotas.md#sovereignty-and-egress).

## Prerequisites

- A running PaletteAI Inference Launchpad appliance, with the console reachable.

- Console access as a platform administrator. Only a platform administrator can change the web tools settings or a
  policy.

- External access permitted for the appliance. The appliance is sovereign by default, and a sovereign appliance offers
  the tools to no one. [Permit External Access](#permit-external-access) gives the steps. To learn what the setting
  changes, refer to [Sovereignty and Egress](../explanation/clients-and-quotas.md#sovereignty-and-egress).

- Egress for the chosen search provider. SearXNG runs on the appliance, but it sends each query to public search engines
  outside the appliance. It is not an offline search option.

- _(Tavily or Brave Search only)_ A vendor account and its API key.

## Permit External Access

Web search and the page reader send requests off the appliance. The appliance blocks those requests while external
access is off. Permit external access before you turn on the web tools.

1. From the left main menu, select **Settings**.

2. On the **Settings** menu, under **External access**, select **External Inferencing**.

3. Turn on **Allow external inferencing**.

4. Select **Apply**.

5. In the **Permit external inferencing** dialog, select **Confirm & Apply**.

When you block external inferencing again, web search stops. The web tools are offered to no one while external access
is blocked.

## Turn On Web Search and the Page Reader

1. From the left main menu, select **Settings**.

2. On the **Settings** menu, under **External access**, select **Web Tools**.

3. Turn on **Enable web search**.

4. In **Provider**, select one of the following providers.

   | **Provider**                    | **What runs the search**                           | **What you need**      |
   | ------------------------------- | -------------------------------------------------- | ---------------------- |
   | **SearXNG (self-hosted)**       | SearXNG on the appliance, or a service you install | Nothing                |
   | **Tavily (external API)**       | Tavily's hosted service                            | A Tavily API key       |
   | **Brave Search (external API)** | Brave's hosted service                             | A Brave Search API key |

5. In **When to search**, choose when the appliance searches.

   | **Value**                                 | **What the appliance does**                                                                |
   | ----------------------------------------- | ------------------------------------------------------------------------------------------ |
   | **Model decides (offered as a tool)**     | Offers the search and reader tools to the model. The model calls a tool when it needs one. |
   | **Always (add results to every request)** | Searches for the question before the model call and adds the results to the request.       |
   | **Off**                                   | Offers no tools and runs no search.                                                        |

6. For **SearXNG (self-hosted)**, leave **SearXNG endpoint** blank to make the appliance run SearXNG for you. To use a
   SearXNG service that you installed, enter its address. The placeholder is `http://search.internal:8080`.

7. For **Tavily (external API)** or **Brave Search (external API)**, enter the vendor API key in **API key**. The key is
   stored on the appliance and is never shown again. A stored key reads `•••• set`. When you change the provider without
   a new key, the appliance clears the stored key and asks for a key again.

8. Set **Max results** to a value from 1 to 20.

9. Turn on **Enable web reader**. _(Optional)_ In **Reader domain allowlist**, add each host that the reader may reach.
   Leave the field empty to allow any public host. The reader always refuses a private address.

10. Select **Apply**. In the **Apply web tools settings** dialog, review the change summary and select **Apply**.

The appliance saves the settings after the second **Apply**. The **Web search** section holds the provider, the mode,
the endpoint, the key, and the result count. The **Web reader** section holds the reader switch and its host list.

## Let a Policy Offer the Tools

The web tools settings make the tools available on the appliance. A policy decides which clients may use them. By
default, no policy offers them.

1. In the workspace drop-down menu in the console header, select **All workspaces**.

2. From the left main menu, select **Access Management**, and then select the **Policies** tab.

3. Select **Create Policy** to start a new policy, or open the three-dot menu on a policy's row and select **Edit**.

4. Go to the **External access** step of the wizard, or the **External access** section of the policy's page.

5. Under **Web tools**, turn on **Offer the web search and the page reader**.

6. Select **Create policy**, or **Save changes** if you are editing a policy.

Every client in a workspace that follows the policy can now use the tools. A client's own tools still pass through
unchanged. The appliance runs only its own search and reader tools.

## Verify the Settings

- On the appliance status page, the **Web search** card shows the result of the latest check. The appliance checks a
  SearXNG endpoint every 10 minutes. A healthy endpoint reads `healthy`. A blocked or unreachable endpoint reads
  `degraded` and shows the reason.

- Ask a question that needs current facts from a client. The answer cites the search result or the page that the
  appliance read. This works from an OpenAI Chat Completions client, from Claude Code through Anthropic Messages, and
  from Codex through the OpenAI Responses API.

- If the **Decisions** card on the **Overview** page shows a **Web search** advisory, the search endpoint is not
  returning results. The advisory names the cause and the fix. The check repeats on its own schedule.

- The appliance records each tool call with metadata only: the tool, the host, the byte count, and the outcome. It does
  not store the query or the page content.

## Troubleshoot

| **What you see**                                                                                                                                                                                                          | **What to do**                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Web search is on with &lt;provider&gt; but no API key is set. Searches fail until you add one.**                                                                                                                        | Enter the vendor API key in **API key**, and then select **Apply**.                                                                                       |
| **External access is blocked. Web tools are offered to no one while it is blocked, because searches and reads leave Inference Launchpad. A platform administrator can permit external inferencing on the Settings page.** | Permit external access as described in [Permit External Access](#permit-external-access).                                                                 |
| **Web search is disabled. Models cannot search or read pages until you enable it.**                                                                                                                                       | Turn on **Enable web search**.                                                                                                                            |
| **Web tools are off. Models cannot search or read pages while When to search is Off.**                                                                                                                                    | Set **When to search** to **Model decides (offered as a tool)** or **Always (add results to every request)**.                                             |
| The **Web search** card reads `degraded`.                                                                                                                                                                                 | The search endpoint is blocked or unreachable. Check that SearXNG is running and read its log. Its upstream search engines may be blocking the appliance. |
| A paid provider stops answering.                                                                                                                                                                                          | The appliance does not run the automatic check for Tavily or Brave. A failed search is reported to the client. Check the vendor account and its quota.    |
| A saved key is gone after you change the provider.                                                                                                                                                                        | This is expected. The appliance clears the old key when the provider changes. Enter the key for the new provider.                                         |

## Related Resources

- [Clients and Quotas](../explanation/clients-and-quotas.md#sovereignty-and-egress) for sovereignty and external access.
- [Access and Policy Reference](../reference/access-and-policy-reference.md) for the policy controls.
- [Use Claude Code](./use-claude-code.md) and [Use OpenAI Codex](./use-codex.md) for client setup.
