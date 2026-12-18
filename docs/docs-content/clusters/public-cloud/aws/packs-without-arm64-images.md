---
sidebar_label: "Packs Without ARM64 Images"
title: "Packs Without ARM64 Images"
description: "Review the packs that provide AMD64 images only and do not run on clusters with ARM64 nodes."
hide_table_of_contents: false
tags: ["public cloud", "aws", "eks", "arm64", "packs"]
sidebar_position: 5
---

Palette supports AWS Graviton instance types for AWS IaaS and Amazon EKS clusters. Graviton instance types use the ARM64
architecture. To learn how ARM64 clusters work, refer to [ARM64 Instance Types](./architecture.md#arm64-instance-types).

A pack must provide ARM64 images to run on ARM64 nodes. The packs and versions in this reference provide AMD64 images
only, so their pods fail to start on ARM64 nodes. Review this list before you add a pack to the cluster profile of a
cluster that uses ARM64 instance types.

The following tables list the packs that provide AMD64 images only, organized by pack registry. The versions listed for
each pack are the versions that provide AMD64 images only. Other versions of the same pack might provide ARM64 images.

## Public Pack Registry

| **Pack**                      | **Pack Name**                 | **AMD64-Only Versions**                                                                              |
| ----------------------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------- |
| AMD GPU Operator              | `amd-gpu-operator-ai`         | 1.5.0, 1.5.1                                                                                         |
| AWS Application Load Balancer | `aws-alb`                     | 3.4.1                                                                                                |
| Amazon EFS                    | `aws-efs`                     | 2.3.0                                                                                                |
| Flannel                       | `cni-flannel`                 | 0.28.7                                                                                               |
| Amazon EFS                    | `csi-aws-efs`                 | 2.3.0                                                                                                |
| Portworx with Operator        | `csi-portworx-generic`        | 3.4.1, 3.4.1-rev1, 3.4.1-rev5, 3.6.0, 3.6.1, 3.6.1-rev1, 3.6.2, 3.6.2-rev1, 3.7.0, 3.7.0-rev1, 3.7.2 |
| Amazon EKS Pod Identity Agent | `eks-pod-identity-agent`      | 1.2.0                                                                                                |
| External Secrets Operator     | `external-secrets-operator`   | 2.6.0                                                                                                |
| Headlamp                      | `headlamp`                    | 0.42.0, 0.42.0-rev1                                                                                  |
| Istio                         | `istio`                       | 1.24.0-rev2                                                                                          |
| RKE2                          | `kubernetes-rke2`             | 1.30.12-rke2r1-build20250423, 1.31.8-rke2r1-build20250423, 1.32.4-rke2r1-build20250423               |
| Loki                          | `loki`                        | 3.6.7                                                                                                |
| NVIDIA GPU Operator           | `nvidia-gpu-operator-ai`      | 25.3.4, 25.10.0, 25.10.1, 26.3.3                                                                     |
| OpenObserve                   | `openobserve`                 | 0.60.3, 0.60.3-rev1, 0.70.1, 0.70.3                                                                  |
| OpenTelemetry                 | `opentelemetry`               | 0.145.0, 0.148.0                                                                                     |
| Portworx with Operator        | `portworx-add-on`             | 3.4.1, 3.4.1-rev1, 3.6.0, 3.6.1, 3.6.1-rev1, 3.6.2, 3.6.2-rev1, 3.7.0, 3.7.0-rev1, 3.7.2             |
| Prometheus Agent              | `prometheus-agent`            | 29.17.0                                                                                              |
| Prometheus - Grafana          | `prometheus-operator`         | 75.9.0, 87.12.1                                                                                      |
| Spectro Cluster Metrics       | `spectro-cluster-metrics`     | 4.4.0-rev1                                                                                           |
| HyperShift Operator           | `spectro-hypershift-operator` | 4.19.0, 4.19.0-rev1, 4.20.0, 4.20.0-rev1                                                             |
| Traefik                       | `traefik`                     | 36.3.0                                                                                               |

## FIPS Registry

| **Pack**                          | **Pack Name**         | **AMD64-Only Versions**                                                                |
| --------------------------------- | --------------------- | -------------------------------------------------------------------------------------- |
| Amazon EBS CSI                    | `csi-aws-ebs`         | 1.43.0, 1.46.0, 1.51.0, 1.55.0, 1.57.1, 1.58.0                                         |
| Falco                             | `falco`               | 6.3.0                                                                                  |
| Flux2                             | `flux-cd`             | 2.17.0                                                                                 |
| Headlamp                          | `headlamp`            | 0.42.0, 0.42.0-rev1, 0.45.0                                                            |
| Karpenter                         | `karpenter`           | 1.6.2                                                                                  |
| Palette eXtended Kubernetes (PXK) | `kubernetes`          | 1.30.12, 1.31.8, 1.32.4                                                                |
| RKE2                              | `kubernetes-rke2`     | 1.30.12-rke2r1-build20250423, 1.31.8-rke2r1-build20250423, 1.32.4-rke2r1-build20250423 |
| Prometheus - Grafana              | `prometheus-operator` | 87.10.1-shi                                                                            |
| Spectro Proxy                     | `spectro-proxy`       | 1.5.6                                                                                  |

:::info

To learn about the other ARM64 limitations, refer to [ARM64 Limitations](./architecture.md#arm64-limitations).

:::
