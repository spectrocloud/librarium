---
sidebar_label: "How-to Guides"
title: "PaletteAI Inference Launchpad How-to Guides"
description:
  "Step-by-step guides for completing specific operational tasks on a running PaletteAI Inference Launchpad appliance."
hide_table_of_contents: false
sidebar_position: 0
tags: ["paletteai-inference-launchpad", "how-to"]
---

How-to guides get a specific job done on a running appliance. They assume you know what you want to accomplish and give
you the steps to do it without teaching background concepts.

## Contents

| **Guide**                                                                                     | **What you do**                                                                                                                           |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| [Install the Appliance](./install-the-appliance.md)                                           | Flash the installer ISO, boot the hardware, and bring up the appliance console.                                                           |
| [Manage Cluster Infrastructure](./manage-cluster-infrastructure.md)                           | Index the Local UI tasks for day-two cluster infrastructure operations.                                                                   |
| [Upgrade the Platform](./upgrade-the-platform.md)                                             | Upload a newer content bundle from Artifact Studio and apply **Update** in Local UI.                                                      |
| [Upload a Model](./upload-a-model.md)                                                         | Upload a model recipe, then download the model weights on a jumpbox and upload them to the appliance.                                     |
| [Deploy a Model](./deploy-a-model.md)                                                         | Deploy an LLM, choose which nodes run it, and verify it is serving.                                                                       |
| [Share a GPU Between Models](./share-a-gpu-between-models.md)                                 | Deploy a model that shares a GPU with a group, and change a running model's GPU memory share.                                             |
| [Replace a Model](./replace-a-model.md)                                                       | Remove a model from a node, then deploy a newer version or a different model.                                                             |
| [Bring Your Own Model](./bring-your-own-model.md)                                             | Author metadata for a model that is not certified, then upload and deploy it.                                                             |
| [Set the Default Model](./set-the-default-model.md)                                           | Choose the model that answers a request when routing does not choose one, for the appliance, a policy, or one client.                     |
| [Configure Semantic Routing](./configure-semantic-routing.md)                                 | Turn the semantic router and its guard checks on or off, set routing for a policy and a client, and record decisions.                     |
| [Set Up Mid-Task Model Switching](./set-up-mid-task-model-switching.md)                       | Turn Mid-Task Model Switching on or off, change its switching settings, and choose the two models for a client's alias.                   |
| [Set the Reasoning Level](./set-tier-thinking.md)                                             | Choose how deeply a model reasons for a policy or for one client.                                                                         |
| [Set a System Prompt](./set-a-system-prompt.md)                                               | Set the default and per-model instructions, turn **Apply to every turn** on or off, and remove an instruction.                            |
| [Configure Web Tools](./configure-web-tools.md)                                               | Turn on web search and the page reader, choose a search provider, and let a policy offer the tools to clients.                            |
| [Add a Knowledge Source](./add-a-knowledge-source.md)                                         | Connect a Model Context Protocol (MCP) server and allow its read-only tools so that answers can use its content.                          |
| [Enable Vision Preprocessing](./enable-vision-preprocessing.md)                               | Deploy a vision model and turn on image-to-text preprocessing for a text-only model.                                                      |
| [Read Images with an External Model](./read-images-with-an-external-model.md)                 | Choose a model on an external inference endpoint to read client images for a text-only model.                                             |
| [Create a Workspace](./create-a-workspace.md)                                                 | Give a team its own workspace, and choose who can act in it.                                                                              |
| [Manage Workspace Members](./manage-workspace-members.md)                                     | Add, change, and remove the members of a workspace.                                                                                       |
| [Manage Users](./manage-users.md)                                                             | Add, change, deactivate, and delete users, and set their passwords.                                                                       |
| [Import Users in Bulk](./import-users-in-bulk.md)                                             | Add many users at once from a JSON array, or from a CSV file converted to JSON, with the bulk import API.                                 |
| [Manage Groups](./manage-groups.md)                                                           | Add, change, and delete groups.                                                                                                           |
| [Add an External Identity Provider](./add-an-external-identity-provider.md)                   | Let people sign in through an external identity provider, such as Okta or Auth0, and give their groups workspace access.                  |
| [Set Prompt Cache Sharing for a Policy](./set-prompt-cache-sharing.md)                        | Choose whether the clients in a workspace share the prompt cache or each keep their own, and check a repeated prompt with no cache reads. |
| [Create a Client](./create-a-client.md)                                                       | Create a client and issue its first API token.                                                                                            |
| [Generate an API Token](./generate-an-api-token.md)                                           | Create an API token that clients use to authenticate to the appliance.                                                                    |
| [Set and Manage Client Quotas](./manage-client-quotas.md)                                     | Set, edit, raise, and remove a client's request, token, and cost limits.                                                                  |
| [Manage a Client's Model Access](./manage-client-model-access.md)                             | Route a client to models and allow it to reach external models.                                                                           |
| [Register an External Inference Endpoint](./register-an-external-inference-endpoint.md)       | Register an OpenAI-compatible host, authorize a policy, and route to its models.                                                          |
| [View Token Usage](./view-token-usage.md)                                                     | Find token usage by model and by client, and open the metrics dashboards.                                                                 |
| [View Client Usage](./view-client-usage.md)                                                   | View quota utilization, historical consumption, and per-token usage.                                                                      |
| [Set the Estimated Savings Cache Read Share](./set-the-estimated-savings-cache-read-share.md) | Set the cache read share that the estimated savings assume for the frontier model, or return to the measured share.                       |
| [Revoke or Delete a Client](./revoke-or-delete-a-client.md)                                   | Find expired keys, revoke a token, or delete a client.                                                                                    |
| [Use Claude Code](./use-claude-code.md)                                                       | Connect Claude Code to the appliance so a local model serves each request.                                                                |
| [Persist Claude Code Configuration](./persist-claude-code-configuration.md)                   | Keep Claude Code connected in new terminals, after a restart, and in integrated development environments (IDEs).                          |
| [Disable Claude Code Outbound Tools](./disable-claude-code-outbound-tools.md)                 | Block the Claude Code tools that can reach the internet from your machine, such as `WebFetch`, `WebSearch`, and MCP servers.              |
| [Use Claude Desktop](./use-claude-desktop.md)                                                 | Connect the Claude Desktop app to the appliance through Developer Mode.                                                                   |
| [Use Cursor](./use-cursor.md)                                                                 | Connect Cursor's Ask mode to the appliance through a GPT model the appliance serves.                                                      |
| [Use OpenAI Codex](./use-codex.md)                                                            | Connect the OpenAI Codex CLI to the appliance with a custom model provider.                                                               |
| [Use OpenCode](./use-opencode.md)                                                             | Connect the OpenCode terminal agent to the appliance through a custom provider.                                                           |
