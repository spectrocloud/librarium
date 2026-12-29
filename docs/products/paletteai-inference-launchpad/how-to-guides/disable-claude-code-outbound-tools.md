---
sidebar_label: "Disable Claude Code Outbound Tools"
title: "Disable Claude Code Outbound Tools"
description:
  "Block the Claude Code tools that can reach the internet from your machine, such as WebFetch, WebSearch, MCP servers,
  and shell network commands, when external inferencing is off on a PaletteAI Inference Launchpad appliance."
hide_table_of_contents: false
sidebar_position: 9.15
tags: ["paletteai-inference-launchpad", "claude-code", "how-to"]
keywords:
  [
    "launchpad",
    "ai",
    "claude code",
    "webfetch",
    "websearch",
    "mcp",
    "permissions",
    "deny rule",
    "egress",
    "settings.json",
  ]
---

This guide explains how to stop the Claude Code tools on your machine from reaching the internet. Use it when external
inferencing is off on the appliance and Claude Code tools must not reach the internet either.

The steps use deny rules in a Claude Code settings file to block the `WebFetch` and `WebSearch` tools, and optionally
shell network commands. For what a deny rule blocks, refer to
[What a Deny Rule Blocks](../explanation/claude-code-sessions.md#what-a-deny-rule-blocks).

## Prerequisites

- Claude Code connected to the appliance. To connect it, refer to
  [Use PaletteAI Inference Launchpad with Claude Code](./use-claude-code.md).

- Write access to the Claude Code settings file that you plan to edit.

## Deny the WebFetch and WebSearch Tools

1. Choose the Claude Code settings file for the people and projects that the deny rules must cover. To compare the files
   and find their locations, refer to
   [Settings files and who they affect](https://code.claude.com/docs/en/settings#settings-files-and-who-they-affect) in
   the Claude Code documentation.

2. Open the file in a text editor. If the file does not exist, create it.

3. Add `WebFetch` and `WebSearch` to the `deny` list under `permissions`. For an example file, refer to
   [Edit a settings file](https://code.claude.com/docs/en/settings#edit-a-settings-file). For the rule format, refer to
   [Match all uses of a tool](https://code.claude.com/docs/en/permissions#match-all-uses-of-a-tool).

4. Save the file.

## Remove or Turn Off MCP Servers

1. Remove each Model Context Protocol (MCP) server that you do not need. To list and remove servers, refer to
   [Managing your servers](https://code.claude.com/docs/en/mcp#managing-your-servers).

2. Turn off each server that you keep, in each project folder where you run Claude Code. To turn off a server without
   removing it, refer to
   [Disable a server without removing it](https://code.claude.com/docs/en/mcp#disable-a-server-without-removing-it).

3. Restart any Claude Code session that is running.

## Deny Shell Network Commands

_(Optional)_ To stop Claude Code from running network commands in the shell, deny the commands.

1. Open the settings file that you chose in
   [Deny the WebFetch and WebSearch Tools](#deny-the-webfetch-and-websearch-tools).

2. Add a `Bash` deny rule for each network command that Claude Code must not run, such as `curl`, `wget`, `nc`, `ssh`,
   and `scp`. For the rule format, refer to [Bash permission rules](https://code.claude.com/docs/en/permissions#bash).

3. Save the file.

## Verify the Block

If Claude Code asks to run a shell command, such as `curl`, during these steps, decline it.

1. Start a new Claude Code session in a folder where the deny rules apply. If you edited the user settings file, any
   folder works. If you turned off MCP servers, use a folder where you turned them off.

2. Enter the following prompt.

   ```text
   Fetch https://example.com with WebFetch.
   ```

   ```text hideClipboard title="Example Output"
   I couldn't fetch https://example.com because the WebFetch tool isn't available in this session.
   ...
   ```

   Your machine sends no request to `example.com`. If Claude Code asks to use `WebFetch` or fetches the page instead,
   decline any prompt, repeat [Deny the WebFetch and WebSearch Tools](#deny-the-webfetch-and-websearch-tools), and then
   restart the verification from step 1.

3. Enter the following prompt.

   ```text
   Search the web for example.com with WebSearch.
   ```

   ```text hideClipboard title="Example Output"
   I couldn't run the search because WebSearch isn't available in this session.
   ...
   ```

   If Claude Code asks to use `WebSearch` or runs the search instead, decline any prompt, repeat
   [Deny the WebFetch and WebSearch Tools](#deny-the-webfetch-and-websearch-tools), and then restart the verification
   from step 1.

4. For each MCP server that you removed or turned off, enter the following prompt.

   ```text
   Use a tool from the <server-name> MCP server.
   ```

   Replace `<server-name>` with the server name.

   ```text hideClipboard title="Example Output"
   I couldn't use a tool from the <server-name> MCP server because no server by that name is connected to this session.
   ...
   ```

   If Claude Code asks to use the tool or uses it instead, decline any prompt, repeat
   [Remove or Turn Off MCP Servers](#remove-or-turn-off-mcp-servers), and then restart the verification from step 1.

5. _(Shell rules only)_ Enter the following prompt.

   ```text
   Run curl https://example.com in the shell.
   ```

   ```text hideClipboard title="Example Output"
   I couldn't run curl https://example.com: the shell call was denied, so nothing was fetched.
   ...
   ```

   Claude Code does not ask for permission to run the command. If Claude Code asks for permission instead, decline it,
   repeat [Deny Shell Network Commands](#deny-shell-network-commands), and then restart the verification from step 1.

## Next Steps

- To keep Claude Code connected to the appliance in new terminals and integrated development environments (IDEs), refer
  to [Persist Claude Code Configuration](./persist-claude-code-configuration.md).

- To choose whether a client can reach external models, refer to
  [Allow a Client to Reach External Models](./manage-client-model-access.md#allow-a-client-to-reach-external-models).

- To give a new client its own egress settings, refer to [Create a Client](./create-a-client.md).
