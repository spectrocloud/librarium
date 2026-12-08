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
    "cache read share",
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

For every request served on the appliance, the appliance prices the same token mix at the comparison model's rates. By
default, it uses the same split between fresh and cached tokens that the meter uses. A platform administrator can set an
assumed cache read share instead. Refer to [Frontier Cache Read Share](#frontier-cache-read-share).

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

This example uses the following illustrative rates for the Opus 4.8 comparison. These are example rates, not current
list prices.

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

## Frontier Cache Read Share

The frontier cache read share is the share of each prompt that the frontier model would read from its cache. By default,
the appliance uses the measured share. It prices each request with the split between fresh and cached tokens that the
meter recorded for that request. When the share is measured, the line beneath the figures on the **Estimated savings**
card shows it. The measured share is the share of prompt tokens that the appliance answered from its own cache in the
selected period.

A frontier provider usually reads a much larger share of each prompt from its cache than the appliance does. When the
measured share is lower than the provider's share, the estimated savings are too high. To make the savings agree with
your provider bill, a platform administrator can set an assumed share from 0 to 100 percent. The default assumed share
is 95 percent. Refer to
[Set the Estimated Savings Cache Read Share](../how-to-guides/set-the-estimated-savings-cache-read-share.md).

An assumed share works as follows.

- One share applies to the whole appliance. It is not set per model, per model family, or per provider.

- The appliance prices the assumed share of each prompt at the comparison model's cache-read rate. It prices the rest of
  the prompt at the comparison model's input rate.

- Only the frontier model's prompt price changes. The estimated cost on the appliance, the output token price, and the
  per-model rates stay the same.

- The appliance re-prices the whole selected period from the requests it already served. This includes requests served
  before a platform administrator set the share.

- A higher share produces lower savings. More of each prompt is priced at the cheaper cache-read rate, so the frontier
  model would have cost less.

- Only a platform administrator can change the share. Other people who can view the savings can view the share but
  cannot change it.

### Lower Bound Figures

To apply an assumed share, the appliance re-prices each request from the frontier cost that it recorded for the request.
Some requests have no frontier cost recorded. The appliance cannot re-price these requests, so it counts no savings for
them. When the selected period includes such requests, the actual savings can be higher than the figure, so the figure
is a lower bound.

The console uses the same rule to mark a lower bound in three places.

| **Where**                                      | **What marks a lower bound**                                                                                                  |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Estimated savings** card on **Overview**     | The line beneath the figures adds `Some turns in this window have no frontier cost recorded, so the figure is a lower bound.` |
| **By Client** tab on **Usage**                 | An information mark beside the client's **Savings** figure. Hold the pointer over the mark to display the same sentence.      |
| **By Client** CSV and PDF exports on **Usage** | The **Savings note** column reads `lower bound` in the CSV and `Lower bound` in the PDF.                                      |

## Where to Find Your Savings

To view your savings, select **Overview** from the left main menu. The **Estimated savings** card reports the **total
saved** for the period selected on the page. It also splits the total into four family figures, **saved vs Claude**,
**saved vs GPT**, **saved vs Gemini**, and **saved vs Rest**. A chart beside them plots one line per family across that
period. A line beneath the figures names the cache read share that produced them, such as
`Frontier cache reads: 95% assumed.` or `Frontier cache reads: measured 60%.` The card does not appear when the
appliance served no requests in the period. The **Edit Model Pricing** option in the card's three-dot menu opens
**Settings** > **Model Management** > **Model Pricing**.

The **By Client** export on the **Usage** page also carries the four family figures and the total in its header. For the
export layout, refer to [Usage Metrics Reference](../reference/usage-metrics-reference.md#export-fields).

## Resources

- [Usage Pricing](./usage-pricing.md) explains what estimated cost is, the four per-model rates, and how cache reads are
  priced.

- [Set the Estimated Savings Cache Read Share](../how-to-guides/set-the-estimated-savings-cache-read-share.md) explains
  how to set the cache read share that the savings assume.

- [Usage Metrics Reference](../reference/usage-metrics-reference.md#export-fields) describes the savings amounts in the
  **By Client** export.

- [View Client Usage](../how-to-guides/view-client-usage.md) walks through reading usage for each client.

- [External Inferencing](./frontier-providers.md) explains how traffic reaches an external inference endpoint.
