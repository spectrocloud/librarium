---
sidebar_label: "Set the Estimated Savings Cache Read Share"
title: "Set the Estimated Savings Cache Read Share"
description:
  "Step-by-step guidance for platform administrators on how to set the cache read share that the estimated savings
  assume for the frontier model on a PaletteAI Inference Launchpad appliance, and how to return to the measured share."
hide_table_of_contents: false
sidebar_position: 7.5
tags: ["paletteai-inference-launchpad", "settings", "usage", "savings", "how-to"]
keywords:
  [
    "launchpad",
    "ai",
    "estimated savings",
    "cache read share",
    "assumed cache read share",
    "model pricing",
    "frontier model",
    "settings",
  ]
---

Set the cache read share that the estimated savings assume, or return to the measured share. To learn how the share
changes the savings, refer to
[Frontier Cache Read Share](../explanation/estimated-savings.md#frontier-cache-read-share).

## Prerequisites

- A running PaletteAI Inference Launchpad appliance, with the console reachable.

- Console access as a person who holds the **Platform administrator** role.

## Set an Assumed Share

1. From the left main menu, select **Settings**.

2. On the **Settings** menu, under **Model Management**, select **Model Pricing**.

3. In the **Estimated savings** section, turn on the **Use an assumed cache read share** toggle. The **Assumed cache
   read share (%)** field starts at 95.

4. In the **Assumed cache read share (%)** field, enter a share from 0 to 100. Base the share on your frontier provider
   bill.

5. Select **Save**. The **Change the savings assumption** dialog opens.

6. Review the change summary, and then select **Apply**.

## Return to the Measured Share

1. From the left main menu, select **Settings**.

2. On the **Settings** menu, under **Model Management**, select **Model Pricing**.

3. In the **Estimated savings** section, turn off the **Use an assumed cache read share** toggle.

4. Select **Save**. The **Change the savings assumption** dialog opens.

5. Review the change summary, and then select **Apply**.

## Verify the Share

1. From the left main menu, select **Overview**.

2. On the **Estimated savings** card, read the line beneath the figures. With an assumed share, it reads, for example,
   `Frontier cache reads: 95% assumed.` With the measured share, it reads, for example,
   `Frontier cache reads: measured 60%.` If the line adds a sentence about a lower bound, refer to
   [Lower Bound Figures](../explanation/estimated-savings.md#lower-bound-figures).

## Next Steps

- To read the savings for each client, refer to [View Client Usage](./view-client-usage.md#view-usage-by-client).
