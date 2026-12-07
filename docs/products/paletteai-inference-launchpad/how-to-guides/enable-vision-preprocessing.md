---
sidebar_label: "Enable Vision Preprocessing"
title: "Enable Vision Preprocessing"
description:
  "Step-by-step guidance for platform administrators on how to deploy a vision model alongside a text-only model and
  enable multimodal preprocessing so that image requests are answered on the appliance."
hide_table_of_contents: false
sidebar_position: 2.3
tags: ["paletteai-inference-launchpad", "models", "vision", "how-to"]
keywords: ["launchpad", "ai", "vision", "multimodal", "preprocessing", "images", "screenshots", "Qwen", "GLM"]
---

This guide explains how to enable vision preprocessing on a running PaletteAI Inference Launchpad appliance. After you
finish, a text-only model such as GLM 5.3 can answer questions about screenshots and other images. For what the feature
does and what clients receive, refer to [Vision Preprocessing](../explanation/vision-preprocessing.md). To have a model
on an external inference endpoint read the images instead, refer to
[Read Images with an External Model](./read-images-with-an-external-model.md).

## Prerequisites

- A running PaletteAI Inference Launchpad appliance, with the console reachable.

- Console access as a person who holds the **Platform administrator** role.

- A text-only model in the appliance catalog, ready to deploy. GLM 5.2 is the validated text model for this path. To
  place a model in the catalog, refer to [Upload a Model](./upload-a-model.md). To deploy it, refer to
  [Deploy a Model](./deploy-a-model.md).

- A vision model in the appliance catalog. Qwen 3.5 9B multimodal is the validated vision model for this path.

- Hardware that can run both models on the same node. Spectro Cloud has validated GLM 5.2 with Qwen 3.5 9B multimodal on
  **8 x MI325X, 8 x B200, and 8 x H200**. For certified text models by GPU, refer to
  [Certified Models by Hardware](../reference/certified-models-by-hardware.md).

- The catalog entries `glm-5.2-shared-with-vision` (text half) and `qwen-3.5-9B-vision` (vision half). You deploy these
  two entries in [Deploy Both Models](#deploy-both-models). Do not edit their settings by hand. For the per-GPU-family
  variants that each entry carries, refer to
  [Certified Models by Hardware](../reference/certified-models-by-hardware.md#vision-models).

- An appliance that runs no text-mode model, such as `glm-5.3`. For how a model's catalog entry decides its mode, refer
  to [One Mode per Appliance](../explanation/routing-behavior.md#one-mode-per-appliance).

## Deploy Both Models

Deploy the text model first, and then deploy the vision model. For the validated pairing, choose
`glm-5.2-shared-with-vision` as the text half and `qwen-3.5-9B-vision` as the vision half.

1. From the left main menu, select **Cluster**.

2. If the text model is not already serving, select **Deploy Model**, choose the text model, and complete the deploy
   flow with **GPU sharing** turned on. Refer to [Share a GPU Between Models](./share-a-gpu-between-models.md).

3. Wait until the text model health reads `N/N healthy` and its state reaches `ready` or `serving`. Do not cancel the
   deployment while the text model starts. The appliance waits up to the model's startup timeout, 30 minutes by default,
   for the model to report healthy.

4. Select **Deploy Model** again, choose the vision model, and complete the deploy flow with **GPU sharing** turned on.

5. Wait until the vision model also reaches `ready` or `serving`. On validated hardware, the vision model starts in
   under 2 minutes.

If the deploy panel reports that no node has enough free GPUs, free some GPU capacity, choose a smaller vision model, or
[contact Spectro Cloud](https://www.spectrocloud.com/contact) to confirm a supported pairing for your hardware.

## Enable Multimodal Preprocessing

1. From the left main menu, select **Settings**.

2. On the **Settings** menu, under **Model Management**, select **Multimodal Preprocessing**.

3. Turn on **Enable vision preprocessing**. If the switch is unavailable, confirm that the vision model is deployed.

4. Under **Reader**, select **Local model**.

5. Open the **Vision engine** drop-down menu and select the engine that serves the vision model. If no engine is listed,
   confirm that the vision model is serving.

6. Open the **Vision model** drop-down menu and select the vision model.

7. Leave **Max images per request** at `8`, or enter a different per-turn cap.

8. Select **Apply**.

## Verify Image Requests

Confirm that an image sent to the text model comes back with a correct answer. You can use a coding assistant that is
already pointed at the appliance.

1. Connect Claude Code, or another supported coding assistant, to the appliance. Refer to
   [Use Claude Code](./use-claude-code.md).

2. Start a session that uses the text model, not the vision model.

3. Paste a simple image, such as a solid-color PNG, or attach a screenshot, and ask a direct question about it. For
   example, ask what color the image is, or what a labeled value in the screenshot reads.

4. Confirm the reply matches the image. A solid red image should be answered as red. A screenshot question should quote
   or describe what is visible.

5. Send a follow-up that contains only text and no image. Confirm that you still get a normal reply.

6. From the left main menu, select **Overview**.

7. Confirm that the page shows a **Vision preprocessing** card.

:::tip

If a short test question comes back with no visible answer, raise the output token limit and try again.

:::

## Turn Off Vision Preprocessing

1. From the left main menu, select **Settings**.

2. On the **Settings** menu, under **Model Management**, select **Multimodal Preprocessing**.

3. Turn off **Enable vision preprocessing**.

4. Select **Apply**.

Image requests then fail until you turn vision preprocessing on again. Text-only requests continue to work.

## Operational Caveats

- Keep coding-assistant routing on the text model, not the vision model. Refer to
  [Manage a Client's Model Access](./manage-client-model-access.md).

- Keep both the text model and the vision model serving.

- If a turn carries more images than **Max images per request** allows, ask about the extra images in a follow-up
  message.

- Do not treat the remaining memory on each shared GPU as spare capacity for another large model. For the per-GPU memory
  split, refer to [Certified Models by Hardware](../reference/certified-models-by-hardware.md#vision-models).

## Next Steps

- [Use Claude Code](./use-claude-code.md) to send screenshots from a coding assistant.
- [Use Cursor](./use-cursor.md), [Use OpenAI Codex](./use-codex.md), or [Use OpenCode](./use-opencode.md) for the other
  supported tools.
- [Vision Preprocessing](../explanation/vision-preprocessing.md) explains the request path and the image cap.
