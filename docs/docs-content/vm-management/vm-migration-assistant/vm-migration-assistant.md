---
sidebar_label: "VM Migration Assistant"
title: "Virtual Machine Migration Assistant"
description:
  "Learn about how Palette's Virtual Machine (VM) Migration Assistant can be used to migrate VMs to your Virtual Machine
  Orchestrator cluster."
icon: " "
hide_table_of_contents: false
sidebar_position: 60
tags: ["vmo"]
---

During large scale Kubernetes adoptions, workloads are often rehosted or migrated instead of being redeployed from
scratch. This process allows system administrators to copy the application, together with its data, to a Kubernetes
cluster. However, the migration of Virtual Machines (VMs) can be time consuming if done manually, so it is often
automated with open source tools such as [Forklift](https://github.com/kubev2v/forklift).

<!-- prettier-ignore-start -->

Palette provides the ability to migrate VMs from VMware vSphere and Nutanix AHV to Virtual Machine Orchestrator (VMO) using the Virtual Machine Migration Assistant (VM Migration Assistant).
The <VersionedLink text="VM Migration Assistant" url="/integrations/packs/?pack=vm-migration-assistant"/> is an
add-on pack that can be added to your cluster profile and works alongside the
<VersionedLink text="VMO" url="/integrations/packs/?pack=virtual-machine-orchestrator" /> pack.

<!-- prettier-ignore-end -->

It provides a user-friendly interface to manage the migration process, including creating source providers, defining
migration plans, and monitoring the status of migrations.

:::preview

Migrating VMs from Nutanix AHV is a Tech Preview feature and is subject to change. Do not use it in production
workloads.

:::

## Limitations

The following are general limitations of the VM Migration Assistant.

- You can migrate only VMs hosted in VMware vSphere 7.0 or 8.0, or in Nutanix AHV.

- Nutanix AHV migrations require version 4.10.9 or later of the VM Migration Assistant pack. They support only cold
  migrations. Shared disks, Nutanix Volume Groups, and disks encrypted with Linux Unified Key Setup (LUKS) are not
  supported.

- Nutanix AHV migrations through Prism Central require Prism Central version pc.2024 or later and AOS 6.8 or later.
  Spectro Cloud has not verified migrations through Prism Central.

- You can migrate only VMs whose operating systems are present in the
  [`virt-v2v` supported guest systems](https://libguestfs.org/virt-v2v-support.1.html) list. Refer to
  [Verified Migrations](#verified-migrations) for a list of verified migration combinations.

- Open Virtual Appliance (OVA) files are not supported as a provider type for migrations.

## Verified Migrations

The following table lists `virt-v2v` migration combinations verified by Spectro Cloud for VMware vSphere source
providers. Other combinations might be valid but have not been verified.

| Operating System                         | Cold Migration | Warm Migration |
| ---------------------------------------- | :------------: | :------------: |
| Fedora 40                                |       ✅       |       ❌       |
| Red Hat Enterprise Linux 9               |       ✅       |       ❌       |
| Red Hat Enterprise Linux 9.4             |       ✅       |       ❌       |
| Ubuntu 22                                |       ✅       |       ✅       |
| Ubuntu 22 (XFS filesystem)               |       ✅       |       ❌       |
| Ubuntu 24 (Btrfs filesystem)             |       ✅       |       ❌       |
| Ubuntu 24 (ext4 filesystem)              |       ✅       |       ❌       |
| Windows Server 2019                      |       ✅       |       ✅       |
| Windows Server 2025 (Desktop Experience) |       ✅       |       ✅       |

:::info

Oracle Enterprise Linux (OEL) is supported for cold and warm migrations, but has not been officially verified by Spectro
Cloud.

:::

## Resources

- [Create a VM Migration Assistant Cluster Profile](./create-vm-migration-assistant-profile.md)
- [Create Source Providers](./create-source-providers.md)
- [Create Migration Plans](./create-migration-plans.md)
- [Start Migration Plans](./start-migration-plans.md)
- [Cancel Active Migration Plans](./cancel-active-migration-plans.md)
- [Additional Configuration](./additional-configuration.md)
