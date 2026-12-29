---
sidebar_label: "Knowledge Sources"
title: "Knowledge Sources"
description:
  "How a model on a PaletteAI Inference Launchpad appliance calls the tools of a knowledge source, which clients and
  turns can use a source, and what happens when external inferencing is blocked or a source fails."
hide_table_of_contents: false
sidebar_position: 7.6
tags: ["paletteai-inference-launchpad", "integrations", "knowledge-sources", "explanation"]
keywords:
  ["launchpad", "ai", "knowledge source", "mcp", "model context protocol", "tools", "allowlist", "retrieval", "policy"]
---

import ThemedImage from "@theme/ThemedImage";

A knowledge source is a Model Context Protocol (MCP) server that holds your own content. A model on the appliance calls
the server's tools to look up that content when a question needs it. Your content stays on the server, and the appliance
keeps no copy.

The appliance stores the authorization header of a source and sends it to the source's server. The header value does not
appear in any log, audit record, answer, or console view.

## How a Model Uses a Source

A turn is one request from a client and the answer to it. On a turn that can use a source, the appliance offers the
model the allowed tools of each source that the client can use. The model decides whether to call a tool. When the model
calls one, the appliance sends the call to the source's server. The model gets the result and writes the answer from it.
One turn can include more than one model call.

## Which Tools a Model Can Call

Each source has an allowlist, which is the set of tools selected under **Tools found** for that source. The appliance
offers a model only the tools on the allowlist. It checks the allowlist again before it sends a call. A source with an
empty allowlist offers no tools. A source whose server lists no tools offers none either. Only read-only tools can be on
an allowlist.

## Which Clients Can Use a Source

A source added in **Settings** applies to every client by default. Its row on the **Knowledge Sources** page reads **all
clients**.

A [policy](./clients-and-quotas.md#policies) can change this default for the clients of the workspaces that follow it:

- A policy can turn off the sources added in **Settings** for its clients.

- A policy can add its own sources. Its clients can use them even when the policy turns off the sources added in
  **Settings**.

- While a policy's **Enable external inferencing** setting is off, its clients cannot use any source. This includes the
  sources added in **Settings** and the policy's own sources.

- A client cannot use the sources of a policy that its workspace does not follow.

You cannot limit a source to individual clients. The policy that a workspace follows decides which sources its clients
can use.

The following diagram shows the checks that decide whether one client can use one source.

<p>
  <ThemedImage
    className="markdown-image"
    alt="Flowchart of the checks for one client and one source. If the client's policy does not permit external inferencing, the client cannot use the source. Otherwise, the client can use a source added to its policy, cannot use a source added to another policy, and can use a source added in Settings only when the policy offers it."
    sources={{
      light: "/assets/docs/images/knowledge-sources_which-clients.webp",
      dark: "/assets/docs/images/knowledge-sources_which-clients-dark.webp",
    }}
  />
</p>

## Which Turns Can Use a Source

A turn can use a source only when both of the following are true:

- A model on the appliance answers the turn, not a model on an [external inference endpoint](./frontier-providers.md).

- The model can call tools.

## Sources and External Inferencing

Every call to a source leaves the appliance, so a source works only while the appliance permits external inferencing.
While external inferencing is blocked, the following are true:

- The appliance calls no connected source. The model answers each turn without the sources.

- You cannot add a source.

- The **Knowledge Sources** page states that connected sources are inactive.

To permit external inferencing, refer to
[Permit External Access](../how-to-guides/configure-web-tools.md#permit-external-access).

## When a Source Fails

A source can fail on a turn. The server can be unreachable, or it can refuse the source's authorization header. The
appliance then offers none of that source's tools on the turn. The model still answers the turn without that source. The
client receives no error. Other sources keep working.

The source's row on the **Knowledge Sources** page shows its health and the time of the last check. The row reads
**Checking…** during a check, and then **Healthy**, **Unreachable**, or **Credential refused**. **Credential refused**
means that the server refused the authorization header.

## Next Steps

To add a source, refer to [Add a Knowledge Source](../how-to-guides/add-a-knowledge-source.md). For the web search and
page reader tools that a model can also call, refer to [Configure Web Tools](../how-to-guides/configure-web-tools.md).
