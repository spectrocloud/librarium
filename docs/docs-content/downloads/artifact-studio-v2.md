---
sidebar_label: "Artifact Studio v2"
title: "Artifact Studio v2"
description:
  "Use Artifact Studio v2 to download appliances, packs, and profiles, and to manage your organization and access keys."
hide_table_of_contents: false
sidebar_position: 10
sidebar_custom_props:
  icon: "layer-group"
tags: ["downloads", "artifact-studio"]
---

[Artifact Studio](https://artifact-studio.spectrocloud.com/) is the Spectro Cloud portal for downloading the appliances,
packs, and profiles that you use to install and operate self-hosted
[Palette](../enterprise-version/enterprise-version.md), [Palette VerteX](../vertex/vertex.md), and
[PaletteAI](https://docs.palette-ai.com/), including in airgapped environments. Artifact Studio v2 is the default
version. It provides self-service accounts, organizations that control which artifacts you can download, access keys for
automated downloads, and a single bundle builder for pack bundles.

The previous version of Artifact Studio (v1) is available until it is retired. To return to it, select **Switch to the
previous version** in the banner at the top of Artifact Studio. The banner displays the retirement date. Artifact Studio
stores your choice in a browser cookie, so allow cookies for the site. For the previous version, refer to
[Artifact Studio v1](./artifact-studio.md).

## Differences from the Previous Version

| **Area**      | **What changed in Artifact Studio v2**                                                                                                                                                                                            |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Access        | You create your own account or sign in with Google. Your organization's entitlements determine which artifacts you can download. Organization entitlements replace the **Unlock with access key** option of the previous version. |
| Downloads     | You can browse the catalog without an account, but you must sign in to download an artifact, add it to a bundle, or copy its URL. The reCAPTCHA check is removed.                                                                 |
| Pack bundles  | A single bundle builder replaces the multi-step wizard. The builder supports agent mode and controller mode.                                                                                                                      |
| Profiles      | A single profiles catalog replaces **Profiles Hub** and **PaletteAI Studio**. To open it, select **Cluster Profiles** for Palette and Palette VerteX cluster profiles or **Profile Bundles** for PaletteAI profile bundles.       |
| Organizations | Organization admins invite members, create access tokens for the Artifact Studio API, and review the organization's download history.                                                                                             |
| Automation    | Personal access keys authenticate requests to the Artifact Studio API.                                                                                                                                                            |

## Sign In

Browsing the catalog does not require an account. To download an artifact, add it to a bundle, or copy its URL, you must
sign in.

1. In Artifact Studio v2, select **Sign in** in the header.

2. Select **Continue with Google**, or sign in with your **Work email** and **Password**.

   If you do not have an account, select **Create an account**, and enter your **Email**, **First name**, **Last name**,
   and **Password**. The password must be at least 12 characters long and contain a number and a symbol. Select **Create
   account**. You can also sign up with Google.

   If you forget your password, select **Forgot Password?** to reset it.

### Access to Artifacts

Spectro Cloud creates your organization and invites its first organization admin. The organization admin then invites
other members. Your organization's entitlements determine which appliances, packs, and profiles you can download. Only
Spectro Cloud can change your organization's entitlements.

You must also belong to an organization to download artifacts. To join an organization, ask its organization admin for
an invitation. If your company does not have an organization in Artifact Studio yet, contact
[support@spectrocloud.com](mailto:support@spectrocloud.com).

The catalog also lists artifacts that your organization is not entitled to. If you try to download one, Artifact Studio
displays **Entitlement required**. Contact your organization admin or
[open a support ticket](https://support.spectrocloud.io/) to request access.

### Accept an Invitation

When an organization admin adds you to an organization, Artifact Studio sends you an invitation email.

1. Open the invitation email, and then select the invitation link. The **Invitation** page displays the organization,
   your role, and the date the invitation expires.

2. Select **Accept & sign in**. If you are already signed in with the email address that received the invitation, select
   **Accept invitation**.

   To decline, select **Decline invitation**.

If the invitation link has expired or was already used, ask your organization admin to send a new invitation.

## Download an Appliance

1. In the header, select **Appliances**.

2. On the card of the appliance that you want to download, select **Download**. The download drawer for the appliance
   opens.

3. Under **Select Version**, choose the version to download. Artifact Studio labels FIPS builds **FIPS**.

4. Under **Downloads**, select **Download** next to each artifact that you need. The artifacts available depend on the
   appliance and version.

   | **Artifact**          | **Description**                                                                                                                                                              |
   | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | **Appliance ISO**     | A bootable host image without bundled content. Download it together with the content bundle for airgapped installations.                                                     |
   | **Content Bundle**    | Packs, profiles, and dependencies that the appliance installs beyond the OS image.                                                                                           |
   | **Helm Chart**        | Chart that deploys the product onto an existing Kubernetes cluster.                                                                                                          |
   | **Machine Owner Key** | Secure Boot enrollment key. Download it only if your hosts boot with Secure Boot enabled. On the Launchpad appliances, this artifact is labeled **MOK Key for Secure Boot**. |

   For PaletteAI Inference Launchpad, Artifact Studio groups the artifacts by GPU build. Select **Show artifacts** for
   the build that you need.

To verify the artifacts that you downloaded, refer to [Verify an Appliance](#verify-an-appliance).

## Download Packs and Profiles

You can download individual packs and profiles, collect them into a single bundle from the catalogs, or build a pack
bundle for a cluster profile in the bundle builder.

:::tip

If you download more than one item, allow pop-ups for Artifact Studio so that your browser does not block the downloads.

:::

### Download a Pack

1. In the header, select **Packs**. The **Packs catalog** page opens.

2. Use the search bar and the **Palette Version**, **Layer / Category**, **Provider**, and **Compliance & Build**
   filters to find the pack.

3. On the pack card, select **Details**. The **Pack details** drawer opens.

4. From **Select version**, choose the pack build, and then select **Download**. A version can have up to four builds: a
   FIPS build, a non-FIPS build, and a security-hardened version of each. The **FIPS** indicator marks a FIPS build, and
   the **HI** indicator marks a
   [security-hardened](../clusters/cluster-management/hardened-images.md#security-hardened-pack-versions) build. The
   filename of a downloaded security-hardened build includes `-shi`, such as `cni-calico-3.33.1-shi.zst`.

   To download the pack later with another tool, select **Full page**, and then select the **URLs** tab. The tab lists
   the direct URLs and the SHA-256 checksum of the pack archive and its signature. Select **Copy all URLs** to copy
   them.

### Download a Profile

1. In the header, select **Cluster Profiles** for Palette and Palette VerteX cluster profiles, or select **Profile
   Bundles** for PaletteAI profile bundles. The profiles catalog opens with the matching **Artifact type** selected.

2. Use the remaining filters and the search bar to narrow the results.

3. Select a profile, and then select **Full details**.

4. Choose the profile version and build, and download the profile.

   - For a cluster profile, select **Download profile**.

   - For a PaletteAI profile bundle, select the build variant, and then select **Download Profile Bundle**.

### Download Items as a Bundle

1. In the **Packs catalog** or the profiles catalog, select **Add** on each pack or profile that you want to include.

2. After you add all the items, select **Review bundle**. Artifact Studio displays the bundle contents and the **Bundle
   summary**.

3. Select **Download Bundle**, or select **Copy all URLs** to download the items later with another tool, such as
   `curl`.

### Build a Pack Bundle

The bundle builder assembles the packs for a cluster profile into a single bundle.

1. On the Artifact Studio home page, select **Open the packs bundle builder**.

2. In **Bundle configuration**, select the **Product**, the **Profile type**, and the Palette **Version**.

   | **Option**   | **Values**                                   |
   | ------------ | -------------------------------------------- |
   | Product      | **Palette Enterprise** or **Palette VerteX** |
   | Profile type | **Infrastructure**, **Add-on**, or **Full**  |

3. Under **Mode**, select **Agent** or **Controller**. For **Controller**, select a **Cloud type**. For **Agent**, the
   cloud type is set to **Edge native** automatically.

   Changing the product, version, mode, profile type, or cloud type clears the packs that you have selected.

4. For each layer, select **Add OS pack**, **Add Kubernetes pack**, **Add CNI pack**, or **Add CSI pack**, and choose a
   pack and version in the **Add packs** drawer. Select **Done** to close the drawer.

5. _(Optional)_ To finish the bundle later, select **Save profile draft**, enter a **Draft name**, and then select
   **Save draft**. To resume a draft, select **Drafts**, and then select **Resume**.

6. Review the **Selected packs** list, and then select **Download selected artifacts** or **Copy all URLs**.

## Verify Downloads

Artifact Studio v2 shows verification instructions for appliances, packs, cluster profiles, and profile bundles. The
verification commands require [OpenSSL](https://www.openssl.org/) on the machine that contains the downloaded artifacts.
For more information about how Spectro Cloud signs artifacts, refer to
[Artifact Signatures](../security/artifact-signatures/artifact-signatures.md).

### Verify an Appliance

The download drawer displays **Appliance verification instructions** below the list of artifacts.

1. Under **Download the public key file**, select `spectro_public_key.pem`.

2. Under **Verify the appliance integrity**, select the artifact that you downloaded, such as **Appliance ISO**, and
   then copy the verification command. If the command contains the `artifact` placeholder, replace it with the name of
   the file that you downloaded.

3. Run the command in the directory that contains the artifact, its signature file, and the public key file. Each signed
   artifact has its own signature file, which Artifact Studio downloads together with the artifact when you select
   **Download** in the download drawer.

   | **Artifact**       | **Artifact file** | **Signature file**   |
   | ------------------ | ----------------- | -------------------- |
   | **Appliance ISO**  | `<name>.iso`      | `<name>.iso.sig.bin` |
   | **Content Bundle** | `<name>.tar.zst`  | `<name>.tar.sig.bin` |
   | **Helm Chart**     | `<name>.zip`      | `<name>.zip.sig.bin` |

   The signature file of a content bundle omits the `.zst` extension. The **Machine Owner Key** has no signature file.

   The following example verifies the Helm chart.

   ```shell
   openssl dgst -sha256 -verify spectro_public_key.pem -signature palette-charts.zip.sig.bin palette-charts.zip
   ```

4. Confirm that the command output is `Verified OK`.

### Verify Packs and Profiles

After a download starts, Artifact Studio displays **Bundle verification instructions**.

1. Under **Download the public key file**, select `spectro_public_key.pem`.

2. Under **Verify the bundle integrity**, copy the verification command. If the command contains a placeholder, such as
   `pack-name`, replace it with the name of the file that you downloaded.

3. Run the command in the directory that contains the downloaded artifact, its signature file, and the public key file.

4. Confirm that the command output is `Verified OK`.

## Manage Your Organization

Organization admins manage members, access tokens, and download history on the **Organization settings** page. Other
members have a read-only view of the page. To open the page, select **Org settings** in the **User Menu**. If you are
not an organization admin, the menu item is **View org**.

| **Tab**          | **Purpose**                                                                                                                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Overview**     | Organization details and shortcuts to common admin tasks.                                                                                                                                              |
| **Members**      | Members of the organization, their roles, and pending invitations.                                                                                                                                     |
| **Tokens**       | Organization access tokens for use in CI/CD pipelines and other automation.                                                                                                                            |
| **Downloads**    | Downloads by members of the organization, including the download method.                                                                                                                               |
| **Entitlements** | The products and content that your organization can access, such as **Palette Enterprise** or **Palette VerteX**, and the status of each entitlement. Only Spectro Cloud can change your entitlements. |

### Add a Member

1. On the **Members** tab, select **Add member**.

2. In the **Add a teammate** dialog, enter the **Work email** of the new member, and then select a **Role**. A
   **Member** can download artifacts. An **Admin** can also add members, manage tokens, and review downloads.

3. Select **Add member**. Artifact Studio emails the invitation, and the member is listed as **Invited** until they
   accept it.

To manage a member or an invitation, open the three-dot menu for the member on the **Members** tab.

| **Action**           | **Result**                                                               |
| -------------------- | ------------------------------------------------------------------------ |
| **Resend invite**    | Sends the invitation again.                                              |
| **Revoke invite**    | Cancels the invitation so that its link no longer works.                 |
| **Promote to admin** | Gives organization admin permissions to the member.                      |
| **Demote to member** | Removes organization admin permissions.                                  |
| **Remove from org**  | Removes the member, who loses access to the organization's entitlements. |

An organization must always have at least one organization admin. You cannot change your own role or membership on the
**Members** tab. To leave the organization, refer to [Manage Your Account](#manage-your-account).

### Create an Organization Access Token

Organization access tokens belong to the organization rather than to a member, so use them for automation, such as a
service account in a CI pipeline. A token can access only the artifact classes that you select when you create it.
Artifact classes group artifacts by type and product, such as **Packs**, **Palette VerteX packs**, or **Palette
installers**. Use an organization access token in API requests the same way as a personal access key. For more
information, refer to [Create a Personal Access Key](#create-a-personal-access-key). Share each token through a secure
channel.

1. On the **Tokens** tab, select **Create token**.

2. In the **Create access token** dialog, enter a **Token name**.

3. Under **Scope**, select the artifact classes that the token can access, or select **Select all**. The list includes
   only the classes that your organization is entitled to.

4. Select an **Expiry**, and then select **Create token**.

5. Select **Copy token**, and then store the token securely. Artifact Studio displays the token only once. Select
   **Done**.

To revoke a token, select **Delete** next to the token on the **Tokens** tab. Anyone using the token loses access
immediately.

## Create a Personal Access Key

Personal access keys authenticate your own requests to the Artifact Studio API, for example, from a download script. For
automation that must keep working when a member leaves, use an
[organization access token](#create-an-organization-access-token). A key can access only the artifacts that your
organization is entitled to. The key stays tied to the organization that is active when you create it.

1. Open the **User Menu**, and then select your name at the top of the menu. The **Account** page opens.

2. Select the **API access keys** tab, and then select **New access key**.

3. Enter a **Name** for the key.

4. Under **Scope**, select the artifact classes that the key can access, or select **Select all**.

5. Select an **Expiry**, and then select **Create access key**.

6. Select **Copy key**, and then store the key in your secrets manager. Artifact Studio displays the key only once.
   Select **Done**.

Pass the key as a bearer token in the `Authorization` header of your API requests. The following example searches the
pack catalog for `edge-k8s`.

```shell
curl --header "Authorization: Bearer <access-key>" \
  "https://artifact-studio.spectrocloud.com/v2/packs/catalog?q=edge-k8s&limit=10"
```

Replace `<access-key>` with your access key. For the base URL, authentication, and available endpoints, refer to the
[Artifact Studio API](/api/introduction#artifact-studio-api) section of the API documentation.

To revoke a key, select **Revoke** next to the key on the **API access keys** tab. Any pipeline that uses the key stops
working immediately.

## Manage Your Account

To open the **Account** page, select your name at the top of the **User Menu**.

| **Tab**                | **Purpose**                                                        |
| ---------------------- | ------------------------------------------------------------------ |
| **Profile**            | Your display name, email address, and the **Danger zone** actions. |
| **Saved Pack Bundles** | Drafts that you saved in the bundle builder.                       |
| **My downloads**       | Your download history.                                             |
| **API access keys**    | Your personal access keys.                                         |

The **Danger zone** section of the **Profile** tab contains the following actions.

| **Action**              | **Result**                                                                                                                                           |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sign out everywhere** | Ends all active sessions, including the current one.                                                                                                 |
| **Leave org**           | Removes you from the organization and revokes your personal access keys for it. You keep your account, but you lose the organization's entitlements. |
| **Delete account**      | Deletes your login, clears your profile, and revokes your personal access keys. Artifact Studio keeps historical records.                            |

If you belong to more than one organization, open the **User Menu**, and then select an organization under **Switch
organization** to change the active organization.

## Keyboard Shortcuts

Artifact Studio provides keyboard shortcuts to search and to move between pages. On macOS, use **CMD**. On Windows and
Linux, use **CTRL**. For a key sequence, such as **G**, then **P**, press the first key, release it, and then press the
second key.

| **Shortcut**                | **Action**                        |
| --------------------------- | --------------------------------- |
| **CMD + K** or **CTRL + K** | Search artifacts.                 |
| **G**, then **H**           | Go to the home page.              |
| **G**, then **L**           | Go to the **Appliances** page.    |
| **G**, then **P**           | Go to the **Packs catalog** page. |
| **G**, then **R**           | Go to the profiles catalog.       |
| **G**, then **B**           | Go to the bundle builder.         |
| **G**, then **A**           | Go to the **Account** page.       |
| **CMD + /** or **CTRL + /** | Show the keyboard shortcuts.      |

### Change a Shortcut

1. Press **CMD + /** or **CTRL + /**, or select the **Keyboard shortcuts** icon in the header. The **Keyboard
   shortcuts** dialog opens.

2. Select the three-dot menu next to the shortcut, and then select **Change**.

3. Press the new keys, and then press **ENTER**.

4. Select **Done**.

To restore the default of one shortcut, select **Reset** in its three-dot menu. To restore the defaults of all
shortcuts, select **Reset all**. Artifact Studio stores your shortcuts in your browser, so they do not carry over to
another browser or device.

## Frequently Asked Questions

### When Is the Previous Version Retired?

The banner at the top of Artifact Studio displays the retirement date of the previous version. Until that date, you can
select **Switch to the previous version** in the banner to return to it.

### Do You Need to Migrate Anything?

No data migration is required. Artifact Studio v2 offers the same packs and versions as the previous version, and the
previous version does not store any of your data. To download artifacts in Artifact Studio v2, you must sign in and
belong to your organization, because organization entitlements replace the **Unlock with access key** option. Refer to
[Access to Artifacts](#access-to-artifacts).

### How Do You Automate Downloads?

Use a personal access key or an organization access token to authenticate requests to the Artifact Studio API. Refer to
[Create a Personal Access Key](#create-a-personal-access-key) and
[Create an Organization Access Token](#create-an-organization-access-token). For example commands, refer to
[Download Artifacts with the Artifact Studio API](/api/artifact-studio-v2/download-examples).

### Can You Switch Versions Without an Account?

Yes. You can switch between versions without an account.

### Do Bookmarks Still Work?

Yes. Unless you switched to the previous version, links to `https://artifact-studio.spectrocloud.com` open Artifact
Studio v2. Links to a specific pack, cluster profile, PaletteAI profile bundle, or appliance open the same item in
Artifact Studio v2. Other links open the Artifact Studio v2 home page.

### What If Your Team Needs More Time Before the Previous Version Is Retired?

Contact your Spectro Cloud representative as early as possible.

### Why Do You Need to Sign In to Download?

Signing in ties each download to your organization. Your organization admin can then review who downloaded what, and
Artifact Studio can enforce your organization's entitlements. You can still browse the catalog without an account.

### How Do You Get an Account?

Your organization admin can invite you, or you can create an account yourself and then ask your organization admin to
add you to your company's organization. Refer to [Sign In](#sign-in) and [Accept an Invitation](#accept-an-invitation).

### How Does Your Team Get Access?

After your organization admin accepts the invitation from Spectro Cloud, they invite the other members of your team from
the **Organization settings** page. Refer to [Add a Member](#add-a-member).

### What If You Cannot Download an Artifact That Your Organization Is Entitled To?

Check the following:

- If you belong to more than one organization, open the **User Menu**, and then select your company's organization under
  **Switch organization**.

- If you created your account without an invitation, you might not belong to your company's organization yet. Ask your
  organization admin to invite you. Refer to [Accept an Invitation](#accept-an-invitation).

If Artifact Studio still displays **Entitlement required**, contact your organization admin or
[open a support ticket](https://support.spectrocloud.io/).

### What Is an Entitlement?

An entitlement determines which artifacts your organization can download. Palette, Palette VerteX, PaletteAI, and the
appliances each have their own entitlements. The **Entitlements** tab of the **Organization settings** page lists your
organization's entitlements. Refer to [Access to Artifacts](#access-to-artifacts).

### How Do You Verify What You Downloaded?

Artifact Studio v2 shows verification instructions for appliances, packs, cluster profiles, and profile bundles. Refer
to [Verify Downloads](#verify-downloads).
