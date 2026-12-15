---
sidebar_label: "Infrastructure"
title: "Infrastructure"
description: "Manage the networking, storage, and namespaces that back virtual machines on PaletteAI VM Launchpad."
hide_table_of_contents: false
sidebar_position: 4
tags: ["vmo", "vm launchpad", "infrastructure", "networking", "storage", "namespaces"]
---

Use the **Infrastructure** section of Virtual Machine Orchestrator (VMO) to manage the foundational platform resources
that VMs depend on, such as the networks they attach to, the storage that backs their disks, and the namespaces that VMs
run in. VMO surfaces these Kubernetes constructs through dedicated UI workflows, while preserving direct access to the
underlying resources when you need advanced configuration.

Configure these resources before or while creating VMs. The VM creation wizard draws on the network attachment
definitions, StorageClasses, and namespaces you define here.

## Infrastructure Resources

| **Resource**                                              | **Description**                                                                                                                                    |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Networks](./networking.md)                               | Create Network Attachment Definitions that expose bridge, `macvlan`, or SR-IOV networks to VMs, and bulk-create one NAD per VLAN from a range.     |
| [Storage](./storage.md)                                   | Manage StorageClasses, storage pools, PersistentVolumeClaims, and DataVolumes that back VM disks.                                                  |
| [DRBD Upgrade Preparation](./drbd-upgrade-preparation.md) | On FIPS appliances, set existing Piraeus volumes to plain TCP before you upgrade, so that they keep attaching after the upgrade turns on DRBD TLS. |
| [Namespaces](./namespaces.md)                             | Create, adopt, and edit managed namespaces, and apply resource quotas and limit ranges.                                                            |
| [Host Maintenance](./host-maintenance.md)                 | Drain a host with `kubectl` so that its VMs live-migrate to other nodes before you reboot or shut it down.                                         |

## Related Workflows

- [Virtual Machine Management](../virtual-machines/virtual-machines.md)
- [Create Your First VM](../quick-start.md)
