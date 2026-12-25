---
sidebar_label: "Estimated Savings"
title: "Estimated Savings"
description:
  "An explanation of estimated savings in PaletteAI Inference Launchpad: how the appliance compares serving on the
  appliance with a frontier model, and where to find it."
hide_table_of_contents: false
sidebar_position: 2.6
tags: ["paletteai-inference-launchpad", "explanation", "usage", "savings", "cost"]
keywords:
  [
    "launchpad",
    "ai",
    "usage",
    "savings",
    "estimated savings",
    "comparison model",
    "frontier model",
    "cache read",
    "estimated cost",
  ]
---

PaletteAI Inference Launchpad estimates how much you save by serving inference on the appliance instead of sending the
same traffic to a frontier model. The estimate is a comparison, not money returned. This page explains how the appliance
calculates it and where to find it.

Estimated savings build on the estimated cost of each request, which depends on the four per-model rates and on how the
appliance prices cache reads. For those, refer to [Usage Pricing](./usage-pricing.md).

## How Estimated Savings Are Calculated

The comparison model is the model that the caller requested, so it can differ from one request to the next. A requested
model without rates of its own uses the rates of the most expensive model that its provider publishes. A request for
`auto` names no model to compare against, so it saves nothing.

The appliance reports the savings for four families of requested models. Claude covers Anthropic models, GPT covers
OpenAI models, Gemini covers Google Gemini models, and Rest covers every other model, including a model name that no
provider publishes.

For every request served on the appliance, the appliance prices the same token mix at the comparison model's rates,
using the same split between fresh and cached tokens that the meter uses.

```text
comparison estimate = fresh input tokens × comparison input rate
                    + cache-read tokens  × comparison cache-read rate
                    + output tokens      × comparison output rate

savings = comparison estimate − estimated cost on the appliance
```

The comparison cache-read rate is the comparison model's **Cache read** rate. At the provider list prices, that rate is
one tenth of the comparison model's input rate. Filling a cache costs nothing on the appliance, so the comparison has no
cache-write term for locally served traffic. The estimated cost on the appliance is the request's metered cost at the
hosted model's rates, or $0 for a response cache hit.

Estimated savings are never negative. A locally priced model whose rates exceed the comparison model's reports zero
savings, not a loss.

The comparison model's rates are the same provider list prices the appliance uses to price egress, so the savings
estimate and the estimated egress cost quote the same numbers. If an operator overrides the comparison model's rates
under **Settings** > **Model Management** > **Model Pricing**, the savings estimate uses the override.

## Example: Estimated Savings

This example uses the following illustrative rates for a request that asked for Claude Opus 4.8. These are example
rates, not current list prices.

- **Input:** $5.00 per 1 million tokens.
- **Cache read:** $0.50 per 1 million tokens.
- **Cache write:** $6.25 per 1 million tokens.

A locally served request sends a prompt of which the engine answers 400,000 tokens from cache and computes 500,000
fresh, with no output. To isolate the comparison, the example sets the request's estimated cost on the appliance to $0.

| **Step**                           | **Calculation**   | **Amount** |
| ---------------------------------- | ----------------- | ---------- |
| Fresh input at the input rate      | 500,000 × $5.00/M | $2.50      |
| Cache reads at the cache-read rate | 400,000 × $0.50/M | $0.20      |
| Comparison estimate                | $2.50 + $0.20     | $2.70      |
| Estimated savings                  | $2.70 − $0        | $2.70      |

The comparison has no cache-write term. The appliance never charges to fill its own cache, so the comparison does not
charge for it either, and the example's cache-write rate does not apply.

## Where to Find Your Savings

The **Estimated savings** card on the **Overview** page reports the **total saved** for the period selected on the page.
It also splits the total into four family figures, **saved vs Claude**, **saved vs GPT**, **saved vs Gemini**, and
**saved vs Rest**. A chart beside them plots one line per family across that period. The card does not appear when the
appliance served no requests in the period. The **Edit Model Pricing** option in the card's three-dot menu opens
**Settings** > **Model Management** > **Model Pricing**.

The **By Client** export on the **Usage** page also carries the four family figures and the total in its header. For the
export layout, refer to [Usage Metrics Reference](../reference/usage-metrics-reference.md#export-fields).

## Resources

- [Usage Pricing](./usage-pricing.md) explains what estimated cost is, the four per-model rates, and how cache reads are
  priced.

- [Usage Metrics Reference](../reference/usage-metrics-reference.md#export-fields) describes the savings amounts in the
  **By Client** export.

- [View Client Usage](../how-to-guides/view-client-usage.md) walks through reading usage for each client.

- [External Inferencing](./frontier-providers.md) explains how traffic reaches an external inference endpoint.
