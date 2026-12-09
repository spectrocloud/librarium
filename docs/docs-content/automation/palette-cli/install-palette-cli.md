---
sidebar_label: "Install"
title: "Install the Palette CLI"
description: "Learn how to install the Palette CLI with a Linux package manager or by downloading the binary."
hide_table_of_contents: false
sidebar_position: 0
tags: ["palette-cli"]
---

Install the Palette CLI with a package manager or by downloading the binary, and then log in to Palette.

## Supported Operating Systems

The Palette CLI is available for the following operating systems and architectures.

| **Operating System** | **Architecture** | **Installation Methods**         |
| -------------------- | ---------------- | -------------------------------- |
| Linux                | AMD64            | Package manager, binary download |
| Linux                | ARM64            | Package manager, binary download |
| macOS                | ARM64            | Binary download                  |

## Limitations

- <PartialsComponent category="palette-cli" name="credentials-breaking-change" />

## Prerequisites

- A Palette account. If you do not have one, [create a Palette account](https://console.spectrocloud.com/).

- A Palette API key. Refer to the [Create API Key](../../user-management/authentication/api-key/create-api-key.md) page
  to learn how to create an API key.

- Some Palette CLI commands have their own prerequisites. For details, refer to the command's page in the
  [Commands](./commands/commands.md) reference.

## Install with a Package Manager

On Linux, you can install the Palette CLI from the Spectro Cloud package repositories. The commands are the same on
AMD64 and ARM64 hosts. After you set up the repository, the package manager installs the package for your host's
architecture.

Each tab also includes a command to install a specific version. The
[Downloads](../../downloads/cli-tools.md#palette-cli) page lists the recommended CLI version for each Palette release.

:::warning

If you installed the Palette CLI binary manually, remove it from `/usr/local/bin` before you install the package. The
package installs the CLI to `/usr/bin/palette`. On the supported distributions, `/usr/local/bin` comes before `/usr/bin`
in the default `PATH`, so the old binary runs instead of the packaged CLI.

```shell
sudo rm /usr/local/bin/palette
```

:::

<Tabs groupId="linux-distribution">

<TabItem label="Ubuntu and Debian" value="ubuntu">

1. _(Optional)_ If the `/etc/apt/keyrings` folder does not exist, create it.

   ```shell
   sudo install --directory /etc/apt/keyrings
   ```

2. Download the repository signing key.

   ```shell
   curl --fail --silent --show-error --location https://us-apt.pkg.dev/doc/repo-signing-key.gpg | \
   sudo gpg --dearmor --output /etc/apt/keyrings/palette-cli-ar.gpg
   ```

3. Add the Palette CLI repository to your `apt` sources.

   ```shell
   echo 'deb [signed-by=/etc/apt/keyrings/palette-cli-ar.gpg] https://us-apt.pkg.dev/projects/palette-images spectro-apt main' | \
   sudo tee /etc/apt/sources.list.d/spectro-apt.list
   ```

4. Update the package index and install the Palette CLI.

   ```shell
   sudo apt-get update && sudo apt-get install --yes palette-cli
   ```

   To install a specific version, use the following command instead.

   ```shell
   sudo apt-get update && sudo apt-get install --yes palette-cli=<version>
   ```

   Replace `<version>` with the version to install.

</TabItem>

<TabItem label="RHEL, Fedora, and Amazon Linux" value="rhel">

If your system uses `yum` instead of `dnf`, replace `dnf` with `yum` in the following commands.

1. Add the Palette CLI package repository.

   ```shell
   sudo dnf install --assumeyes https://us-yum.pkg.dev/projects/palette-images/spectro-yum/Packages/34f8bbd510343c2312b61897c49ecacbfa764cec574df99f626e704cbcebf4c3-palette-cli-repo-1.0.1-1.noarch.rpm
   ```

2. Install the Palette CLI.

   ```shell
   sudo dnf install --assumeyes palette-cli
   ```

   To install a specific version, use the following command instead.

   ```shell
   sudo dnf install --assumeyes palette-cli-<version>
   ```

   Replace `<version>` with the version to install.

</TabItem>

<TabItem label="SUSE and openSUSE" value="suse">

1. Add the Palette CLI package repository.

   ```shell
   sudo rpm --upgrade --verbose --hash https://us-yum.pkg.dev/projects/palette-images/spectro-yum/Packages/c6350d59ab39d887297fb758d94b5b74ab595feaa38e7da777298e17e43f8e3d-palette-cli-suse-repo-1.0.1-1.noarch.rpm
   ```

2. Install the Palette CLI.

   ```shell
   sudo zypper --gpg-auto-import-keys install --no-confirm palette-cli
   ```

   To install a specific version, use the following command instead.

   ```shell
   sudo zypper --gpg-auto-import-keys install --no-confirm palette-cli=<version>
   ```

   Replace `<version>` with the version to install.

</TabItem>

</Tabs>

After the installation finishes, go to [Log in to Palette](#log-in-to-palette).

## Install the Binary Manually {#download-and-setup}

1. Download the Palette CLI binary for your operating system and architecture from the
   [Downloads](../../downloads/cli-tools.md#palette-cli) page. The following steps assume that you save the binary to
   `~/Downloads`.

2. If you are installing on macOS, remove the quarantine attribute that macOS applies to files downloaded from the
   internet. Without this step, macOS blocks the binary from running.

   ```shell
   xattr -d com.apple.quarantine ~/Downloads/palette 2>/dev/null || true
   ```

   :::info

   Apple has not yet certified and approved the Palette CLI binary. Until it does, if you skip the quarantine step,
   macOS blocks the binary and displays a **"palette" Not Opened** dialog stating that Apple could not verify that it is
   free of malware. Select **Done** to dismiss the dialog. Do not select the option to move the binary to the bin or
   trash, because that deletes the file that you downloaded.

   :::

3. Move the binary to a folder in your `PATH` environment variable, such as `/usr/local/bin`, and make it executable. If
   you choose a different folder, replace `/usr/local/bin` in the following command with that folder.

   ```shell
   sudo mv ~/Downloads/palette /usr/local/bin/palette && \
   chmod +x /usr/local/bin/palette
   ```

## Log in to Palette

Use the `login` command with your API key to authenticate the Palette CLI with Palette. After you log in, you can use
the CLI to manage Palette resources. Refer to the [Login](./commands/login.md) command reference for more options.

```shell
palette login --api-key <api-key> --console-url https://console.spectrocloud.com/
```

Replace `<api-key>` with your Palette API key. If you use a self-hosted Palette instance or Palette VerteX, replace
`https://console.spectrocloud.com/` with the URL of your Palette instance.

## Validate

Confirm that the Palette CLI is in your `PATH` environment variable by issuing the `version` command.

```shell
palette version
```

<!-- palette-cli-version-output -->

```shell hideClipboard
Palette CLI version: 4.10.16-rev.3
```

## Upgrade the Palette CLI

If you installed the Palette CLI with a package manager, use the command for your distribution to upgrade it.

<Tabs groupId="linux-distribution">

<TabItem label="Ubuntu and Debian" value="ubuntu">

```shell
sudo apt-get update && sudo apt-get install --only-upgrade --yes palette-cli
```

</TabItem>

<TabItem label="RHEL, Fedora, and Amazon Linux" value="rhel">

If your system uses `yum` instead of `dnf`, replace `dnf` with `yum` in the following command.

```shell
sudo dnf upgrade --assumeyes palette-cli
```

</TabItem>

<TabItem label="SUSE and openSUSE" value="suse">

```shell
sudo zypper update --no-confirm palette-cli
```

</TabItem>

</Tabs>

If you installed the binary manually, download a newer version from the
[Downloads](../../downloads/cli-tools.md#palette-cli) page and replace the current binary.

## Uninstall the Palette CLI

If you installed the Palette CLI with a package manager, use the command for your distribution to remove it.

<Tabs groupId="linux-distribution">

<TabItem label="Ubuntu and Debian" value="ubuntu">

```shell
sudo apt-get remove --yes palette-cli
```

</TabItem>

<TabItem label="RHEL, Fedora, and Amazon Linux" value="rhel">

If your system uses `yum` instead of `dnf`, replace `dnf` with `yum` in the following command.

```shell
sudo dnf remove --assumeyes palette-cli
```

</TabItem>

<TabItem label="SUSE and openSUSE" value="suse">

```shell
sudo zypper remove --no-confirm palette-cli
```

</TabItem>

</Tabs>

If you installed the binary manually, delete it from the folder that you moved it to, such as `/usr/local/bin`.

## Next Steps

Use the `--help` flag with any command to learn about its subcommands and flags. Refer to the
[Commands](./commands/commands.md) page for the full command reference.
