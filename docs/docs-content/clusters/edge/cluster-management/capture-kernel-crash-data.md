---
sidebar_label: "Capture Kernel Crash Data"
title: "Capture Kernel Crash Data on Edge Hosts"
description:
  "Learn how to turn on kdump on Ubuntu 24.04 Edge hosts, change its settings, and retrieve the crash dumps and pstore
  records that a kernel panic leaves behind."
hide_table_of_contents: false
sidebar_position: 50
tags: ["edge", "troubleshooting"]
---

When the kernel of an Edge host crashes, the host reboots, and the state of the crashed kernel is lost. To keep the data
that you need to find the cause, Edge hosts built from Ubuntu 24.04 images provide two tools. kdump saves a copy of
kernel memory and the kernel log on the persistent partition. pstore, the kernel's persistent storage for crash logs,
keeps the end of the kernel log in the system journal when kdump does not capture the crash.

This page explains how to turn on kdump, change its settings, turn it off, and retrieve the data that a crash leaves
behind.

## How Crash Capture Works

kdump is off by default. You turn it on by reserving memory for a second kernel, called the capture kernel, with the
`crashkernel=` kernel argument. When the host kernel panics, the capture kernel starts, saves the crash data, and
reboots the host. pstore needs no configuration and is on wherever the host firmware provides storage for it.

| **Item**          | **kdump**                                                                                        | **pstore**                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| What it keeps     | A filtered, compressed copy of kernel memory (`dump.<time>`) and the kernel log (`dmesg.<time>`) | The last 25 KB of the kernel log, approximately            |
| Where it keeps    | `/usr/local/kdump/<YYYYmmddHHMM>/` on the persistent partition                                   | The system journal, under the `systemd-pstore` identifier  |
| How to turn it on | Add `crashkernel=` to the kernel command line                                                    | No action. pstore is on wherever the firmware supports it. |
| Cost              | 512 MB to 4 GB of reserved memory, and disk space for the dumps                                  | None                                                       |

kdump and pstore do not record the same crash. When kdump is on, a panic goes straight to the capture kernel, and pstore
records nothing. pstore records the panics that kdump does not capture.

| **Situation**                                               | **kdump**           | **pstore** |
| ----------------------------------------------------------- | ------------------- | ---------- |
| kdump is on, and the kernel panics                          | Dump and kernel log | Nothing    |
| The kernel panics early in the boot, before kdump loads     | Nothing             | Kernel log |
| The reserved memory is too small to load the capture kernel | Nothing             | Kernel log |
| kdump is off, and the kernel panics                         | Nothing             | Kernel log |
| The disk fills or the host loses power during a save        | Kernel log only     | Nothing    |
| The kernel panics in the recovery system                    | Nothing             | Kernel log |

When kdump is on, it treats a recoverable kernel error as a panic. An error that would otherwise leave the host running
causes a capture and a reboot.

kdump does not run in the recovery system that a host reset boots into, because the recovery system has no persistent
storage to save a capture to. pstore records panics there instead.

### Memory Reservation

The recommended `crashkernel=` value reserves memory based on the amount of memory on the host. Reserved memory is not
available to workloads while kdump is on.

| **Host Memory** | **Memory Reserved**    |
| --------------- | ---------------------- |
| Less than 2 GB  | None. kdump stays off. |
| 2 GB to 32 GB   | 512 MB                 |
| 32 GB to 64 GB  | 1 GB                   |
| 64 GB to 128 GB | 2 GB                   |
| 128 GB or more  | 4 GB                   |

A host with exactly 32 GB of memory reserves 1 GB.

### Dumps and Retention

Dumps hold kernel memory only. kdump leaves out page cache, tmpfs, the memory of running processes, and free pages, and
compresses the dump. Expect dumps of 65 to 130 MB on hosts with up to 32 GB of memory.

kdump keeps the three most recent captures by default, and removes the oldest capture after each successful save. Two
crashes in the same minute share a capture directory.

kdump does not check for free space before it saves a dump. If the disk fills during a save, kdump keeps the kernel log,
leaves the partial dump in the capture directory, and reboots the host.

### Reset and Upgrade

A [host reset](./reset-host.md) formats the persistent partition, so it removes every capture. The `crashkernel=`
argument and your user data stay on the host, so kdump is on again after the reset, with the settings from the user
data. Copy the dumps off the host before you reset it.

kdump keeps working after an operating system upgrade, with no change to the user data.

## Limitations

