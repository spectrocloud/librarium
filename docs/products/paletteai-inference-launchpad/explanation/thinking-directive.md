---
sidebar_label: "Reasoning Depth"
title: "Reasoning Depth"
description:
  "How the reasoning depth of a routing rule trades speed and cost against thoroughness, why the console offers only the
  depths each model supports, and the shared output allowance that reasoning and answer tokens draw from."
hide_table_of_contents: false
sidebar_position: 8
tags: ["paletteai-inference-launchpad", "routing", "tier-map", "thinking", "explanation"]
keywords: ["launchpad", "ai", "thinking", "reasoning", "reasoning depth", "tier map"]
---

Reasoning is a hidden step that a reasoning model runs before it writes the visible answer. The reasoning depth sets how
much the model reasons in that step. You set it in the **Thinking** column when you edit the routing for a policy or for
a client. Each [Tier map](../reference/glossary.md#tier-map) row that names a model, each semantic routing rule, and
each model of a Mid-Task Model Switching pair has its own depth. Different rows and rules on the same appliance can
reason to different depths.

A Tier map row that hands its alias to the semantic routing rules or to Mid-Task Model Switching has no depth of its
own. The rule or the model that answers the request sets the depth.

To set the depth, refer to [Set the Reasoning Level](../how-to-guides/set-tier-thinking.md). For each depth, refer to
[Reasoning Depths](../reference/thinking-modes.md).

## Speed and Cost against Thoroughness

Reasoning depth trades speed and cost against thoroughness. A lower depth answers faster and uses fewer tokens. A higher
depth lets the model think more. More thinking helps on hard tasks. Pick the lowest depth that still solves the task.

For example, a coding agent that answers quick questions most of the time works well at a low depth. A low depth keeps
its answers fast and cheap. A hard debugging task through the same client can need a higher depth. Set that depth on the
Tier map row or the semantic routing rule that answers the task. In a Mid-Task Model Switching pair, set it on the
capable model.

## Depths That Each Model Supports

Each model supports its own set of depths. The model's own capability is the only source of the depths that the console
offers. The **Thinking** column lists only the depths of the row's model, with the model's default selected.

A reasoning model that does not declare its depths is an exception. The console offers the full list of depths for that
model instead. If that model is a [local model](../reference/glossary.md#local-model), the appliance does not apply the
depth that you select.

If a model offers no reasoning choices, the **Thinking** column shows `Not supported by this model` instead of a depth.
This is expected, and there is no depth to set.

When you choose a different model on a Tier map row or in a Mid-Task Model Switching pair, the console checks the depth
again. If the new model does not support that depth, the console selects the new model's default.

A semantic routing rule keeps its depth when you choose a different model for it. If the rule's depth is **effort** with
a level that the new model does not offer, the **Thinking** column shows a warning. For a local model that declares its
depths, the appliance refuses requests at that level.

## Shared Output Allowance

Reasoning tokens and the visible answer draw from a single output-token allowance per request. A high depth can use the
whole allowance during the hidden step. The answer then has no tokens left, so the reply is empty. The reasoning tokens
are still charged.

The appliance raises the output allowance when reasoning is on, which makes the empty-reply case rare in practice. A
client that sets a small output-token limit on its own request still has this risk.

:::warning

If a client sets a small output-token limit on a request that reaches a row or a rule set to a high depth, the reply can
be empty. Charge for the reasoning tokens still applies.

:::
