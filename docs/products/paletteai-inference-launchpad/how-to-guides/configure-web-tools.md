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

This guide explains how to permit external access, turn on web search and the page reader, and then let a policy offer
the tools to clients.

## Prerequisites

- A running PaletteAI Inference Launchpad appliance, with the console reachable.

- Console access as a platform administrator.

- Outbound internet access from the appliance to your search provider. SearXNG needs it too. It sends each query to
  public search engines.

- _(Tavily or Brave Search only)_ A vendor account and its API key.

## Permit External Access

Permit external access before you turn on the web tools.

1. From the left main menu, select **Settings**.

2. On the **Settings** menu, under **External access**, select **External Inferencing**.

3. Turn on **Allow external inferencing**.

4. Select **Apply**.

5. In the **Permit external inferencing** dialog, select **Confirm & Apply**.

The section reads **External inferencing is on**.

## Turn On Web Search and the Page Reader

1. From the left main menu, select **Settings**.

2. On the **Settings** menu, under **External access**, select **Web Tools**.

3. Turn on **Enable web search**.

4. In the **Provider** drop-down menu, select a provider.

   | **Provider**                    | **What runs the search**                           | **What you need**      |
   | ------------------------------- | -------------------------------------------------- | ---------------------- |
   | **SearXNG (self-hosted)**       | SearXNG on the appliance, or a service you install | Nothing                |
   | **Tavily (external API)**       | Tavily's hosted service                            | A Tavily API key       |
   | **Brave Search (external API)** | Brave's hosted service                             | A Brave Search API key |

5. In the **When to search** drop-down menu, select when the appliance searches.

   | **Value**                                 | **What the appliance does**                                                                                                                                         |
   | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | **Model decides (offered as a tool)**     | Offers the search and reader tools to the model. The model calls a tool when it needs one.                                                                          |
   | **Always (add results to every request)** | Searches for the question before the model call and adds the results to the request. The model gets no tools on that turn, so it cannot search again or read pages. |
   | **Off**                                   | Offers no tools and runs no search.                                                                                                                                 |

6. _(SearXNG only)_ Leave **SearXNG endpoint** blank to make the appliance run SearXNG. To use a SearXNG service that
   you installed, enter its address, such as `http://search.internal:8080`.

7. _(Tavily or Brave Search only)_ In **API key**, enter the vendor API key.

8. Set **Max results** to a value from 1 to 20.

9. Turn on **Enable web reader**.

10. _(Optional)_ In **Reader domain allowlist**, add each host that the reader can reach. To allow any public host,
    leave the field empty. Private addresses are always refused.

11. Select **Apply**.

12. In the **Apply web tools settings** dialog, review the change summary, and then select **Apply**.

## Let a Policy Offer the Tools

No policy offers the web tools by default. Use these steps to turn them on in a policy, and then to make a workspace
follow that policy.

1. In the workspace drop-down menu in the console header, select **All workspaces**.

2. From the left main menu, select **Access Management**, and then select the **Policies** tab.

3. Select **Create Policy** to start a new policy, or open the three-dot menu on a policy's row and select **Edit**. For
   a new policy, complete the **Overview** and **Quotas** steps.

4. Go to the **External access** step of the wizard, or the **External access** section of the policy's page.

5. Under **Web tools**, turn on **Offer the web search and the page reader**.

6. If you are editing a policy, select **Save changes**. For a new policy, complete the remaining steps of the wizard,
   and then select **Create policy**.

7. Select the **Workspaces** tab.

8. Open the three-dot menu on the workspace row and select **Manage**.

9. In the **Policy** field, choose the policy.

10. Select **Save changes**.

Every client in the workspace can now use the web tools. A client's own tools still pass through unchanged. The
appliance runs only its own search and reader tools.

## Verify the Settings

- _(SearXNG only)_ Open the status page at `https://<appliance-address>/status`. Replace `<appliance-address>` with the
  address of your appliance. The **Web search** card reads `healthy` when the appliance can reach the search endpoint.
  When the endpoint is blocked or unreachable, the card reads `degraded` and shows the reason. The appliance checks the
  endpoint every 10 minutes.

- From a client, ask a question that needs current information. Confirm that the answer cites a search result or a page
  that the appliance read. Clients that use the Chat Completions API, Claude Code, and OpenAI Codex all get the web
  tools.

## Troubleshoot

| **What you see**                                                                                                                                                                                                        | **What to do**                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Web search is on with <provider> but no API key is set. Searches fail until you add one.`                                                                                                                              | Enter the vendor API key in **API key**, and then select **Apply**.                                                                                                                                                                                                                                                |
| `External access is blocked. Web tools are offered to no one while it is blocked, because searches and reads leave Inference Launchpad. A platform administrator can permit external inferencing on the Settings page.` | Complete the steps in [Permit External Access](#permit-external-access).                                                                                                                                                                                                                                           |
| `Web search is disabled. Models cannot search or read pages until you enable it.`                                                                                                                                       | Turn on **Enable web search**.                                                                                                                                                                                                                                                                                     |
| `Web tools are off. Models cannot search or read pages while When to search is Off.`                                                                                                                                    | Set **When to search** to **Model decides (offered as a tool)** or **Always (add results to every request)**.                                                                                                                                                                                                      |
| The **Web search** card reads `degraded`.                                                                                                                                                                               | The search endpoint is blocked or unreachable. On the **Overview** page, read the **Web search** advisory on the **Decisions** card. It names the cause and the fix.                                                                                                                                               |
| An answer says that current web information is not available.                                                                                                                                                           | The search failed. For SearXNG, check the **Web search** card on the status page. For Tavily or Brave Search, check the API key, the vendor account, and its quota. The automatic check covers SearXNG only.                                                                                                       |
| Answers from a client do not cite web results.                                                                                                                                                                          | Confirm that the client's workspace follows a policy that offers the web tools, as described in [Let a Policy Offer the Tools](#let-a-policy-offer-the-tools). Then check the client's routing. Only models on the appliance get the web tools, so a request that an external inference endpoint serves gets none. |
| A saved key is gone after you change the provider.                                                                                                                                                                      | The appliance clears the old key when the provider changes. Enter the key for the new provider.                                                                                                                                                                                                                    |

## Next Steps

- To connect Claude Code to the appliance, refer to [Use Claude Code](./use-claude-code.md).

- To connect OpenAI Codex, refer to [Use OpenAI Codex](./use-codex.md).

- To review the other policy controls, refer to
  [Access and Policy Reference](../reference/access-and-policy-reference.md).

- To learn how external access affects every request, refer to
  [Sovereignty and Egress](../explanation/clients-and-quotas.md#sovereignty-and-egress).