- kdump and pstore are available only on Edge hosts in appliance mode that run an Ubuntu 24.04 AMD64 image built with
  CanvOS 4.11.0 or later.

- kdump is not included in Federal Information Processing Standards (FIPS), Security Technical Implementation Guide
  (STIG), Center for Internet Security (CIS)-hardened, or [Trusted Boot](../trusted-boot/trusted-boot.md) images. FIPS,
  STIG, and CIS-hardened images still record panics with pstore.

- kdump saves dumps on the Edge host only. Saving dumps to a remote location, such as over SSH or Network File System
  (NFS), is not supported.

- You can change only three kdump settings. Refer to [Change kdump Settings](#change-kdump-settings).

- pstore needs Unified Extensible Firmware Interface (UEFI) variables or the Advanced Configuration and Power Interface
  (ACPI) Error Record Serialization Table (ERST) to store records. On legacy Basic Input/Output System (BIOS) hosts
  without ERST, pstore records nothing. kdump works on both UEFI and legacy BIOS hosts.

## Prerequisites

- An Edge host in appliance mode that runs an Ubuntu 24.04 AMD64 image built with CanvOS 4.11.0 or later. The image must
  not be FIPS-compliant, STIG-hardened, CIS-hardened, or a Trusted Boot image. kdump is part of the image, so hosts that
  run an older image must upgrade to an image built with CanvOS 4.11.0 or later before they can use kdump. Refer to
  [Build Provider Images](../edgeforge-workflow/palette-canvos/build-provider-images/build-provider-images.md).

- At least 2 GB of memory on the Edge host. We recommend at least 3 GB, because a 2 GB host has about 1.4 GiB of usable
  memory after the reservation.

- Free space for dumps on `/usr/local`. Keep at least 1 GB free on hosts with up to 32 GB of memory, and more on larger
  hosts.

- To turn kdump on or off on an installed host, or to retrieve crash data, a shell on the Edge host as a user with
  `sudo` privileges.

## Enable kdump

Turn on kdump by adding the `crashkernel=` argument to the kernel command line. For new Edge hosts, we recommend that
you add it to the Edge installer user data. For Edge hosts that are already installed, add it on the host.

### Enable kdump on New Edge Hosts

1. In the Edge installer user data, add the `crashkernel=` argument to the `install.grub_options.extra_cmdline`
   parameter. Refer to [Install Parameters](../edge-configuration/installer-reference.md#install-parameters) for more
   information about the parameter.

   ```yaml
   #cloud-config
   install:
     grub_options:
       extra_cmdline: "crashkernel=2G-4G:512M,4G-32G:512M,32G-64G:1024M,64G-128G:2048M,128G-:4096M"
   ```

   If your user data already sets `extra_cmdline`, add the `crashkernel=` argument to the same value, separated from the
   other arguments by a space.

2. Install the Edge host with the user data. The host stores the argument, and kdump is on at every boot after the
   installation.

### Enable kdump on Installed Edge Hosts

1. Open a shell on the Edge host.

2. List the extra kernel arguments that the host already has. If the command returns no output, the host has none.

   ```shell
   sudo grub2-editenv /oem/grubenv list | grep extra_cmdline
   ```

3. Set the extra kernel arguments to the existing arguments and the `crashkernel=` argument. The `extra_cmdline` value
   holds every extra argument, so this command replaces the current value.

   ```shell
   sudo grub2-editenv /oem/grubenv set extra_cmdline="<existing-arguments> crashkernel=2G-4G:512M,4G-32G:512M,32G-64G:1024M,64G-128G:2048M,128G-:4096M"
   ```

   Replace `<existing-arguments>` with the arguments that the previous step returned, without the `extra_cmdline=`
   prefix. If the previous step returned no output, remove the placeholder.

4. Reboot the Edge host. The host reserves the memory during the boot.

   ```shell
   sudo reboot
   ```

### Validate {#validate-enable-kdump}

1. Open a shell on the Edge host.

2. Check the amount of memory reserved for the capture kernel, in bytes. A value of `0` means that kdump is off.

   ```shell
   cat /sys/kernel/kexec_crash_size
   ```

   ```text hideClipboard title="Example Output"
   536870912
   ```

3. Check that the capture kernel is loaded. A value of `1` means that the capture kernel is loaded.

   ```shell
   cat /sys/kernel/kexec_crash_loaded
   ```

   ```text hideClipboard title="Example Output"
   1
   ```

4. Check the kdump status.

   ```shell
   sudo kdump-config status
   ```

   ```text hideClipboard title="Example Output"
   ...
   current state   : ready to kdump
   ```

Use these checks instead of the state of the `kdump-tools` service. If the reserved memory is too small for the capture
kernel, the capture kernel does not load, but the service still reports success. The `systemctl is-enabled kdump-tools`
command also reports `disabled` on these images, even though the service starts at every boot.

## Change kdump Settings

You can change three kdump settings. Put them in the `/etc/default/kdump-tools.override` file, one `KEY=value` setting
per line.

| **Setting**            | **Allowed Values**                                                                                       | **Default** | **Description**                                                                                         |
| ---------------------- | -------------------------------------------------------------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------- |
| `KDUMP_NUM_DUMPS`      | `1` to `10`                                                                                              | `3`         | The number of captures to keep. kdump removes the oldest captures after each successful save.           |
| `KDUMP_DUMP_DMESG`     | `0` or `1`                                                                                               | `1`         | Whether to save the kernel log next to the dump.                                                        |
| `KDUMP_CMDLINE_APPEND` | Arguments that use only letters, digits, and the characters `_ . , : / + = -`, and do not start with `=` | None        | Extra arguments for the capture kernel, such as `loglevel=7`. kdump adds them before its own arguments. |

kdump ignores any other setting with a warning, and keeps the default for any value outside the allowed range. It also
ignores capture kernel arguments that the image sets itself, such as `crashkernel`, `root`, and `nr_cpus`. The rest of
the file still applies.

The `/etc/default` directory does not persist across reboots, so write the file with a cloud-init stage. Refer to
[Cloud-Init Stages](../edge-configuration/cloud-init.md) to learn about the stages.

1. Add an `initramfs` stage that writes the override file to the Edge installer user data, or to the OS pack of the
   cluster profile. Use the user data to apply the settings to one site, and the OS pack to apply them to every Edge
   host in the cluster.

   ```yaml
   stages:
     initramfs:
       - name: "kdump overrides"
         files:
           - path: /etc/default/kdump-tools.override
             permissions: 0644
             content: |
               KDUMP_NUM_DUMPS=2
               KDUMP_DUMP_DMESG=1
               KDUMP_CMDLINE_APPEND="loglevel=7"
   ```

2. Apply the change. For the user data, install the Edge host with it. For the OS pack, update the cluster profile and
   apply the update to the cluster. A change to the `stages.initramfs` section of the OS pack reboots the Edge hosts.
   Refer to [Edge Cluster Upgrade Behavior](./upgrade-behavior.md#os-layer) for more information.

The settings apply to the next crash.

### Validate {#validate-change-settings}

The kdump configuration file exists only while kdump is on. Turn on kdump before you check the settings.

1. Open a shell on the Edge host.

2. Check the settings that kdump uses.

   ```shell
   grep --extended-regexp '^KDUMP_(NUM_DUMPS|DUMP_DMESG|CMDLINE_APPEND)=' /etc/default/kdump-tools
   ```

   ```text hideClipboard title="Example Output"
   KDUMP_NUM_DUMPS="2"
   KDUMP_DUMP_DMESG="1"
   KDUMP_CMDLINE_APPEND="loglevel=7 reset_devices systemd.unit=kdump-tools-dump.service nr_cpus=1 irqpoll usbcore.nousb kho=off"
   ```

3. If a setting keeps its default value, check the first lines of the file. A `# Rejected:` line lists the settings that
   kdump ignored.

   ```shell
   head --lines 2 /etc/default/kdump-tools
   ```

## Disable kdump

Turn off kdump by removing the `crashkernel=` argument from the kernel command line.

1. Open a shell on the Edge host.

2. List the extra kernel arguments that the host has.

   ```shell
   sudo grub2-editenv /oem/grubenv list | grep extra_cmdline
   ```

3. Remove the `crashkernel=` argument.

   - If `crashkernel=` is the only argument, remove the setting.

     ```shell
     sudo grub2-editenv /oem/grubenv unset extra_cmdline
     ```

   - If the host has other arguments, set the value again without the `crashkernel=` argument.

     ```shell
     sudo grub2-editenv /oem/grubenv set extra_cmdline="<other-arguments>"
     ```

     Replace `<other-arguments>` with the arguments that the previous step returned, without the `extra_cmdline=` prefix
     and without the `crashkernel=` argument.

4. Reboot the Edge host.

   ```shell
   sudo reboot
   ```

The host no longer reserves memory for the capture kernel. Existing dumps stay in `/usr/local/kdump` until you delete
them.

### Validate {#validate-disable-kdump}

1. Open a shell on the Edge host.

2. Check the amount of memory reserved for the capture kernel. A value of `0` means that kdump is off.

   ```shell
   cat /sys/kernel/kexec_crash_size
   ```

   ```text hideClipboard title="Example Output"
   0
   ```

## Retrieve Crash Data

After a crash, start with the kernel log, which is a plain text file. Use the dump when the kernel log does not show the
cause.

### Find kdump Captures

1. Open a shell on the Edge host.

2. List the capture directories. kdump names each directory after the time of the capture, in the `YYYYmmddHHMM` format.

   ```shell
   sudo ls -l /usr/local/kdump/
   ```

3. Read the kernel log of a capture.

   ```shell
   sudo less /usr/local/kdump/<capture-time>/dmesg.<capture-time>
   ```

   Replace `<capture-time>` with the name of the capture directory.

A complete capture holds a `dump.<capture-time>` file and a `dmesg.<capture-time>` file. A directory that holds a
`dump-incomplete` or `vmcore-incomplete` file, or only the `dmesg.<capture-time>` file, is from a save that did not
finish, for example because the disk was full or the host lost power. These directories count toward the number of
captures that kdump keeps.

### Copy a Capture Off the Edge Host

:::warning

Dumps hold data that the kernel held at the time of the crash, such as file names, process names, mount paths, queued
network data, and keys. Memory that the kernel freed shortly before the crash can also be in a dump. Handle dumps with
the same care as the memory of the host.

:::

1. On the Edge host, create an archive of the capture directory.

   ```shell
   sudo tar --directory /usr/local/kdump --create --gzip --file /tmp/kdump-<capture-time>.tgz <capture-time>
   sudo chmod 0644 /tmp/kdump-<capture-time>.tgz
   ```

   Replace `<capture-time>` with the name of the capture directory.

2. From your workstation, copy the archive.

   ```shell
   scp <user>@<edge-host-address>:/tmp/kdump-<capture-time>.tgz .
   ```

   Replace `<user>` with your user name on the Edge host, `<edge-host-address>` with the IP address or hostname of the
   Edge host, and `<capture-time>` with the name of the capture directory.

3. On the Edge host, delete the archive. The `/tmp` directory is in memory.

   ```shell
   sudo rm /tmp/kdump-<capture-time>.tgz
   ```

### Read pstore Records

1. Open a shell on the Edge host.

2. Check that the host has storage for pstore. The command returns `efi_pstore` or `erst` when the host has storage, and
   `(null)` when it has none.

   ```shell
   cat /sys/module/pstore/parameters/backend
   ```

3. List the pstore records that the system journal holds.

   ```shell
   sudo journalctl --identifier=systemd-pstore
   ```

4. Print the kernel log of the crash before the current boot. The log is split into parts, oldest first. The panic
   message and the call trace are in the last parts.

   ```shell
   sudo journalctl --boot=0 --identifier=systemd-pstore --output=cat --output-fields=FILE
   ```

   For an earlier crash, replace `0` with `-1`, `-2`, and so on.

After the host moves a record into the system journal, it deletes the firmware copy, so repeated crashes do not fill the
firmware storage. A host reset erases the system journal and the records in it.

### Analyze a Dump

To analyze a dump, you need an x86-64 Linux workstation with the following tools.

- `crash` version 9.0.1 or later. The `crash` 8.0.4 package in Ubuntu 24.04 cannot read these dumps.

- `makedumpfile`, to convert the dump.

- The debug symbols for the exact kernel of the Edge host, from the `linux-image-unsigned-<kernel-version>-dbgsym`
  package. Run `uname --kernel-release` on the Edge host to get the kernel version.

1. Extract the kernel with debug symbols from the package.

   ```shell
   dpkg-deb --fsys-tarfile linux-image-unsigned-<kernel-version>-dbgsym_*.ddeb | tar --extract --wildcards './usr/lib/debug/boot/vmlinux-*'
   ```

   Replace `<kernel-version>` with the kernel version of the Edge host.

2. Convert the dump. kdump saves dumps in the flattened format of `makedumpfile`.

   ```shell
   makedumpfile -R vmcore < dump.<capture-time>
   ```

   Replace `<capture-time>` with the name of the capture directory.

3. Open the dump.

   ```shell
   crash ./usr/lib/debug/boot/vmlinux-<kernel-version> vmcore
   ```

   Replace `<kernel-version>` with the kernel version of the Edge host. Useful first commands in `crash` are `sys`,
   `bt`, `log`, and `ps`.
