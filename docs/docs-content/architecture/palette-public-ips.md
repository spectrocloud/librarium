---
sidebar_label: "IP Addresses"
title: "IP Addresses"
description: "Palette's public IP Addresses."
icon: ""
hide_table_of_contents: false
sidebar_position: 40
---

In this section, you can find the public IP addresses that support Spectro Cloud SaaS operations. These IP addresses are
essential to ensure seamless communication between your infrastructure and our platform.

## Outbound IP Addresses

Palette SaaS sends traffic to your environments from the following IP addresses, for example, when it connects to the
Kubernetes API server of one of your clusters. If your firewall restricts incoming traffic, allow these IP addresses so
that Palette can reach your infrastructure.

These IP addresses apply only to traffic from Palette to your environments. For traffic from your environments to
Palette, allow the domains listed in [Palette Domains](#palette-domains).

| **IP Address** | **Region**      |
| -------------- | --------------- |
| 13.52.68.206   | South West U.S. |
| 18.144.153.171 | South West U.S. |
| 44.232.106.120 | North West U.S. |
| 44.233.247.65  | North West U.S. |
| 52.35.163.177  | North West U.S. |
| 54.208.1.133   | North East U.S. |
| 54.173.234.18  | North East U.S. |
| 34.197.200.30  | North East U.S. |

## Palette Domains

Palette uses the following domains for communication between the management platform and your workload clusters. This
traffic starts in your environment, so if your firewall restricts outgoing traffic, allow these domains.

:::warning

The IP addresses behind these domains are not fixed and can change without notice. Allow these domains by name, not by
IP address.

:::

| Domain                                       | Ports     |
| :------------------------------------------- | :-------- |
| 415789037893.dkr.ecr.us-east-1.amazonaws.com | 443       |
| 415789037893.dkr.ecr.us-west-2.amazonaws.com | 443       |
| api.spectrocloud.com                         | 443       |
| api1.spectrocloud.com                        | 443       |
| api2.spectrocloud.com                        | 443       |
| api3.spectrocloud.com                        | 443       |
| console.spectrocloud.com                     | 443       |
| edgegoldenimage-console.s3.amazonaws.com     | 443       |
| maasgoldenimage-console.s3.amazonaws.com     | 443       |
| message.spectrocloud.com                     | 443, 4222 |
| message1.spectrocloud.com                    | 443, 4222 |
| message2.spectrocloud.com                    | 443, 4222 |
| message3.spectrocloud.com                    | 443, 4222 |
| msg.spectrocloud.com                         | 443       |
| msg1.spectrocloud.com                        | 443       |
| msg2.spectrocloud.com                        | 443       |
| msg3.spectrocloud.com                        | 443       |
| proxy.console.spectrocloud.com               | 443       |
| registry.spectrocloud.com                    | 443       |
| registry1.spectrocloud.com                   | 443       |
| registry2.spectrocloud.com                   | 443       |
| registry3.spectrocloud.com                   | 443       |
| saas-repo.console.spectrocloud.com           | 443       |
| us-docker.pkg.dev                            | 443       |
| vmwaregoldenimage-console.s3.amazonaws.com   | 443       |
