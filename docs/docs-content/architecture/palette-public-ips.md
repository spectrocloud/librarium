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

Palette SaaS uses the following IP addresses as the source of the traffic that it sends to your environments. If your
firewall restricts incoming traffic, allow these IP addresses so that Palette can reach your infrastructure.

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

## API IP Addresses

DNS routes requests for `api.spectrocloud.com` to one of the following regional endpoints. If your firewall cannot allow
traffic by domain, allow every IP address in the following table so that traffic from your environment can reach the
Palette API.

:::warning

These IP addresses belong to AWS load balancers, and AWS can change them without notice. If your firewall supports
domain-based rules, allow the domains listed in [Palette Domains](#palette-domains) instead.

:::

| **IP Address** | **Region**      | **Endpoint**            |
| -------------- | --------------- | ----------------------- |
| 100.48.167.31  | North East U.S. | `api1.spectrocloud.com` |
| 100.51.122.248 | North East U.S. | `api1.spectrocloud.com` |
| 107.20.107.168 | North East U.S. | `api1.spectrocloud.com` |
| 13.52.4.242    | South West U.S. | `api2.spectrocloud.com` |
| 52.53.66.131   | South West U.S. | `api2.spectrocloud.com` |
| 52.36.127.104  | North West U.S. | `api3.spectrocloud.com` |
| 52.43.138.216  | North West U.S. | `api3.spectrocloud.com` |
| 52.88.148.205  | North West U.S. | `api3.spectrocloud.com` |

## Palette Domains

Palette uses the following domains for communication between the management platform and the workload cluster.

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
