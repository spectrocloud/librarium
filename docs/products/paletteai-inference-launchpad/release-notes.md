---
sidebar_label: "Release Notes"
title: "PaletteAI Inference Launchpad Release Notes"
description: "Release notes for PaletteAI Inference Launchpad, including new features, improvements, and bug fixes."
hide_table_of_contents: false
sidebar_position: 50
tags: ["paletteai-inference-launchpad", "release-notes"]
keywords: ["launchpad", "ai", "release notes", "changelog"]
---

## Version 1.4.0 - December XX, 2026 {#version-1-4-0}

PaletteAI Inference Launchpad 1.4.0 gives administrators tighter control over cost and access, makes coding assistants
more useful, and makes the appliance more secure and reliable. Administrators can now cap external access by the hour or
the day, and usage counts every model call in a web search turn. All clients, including coding assistants, can now
search the web. Chat answers can use connected knowledge sources. Administrators can also set the default model. The
appliance supports UEFI Secure Boot, and content uploads no longer fill the operating system disk.

### New Features {#new-features-1-4-0}

- External access quotas now work the same way as local quotas. A policy, a client, or an external inference endpoint
  can limit external requests, tokens, and cost over **Hour** and **Day** windows. These limits replace the **Daily
  limit** field. Refer to [Quota Precedence](./explanation/clients-and-quotas.md#quota-precedence) for more information.

<!-- vale Vale.Spelling = NO -->

- Every client type, including Claude Code and OpenAI Codex, can now search the web and read web pages. Tavily and Brave
  Search are new search providers. Searches and page reads leave the appliance. Refer to
  [Configure Web Tools](./how-to-guides/configure-web-tools.md) for more information.

<!-- vale Vale.Spelling = YES -->

- Answers to chat clients can now use content from connected knowledge sources. A knowledge source is a Model Context
  Protocol (MCP) server. A platform administrator adds sources under **Settings** > **External access** > **Knowledge
  Sources**. A model can call only the read-only tools that the administrator allows. A policy can add its own sources
  and turn off the sources added in **Settings** for its clients. Refer to
  [Add a Knowledge Source](./how-to-guides/add-a-knowledge-source.md) for more information.

- A platform administrator can now set a default model for the appliance, a policy, or one client. The default model
  answers a request when routing does not choose a model. Refer to
  [Set the Default Model](./how-to-guides/set-the-default-model.md) for more information.

- Each new workspace member now gets a default client, such as **Default (jo)**. The member only needs to create an API
  token. Refer to [Default Clients](./explanation/clients-and-quotas.md#default-clients) for more information.

- A platform administrator can now set the cache read share that the **Estimated savings** card assumes for the frontier
  model. The savings figure can then match a provider bill. Refer to
  [Set the Estimated Savings Cache Read Share](./how-to-guides/set-the-estimated-savings-cache-read-share.md) for more
  information.

- The appliance now supports UEFI Secure Boot on NVIDIA and AMD GPU servers. If the Secure Boot key `mok.der` is not
  enrolled, the storage and GPU components do not start. Refer to
  [Enroll the Secure Boot Key](./how-to-guides/install-the-appliance.md#enroll-the-secure-boot-key-secure-boot-only) for
  more information.

### Improvements {#improvements-1-4-0}

- Every model call in a web search turn now counts toward the client's tokens, cost, and quotas. The turn still counts
  as one request. A turn that would exceed a token or cost limit stops with HTTP `429`. Refer to
  [Web Search Turns](./explanation/clients-and-quotas.md#web-search-turns) for more information.

- The **Thinking** column in a policy's or a client's routing now lists only the reasoning depths that the chosen model
  supports. Refer to [Reasoning Depth](./explanation/thinking-directive.md) for more information.

- The PaletteAI Inference Launchpad Management API now has a published reference. You can use the API to automate
  appliance console tasks. Refer to
  [PaletteAI Inference Launchpad Management API](/api/introduction#paletteai-inference-launchpad-management-api) for
  more information.

- A model that runs on two or more nodes now redeploys one node at a time when you change its **Run configuration**. The
  model keeps running on its other nodes during the change. Refer to
  [Add a Model to More Nodes](./how-to-guides/deploy-a-model.md#add-a-model-to-more-nodes) for more information.

- When you open **GPU sharing** for a running model, you can now add or remove a node and set its share. A node that you
  add now starts on its own default share instead of copying another node's share. Refer to
  [Share a GPU Between Models](./how-to-guides/share-a-gpu-between-models.md#change-a-running-models-gpu-memory-share)
  for more information.

- The appliance now runs Kubernetes 1.34.13 with newer NVIDIA and AMD GPU software. The update also includes the GPU
  drivers in the appliance operating system image.

- Content bundle uploads now stage on the **Data volume group** at `/opt/data/spectrocloud`, so they no longer fill the
  operating system disk. Refer to [Suggested Hardware](./reference/hardware-requirements.md#storage) for more
  information.

### Upgrade {#upgrade-1-4-0}

To upgrade a running 1.3.0 appliance to 1.4.0, refer to [Upgrade the Platform](./how-to-guides/upgrade-the-platform.md).
The upgrade has the following effects:

- The appliance creates a default client for each workspace member who has never had a client in that workspace.

- A stored reasoning depth that a model does not support resets to the model's default.

- With an assumed cache read share, savings for a window that includes requests from before the upgrade show as a lower
  bound. Refer to [Lower Bound Figures](./explanation/estimated-savings.md#lower-bound-figures) for more information.

- On the first boot after the upgrade, the appliance moves the content bundle to the **Data volume group**.

- Every model restarts once, one node at a time. A model that runs on one node is unavailable during its restart.

## Version 1.3.0 - November 22, 2026 {#version-1-3-0}

PaletteAI Inference Launchpad 1.3.0 gives administrators more control over how the appliance answers requests and who
can sign in. Clients in a workspace now share the prompt cache by default. The hard turns of a coding task can move from
an efficient model to a capable model. A model on an external inference endpoint can read images for a text-only model.
Administrators can set a system prompt for the models on the appliance. Users can sign in through the identity provider
that their organization already uses.

### New Features {#new-features-1-3-0}

- Clients in the same workspace now share the prompt cache by default. A prompt that starts with the same text as
  another client's earlier prompt gets the first part of its response sooner. Sharing also opens a timing side channel
  between those clients. A policy set to **Each client is isolated** keeps each client's cache separate. Refer to
  [Prompt Cache Sharing](./explanation/prompt-cache-sharing.md) and
  [Set Prompt Cache Sharing for a Policy](./how-to-guides/set-prompt-cache-sharing.md) for more information.

- Mid-Task Model Switching moves the turns where a coding task struggles from an efficient model to a capable model. It
  is off by default. A platform administrator turns it on under **Settings** > **Request handling** > **Mid-Task Model
  Switching**. The administrator then picks the two models on a client's **Routing** tab. Refer to
  [Mid-Task Model Switching](./explanation/mid-task-model-switching.md) and
  [Set Up Mid-Task Model Switching](./how-to-guides/set-up-mid-task-model-switching.md) for more information.

- Users can now sign in through their organization's identity provider, such as Okta or Auth0. A platform administrator
  adds the provider in the Keycloak instance that ships with the appliance. Each person joins the appliance groups whose
  names match the groups that the provider sends. Local accounts keep working. Refer to
  [Add an External Identity Provider](./how-to-guides/add-an-external-identity-provider.md) for more information.

- A model on an external inference endpoint can now read client images for a text-only model on the appliance. With an
  external reader, you do not need a vision model on the appliance. The images leave the appliance, so the console asks
  you to confirm this choice. Each read counts as the client's external inferencing spend. Refer to
  [Read Images with an External Model](./how-to-guides/read-images-with-an-external-model.md) for more information.

- You can now set a system prompt for all models or for one model. The console calls it an instruction. By default, the
  appliance adds the instruction only to a request that has no system prompt. With **Apply to every turn** on, the
  appliance also adds it after a client's own system prompt. Refer to
  [Set a System Prompt](./how-to-guides/set-a-system-prompt.md) for more information.

- A platform administrator can now add up to 5,000 users at once with the bulk import API. Each row needs an email and a
  temporary password. A row can also give the user's name, groups, and roles. Refer to
  [Import Users in Bulk](./how-to-guides/import-users-in-bulk.md) for more information.

### Improvements {#improvements-1-3-0}

- The **Settings** page is now a menu of sections in three groups, **External access**, **Request handling**, and
  **Model Management**. The menu replaces the **Configurations** and **Pricing** tabs and the **Integrations** page. For
  example, you now register external inference endpoints under **Settings** > **External access** > **Ext. Inference
  Endpoints**. You change model rates under **Settings** > **Model Management** > **Model Pricing**. Refer to
  [Register an External Inference Endpoint](./how-to-guides/register-an-external-inference-endpoint.md) and
  [Usage Pricing](./explanation/usage-pricing.md) for more information.

- The **Access & Policy** page is now two pages on the left main menu, **Access Management** and **Users**. **Access
  Management** holds the **Workspaces**, **Clients**, **Policies**, and **Roles** tabs. **Users** holds the **Users**
  and **Groups** tabs. Refer to
  [Access Management Reference](./reference/access-and-policy-reference.md#tab-bar-and-workspace-drop-down-menu) for
  more information.

### Bug Fixes {#bug-fixes-1-3-0}

- When a request meant for an external inference endpoint goes to a text-only model on the appliance instead, the
  appliance now reads the request's images first. Before this fix, the images reached the model unread. Refer to
  [How an Image Request Is Handled](./explanation/vision-preprocessing.md#how-an-image-request-is-handled) for more
  information.

### Upgrade {#upgrade-1-3-0}

To upgrade a running 1.2 appliance to 1.3.0, refer to [Upgrade the Platform](./how-to-guides/upgrade-the-platform.md).
An upgrade from version 1.2 has the following effects.

- In version 1.2, every client had its own prompt cache, and policies had no cache sharing field. After an upgrade to
  version 1.3.0, every existing policy uses **Share within the workspace**, with no action from an administrator.
  Clients in the same workspace start to share the prompt cache, and the
  [timing side channel](./explanation/prompt-cache-sharing.md#the-timing-side-channel) opens between them. To keep the
  version 1.2 behavior, set each policy to **Each client is isolated** right after the upgrade completes. Refer to
  [Set Prompt Cache Sharing for a Policy](./how-to-guides/set-prompt-cache-sharing.md) for more information.

- An upgraded appliance keeps its local reader for vision preprocessing. Client images leave the appliance only after a
  platform administrator chooses an external reader and confirms the choice. Refer to
  [Read Images with an External Model](./how-to-guides/read-images-with-an-external-model.md) for more information.

- An upgrade from version 1.2 can run out of disk space after you upload the content bundle. To prevent this, complete
  the disk space workaround before you upload the bundle. Refer to
  [Upgrade from Version 1.2 to 1.3.0 Can Run Out of Disk Space](./reference/known-issues.md#upgrade-from-version-12-to-130-can-run-out-of-disk-space)
  for more information.

## Version 1.2.1 - October 30, 2026 {#version-1-2-1}

PaletteAI Inference Launchpad 1.2.1 is a patch release that fixes a security issue.

### Security Notices {#security-notices-1-2-1}

<!-- vale Vale.Spelling = NO -->

- Applied fixes for CVE-2026-111943, the eMudhra certificate authority compromise. Refer to
  [Security Advisory 024](/security-bulletins/security-advisories/#security-advisory-024---emudhra-certificate-authority-compromise-tls-trust-store-exposure)
  for more information about the vulnerability.

<!-- vale Vale.Spelling = YES -->

### Upgrade {#upgrade-1-2-1}

To upgrade a running 1.2.0 appliance to 1.2.1, refer to [Upgrade the Platform](./how-to-guides/upgrade-the-platform.md).

## Version 1.2.0 - October 21, 2026 {#version-1-2-0}

PaletteAI Inference Launchpad 1.2.0 improves how teams share one appliance. Each team gets a workspace with its own
policy. Models can share a GPU. Semantic routing rules now live in policies. Certified models ship as model recipes.

### New Features

- You can now manage access from the **Access & Policy** page. A platform administrator creates a workspace for each
  team. Each workspace follows a policy. People and groups get a role in a workspace. Refer to
  [Clients and Quotas](./explanation/clients-and-quotas.md#workspaces-and-access),
  [Create a Workspace](./how-to-guides/create-a-workspace.md),
  [Manage Workspace Members](./how-to-guides/manage-workspace-members.md),
  [Manage Users](./how-to-guides/manage-users.md), [Manage Groups](./how-to-guides/manage-groups.md), and
  [Access and Policy Reference](./reference/access-and-policy-reference.md) for more information.

- Models can now share a GPU. Each model in a GPU sharing group reserves part of the GPU memory. The **Deploy Model**
  wizard has three steps, **Model and placement**, **Serving**, and **GPU sharing**. The **Shared GPU memory** panel
  shows each model's share. You can also change the share of a running model. Refer to
  [GPU Sharing](./explanation/gpu-sharing.md),
  [Share a GPU Between Models](./how-to-guides/share-a-gpu-between-models.md), and
  [Deploy a Model](./how-to-guides/deploy-a-model.md) for more information.

- You now set semantic routing rules in a workspace policy. Each client can override them. The appliance-wide **Semantic
  routing** card is gone. The semantic router uses six categories and two complexity bands. Each rule also sets a
  reasoning depth. The semantic router runs on the appliance's GPUs and is on by default. Refer to
  [Routing Behavior](./explanation/routing-behavior.md),
  [Configure Semantic Routing](./how-to-guides/configure-semantic-routing.md), and
  [Semantic Routing Reference](./reference/semantic-routing-reference.md) for more information.

- The semantic router guard adds two checks. One refuses prompt attacks, such as jailbreak attempts. The other scans
  prompts for personal data before a request leaves the appliance. Both checks are on by default. Refer to
  [Semantic Router Guard](./explanation/semantic-router-guard.md) for more information.

- Decision recording saves one row for each request that the semantic router classifies. Use it to tune your routing
  rules. You turn it on per policy and can exclude clients. Refer to
  [Decision Recording](./explanation/routing-behavior.md#decision-recording) and
  [Configure Semantic Routing](./how-to-guides/configure-semantic-routing.md#turn-on-decision-recording-for-a-policy)
  for more information.

- Certified models now ship as model recipes. A recipe holds the model metadata file and the inference engine image. It
  does not hold the model weights. Use the new `--model-recipe` flag to download and upload a recipe. The `--metadata`
  flag still works. Refer to [Model Recipes](./explanation/model-recipes.md) and
  [Upload a Model](./how-to-guides/upload-a-model.md) for more information.

- GLM 5.3 is now a certified model.

<!-- vale Vale.Spelling = NO -->

- A new **Vision preprocessing** card reports the images extracted, the extractions that failed, and the turns over the
  image cap. The card counts each image against the client that sent the turn, so inside a workspace, the card shows
  only that workspace's figures. The card appears after a vision model first answers. Refer to
  [Vision Preprocessing](./explanation/vision-preprocessing.md) for more information.

<!-- vale Vale.Spelling = YES -->

### Improvements

- Estimated cost now prices cached prompt tokens at a lower **Cache read** rate. You can change each rate under
  **Settings** > **Pricing**. Refer to [Usage Pricing](./explanation/usage-pricing.md) for more information.

  Expect a lower estimated cost on cache-heavy traffic, such as coding agents. One test workload measured about six
  times lower. This is not a metering error. Earlier releases priced cached tokens at the full input rate.

- The **Estimated savings** card compares your traffic against Anthropic Claude Opus 4.8 and OpenAI GPT-5. It now prices
  cached tokens at their cache rates. Savings on cache-heavy traffic are no longer overstated. Refer to
  [Estimated Savings](./explanation/estimated-savings.md) for more information.

- You now set up external inference endpoints only under **Integrations**. A policy or a client selects an endpoint that
  already exists. It can also override the endpoint's key. Requests no longer fall back to a local model without notice.
  External model targets appear as `<endpoint> / <model>` on every screen. Refer to
  [External Inferencing](./explanation/frontier-providers.md),
  [Register an External Inference Endpoint](./how-to-guides/register-an-external-inference-endpoint.md), and
  [Manage a Client's Model Access](./how-to-guides/manage-client-model-access.md#allow-a-client-to-reach-external-models)
  for more information.

- A new reference page lists the open source components that ship under GNU licenses. Refer to
  [Open Source Licenses](./reference/oss-licenses.md) for more information.

### Security Notices

- The password reset flow no longer allows an account takeover (CVE-2026-18963).

- Image URL fetching no longer allows server-side request forgery.

- The embedding and classification endpoints now require authentication.

- Integration probes can no longer scan internal cluster addresses.

- The console now hides and protects the appliance's own identity groups.

### Breaking Changes

- Version 1.2.0 supports new installations only. You cannot upgrade an appliance from 1.1.5 to 1.2.0. Refer to
  [Install the Appliance](./how-to-guides/install-the-appliance.md) for more information.

## Version 1.1.3 - August 28, 2026 {#version-1-1-3}

PaletteAI Inference Launchpad 1.1.3 broadens what a single appliance can serve. Operators pick where each model runs and
let a semantic router pick which model handles each request. The appliance now takes image inputs, bursts to external
endpoints, and accepts models outside the certified catalog. Day-two operations gain in-place model replacement, and
1.1.3 ships the appliance's first security hardening pass.

### New Features

- **Node-targeted model deployment.** You can now select which nodes a model runs on when deploying to a multi-node
  cluster. Engines are created only on selected nodes, and unselected nodes receive none. Refer to
  [Deploy a Model](./how-to-guides/deploy-a-model.md) for more information.

- **Bring Your Own Model (BYOM).** You can now deploy models that are not part of the certified model catalog. Models
  deployed through the BYOM workflow serve inference requests the same way certified models do, but are not covered by
  Spectro Cloud's certification guarantees. Refer to [Bring Your Own Model](./how-to-guides/bring-your-own-model.md) for
  more information.

- **Vision preprocessing for text-only models.** You can now colocate a vision sidecar model on the same GPUs as a
  text-only flagship using time-slicing. When a request contains an image, the gateway routes it to the vision model,
  which returns a text description that replaces the image before the flagship processes it. Refer to
  [Vision Preprocessing](./explanation/vision-preprocessing.md) and
  [Enable Vision Preprocessing](./how-to-guides/enable-vision-preprocessing.md) for more information.

- **Register an external inference endpoint.** You can now register any OpenAI-compatible inference host as a box-wide
  egress target, then authorize each client and cap its daily spend. Traffic to a registered endpoint is metered as
  egress. Refer to [Register an External Inference Endpoint](./how-to-guides/register-an-external-inference-endpoint.md)
  for more information.

<!-- vale off -->

- **Semantic routing.** The appliance now routes every request through an on-box semantic router that picks a model from
  a category, **Coding** or **Everything else**, and a complexity band, **Simple** or **Complex**. The Tier map and the
  **Semantic routing** card remain separate controls in the console, and both accept per-client overrides. Refer to
  [Routing Behavior](./explanation/routing-behavior.md) and
  [Configure Semantic Routing](./how-to-guides/configure-semantic-routing.md) for more information.

<!-- vale on -->

- **Typed editor for JSON-valued engine arguments.** When an engine argument's value is a JSON document, the **Deploy
  model** panel now shows a typed editor with live validation, per-field type badges, byte sizes in readable units, and
  a one-select fix when a value is a quoted boolean or a quoted number. KV cache offloading is the first engine argument
  that uses this editor. Refer to
  [Review or Change an Engine Argument That Uses JSON](./how-to-guides/deploy-a-model.md#review-or-change-an-engine-argument-that-uses-json)
  for more information.

### Improvements

- **Model upgrade through replacement.** You can now upgrade a deployed model's weights or swap it for a different model
  version without a full redeployment. The platform deploys the new model first, waits for it to reach a ready state,
  and then removes the old model. Refer to [Replace a Model](./how-to-guides/replace-a-model.md) for more information.

- **Enhanced usage reporting and export.** The **Usage** view now supports flexible date filtering and CSV export for
  token consumption, cost, and client-level breakdowns. Refer to [View Token Usage](./how-to-guides/view-token-usage.md)
  and [View Client Usage](./how-to-guides/view-client-usage.md) for more information.

- **Security hardening.** This release addresses findings from a full security scan covering the operating system,
  Kubernetes, Dynamic Application Security Testing (DAST), Static Application Security Testing (SAST), penetration
  testing, and the Software Bill of Materials.

### Upgrade

To upgrade a running appliance to 1.1.3, refer to [Upgrade the Platform](./how-to-guides/upgrade-the-platform.md).

## Version 1.0.0 - July 21, 2026 {#version-1-0-0}

PaletteAI Inference Launchpad 1.0.0 is the first release. It is a standalone, turnkey AI appliance that turns your own
hardware into a private AI platform: boot a single image, load a model, and serve large language models (LLMs) in your
own environment, with no cloud dependency and no Palette or PaletteAI license required. Because inference runs on the
appliance, your data stays in your environment and per-token API costs become a fixed infrastructure cost. For a
conceptual introduction, refer to [What is PaletteAI Inference Launchpad?](./paletteai-inference-launchpad.md).

### Features

- Ships as a single bootable appliance with a pre-integrated stack: an immutable [Kairos](https://kairos.io) operating
  system on Ubuntu 24.04, Kubernetes, vLLM, intelligent request routing, and platform services for authentication,
  Role-Based Access Control (RBAC), monitoring, and observability. Refer to
  [Architecture](./explanation/architecture.md) for more information.

- Operates fully airgapped, with no outbound internet access required during installation or day-two operation.

- Installs from bare hardware to a running console from a Linux administrative workstation, using an interactive
  installer and a guided cluster wizard in the node Local UI. This release is tuned for a single-node topology. Refer to
  [Install the Appliance](./how-to-guides/install-the-appliance.md) for more information.

- Upgrades the platform from Local UI by uploading a newer content bundle from Artifact Studio and applying **Update**
  on the cluster configuration page. Refer to [Upgrade the Platform](./how-to-guides/upgrade-the-platform.md) for more
  information.

- Runs on a single high-density GPU server with NVIDIA or AMD GPUs, NVMe storage, and bonded NICs, sized to the target
  model from a baseline of 4 GPUs. Refer to [Suggested Hardware](./reference/hardware-requirements.md) for more
  information.

- Certifies a focused set of LLMs for coding-assistant use, GLM 5.2, DeepSeek v4 Pro, Kimi 2.7, and Gemma 4, and lets
  you bring your own model if it fits the available GPU memory. Refer to
  [Certified Models by Hardware](./reference/certified-models-by-hardware.md),
  [Model Certification](./explanation/model-certification.md), and
  [Bring Your Own Model](./how-to-guides/bring-your-own-model.md) for more information.

- Uploads models from the administrative workstation with the Palette CLI, which verifies checksums and supports
  resumable transfers. Refer to [Upload a Model](./how-to-guides/upload-a-model.md) for more information.

- Deploys a model to the cluster after a guarded preview, gate, provision, and smoke-test sequence. Refer to
  [Deploy a Model](./how-to-guides/deploy-a-model.md) for more information.

- Replaces a serving model by removing it from a node and then deploying a newer version or a different model. Refer to
  [Replace a Model](./how-to-guides/replace-a-model.md) for more information.

- Exposes each model as an OpenAI-compatible endpoint served by vLLM, the only supported engine kind, selected
  automatically or pinned per model. Refer to [Inference Engines](./explanation/inference-engines.md) for more
  information.

- Serves many clients from one appliance, each identified by API tokens prefixed `lpai_`. Refer to
  [Clients and Quotas](./explanation/clients-and-quotas.md) and [Create a Client](./how-to-guides/create-a-client.md)
  for more information.

- Enforces per-client quotas across requests, tokens, and cost over hour and day windows, and returns HTTP `429` when a
  limit is reached. Existing per-second and per-minute limits remain enforced. Refer to
  [Manage Client Quotas](./how-to-guides/manage-client-quotas.md) for more information.

- Grants every client access to all local models, and can burst to external frontier models. Refer to
  [Manage Client Model Access](./how-to-guides/manage-client-model-access.md) for more information.

- Reports quota utilization and historical consumption on the **Usage** page, including a **Quota Usage** tab, 24-hour,
  7-day, and 30-day data windows, and per-model and per-client breakdowns. Lets you raise a ceiling without zeroing
  usage, and revoke a token or delete a client at any time. Refer to
  [View Token Usage](./how-to-guides/view-token-usage.md), [View Client Usage](./how-to-guides/view-client-usage.md),
  and [Revoke or Delete a Client](./how-to-guides/revoke-or-delete-a-client.md) for more information.

- Computes estimated savings by comparing locally served token volume against a configurable frontier provider reference
  rate.

- Connects AI coding assistants directly to the appliance with ready-to-paste console snippets: Claude Code, Cursor,
  OpenAI Codex, and OpenCode. Refer to [Claude Code](./how-to-guides/use-claude-code.md),
  [Cursor](./how-to-guides/use-cursor.md), [OpenAI Codex](./how-to-guides/use-codex.md), and
  [OpenCode](./how-to-guides/use-opencode.md) for more information.

### Known Issues

- On some HPE servers, for example the DL380a Gen11, the GPUs do not enumerate on the PCI bus. Add `pci=realloc=off` to
  the GRUB kernel command line as a workaround. Refer to [Known Issues](./reference/known-issues.md) for the full
  procedure.

- Cursor routes only some request types to the appliance. Only Ask mode (chat) reaches a custom endpoint. Agent, Edit,
  and Tab remain locked to Cursor's own models. This is a limitation of the tool's bring-your-own-key support, not of
  the appliance. Refer to [Use Cursor](./how-to-guides/use-cursor.md) for more information.

- On Windows, model transfers require extra setup. The `palette content model download` and
  `palette content model upload` commands stream artifacts over `rsync` and SSH, so they need `rsync` 3.2.3 or later and
  OpenSSH 8.4 or later, which Windows does not ship by default. On Windows, only SSH key authentication works, because
  `--ssh-password` is supported on Unix administrative workstations only. Use a Linux administrative workstation for
  model transfers. Refer to [Model Upload Reference](./reference/model-upload-reference.md) for more information.
