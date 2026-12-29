---
sidebar_label: "Reasoning Depths"
title: "Reasoning Depths"
description:
  "Reference of the reasoning depths that the Thinking column offers for a Tier map row, a semantic routing rule, or a
  Mid-Task Model Switching model on a PaletteAI Inference Launchpad appliance, and what the column shows when there is
  no depth to set."
hide_table_of_contents: false
sidebar_position: 4.8
tags: ["paletteai-inference-launchpad", "routing", "tier-map", "thinking", "reference"]
keywords: ["launchpad", "ai", "thinking", "reasoning", "reasoning depth", "tier map"]
---

This reference lists the reasoning depths that the **Thinking** column offers for a Tier map row, a semantic routing
rule, or a Mid-Task Model Switching model on a PaletteAI Inference Launchpad appliance. For the concept behind the
depth, refer to [Reasoning Depth](../explanation/thinking-directive.md). For the steps to set it, refer to
[Set the Reasoning Level](../how-to-guides/set-tier-thinking.md).

## Depths

The set of depths is per model. The **Thinking** column lists only the depths that the row's model offers. For example,
a model can offer the **low**, **high**, and **max** levels, but not **medium**. When you select **effort**, the level
starts at the model's default.

| **Depth**                  | **What the model does**                            |
| -------------------------- | -------------------------------------------------- |
| **off**                    | Does not reason. It answers each request directly. |
| **on**                     | Reasons at the model's own default level.          |
| **effort** with **low**    | Reasons at the shallowest level.                   |
| **effort** with **medium** | Reasons deeper than at **low**.                    |
| **effort** with **high**   | Reasons deeper than at **medium**.                 |
| **effort** with **max**    | Reasons at the deepest level the model offers.     |

## Rows without a Depth to Set

| **What the Thinking column shows** | **When it appears**                                                                                                                                                                                                     |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Not supported by this model`      | The row's model offers no reasoning choices. This is expected.                                                                                                                                                          |
| No depth picker                    | The Tier map row's **Model** is **Use Semantic Router rules** or **Use Mid-Task Model Switching for routing**. The semantic routing rule or the Mid-Task Model Switching model that answers the request sets the depth. |
