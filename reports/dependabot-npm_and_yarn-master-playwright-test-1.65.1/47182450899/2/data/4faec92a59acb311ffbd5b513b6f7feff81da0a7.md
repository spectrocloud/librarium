# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.docs.spec.ts >> Docs screenshots >> pathname /automation/palette-mcp/setup/mcp-setup-cursor/
- Location: visuals/screenshot.docs.spec.ts:38:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  1248 pixels (ratio 0.01 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 1400 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 152 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 250ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 1248 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - region "Skip to main content":
      - link "Skip to main content" [ref=e3] [cursor=pointer]:
        - /url: "#__docusaurus_skipToContent_fallback"
    - navigation "Main" [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - link [ref=e7] [cursor=pointer]:
            - /url: /
            - img "Spectro cloud logo" [ref=e9]
          - button "Products" [ref=e11] [cursor=pointer]
          - link "Tutorials" [ref=e12] [cursor=pointer]:
            - /url: /tutorials/
          - link "Downloads" [ref=e13] [cursor=pointer]:
            - /url: /downloads/
          - link "API" [ref=e14] [cursor=pointer]:
            - /url: /api/introduction/
          - button "latest" [ref=e16] [cursor=pointer]
        - generic [ref=e17]:
          - link "GitHub repository" [ref=e18] [cursor=pointer]:
            - /url: https://github.com/spectrocloud/librarium
          - button "Ask AI" [ref=e20] [cursor=pointer]
          - button "Switch between dark and light mode (currently system mode)" [ref=e22] [cursor=pointer]
          - button "Search (Control+k)" [ref=e26] [cursor=pointer]:
            - generic [ref=e27]: Search
    - generic [ref=e35]:
      - complementary [ref=e36]:
        - generic [ref=e38]:
          - link [ref=e39] [cursor=pointer]:
            - /url: /
            - img "Spectro cloud logo" [ref=e40]
          - navigation "Docs sidebar" [ref=e41]:
            - list [ref=e42]:
              - listitem [ref=e43]:
                - generic [ref=e44]:
                  - link "Release Notes" [ref=e45] [cursor=pointer]:
                    - /url: /release-notes/
                  - button "Toggle the collapsible sidebar category 'Release Notes'" [ref=e49] [cursor=pointer]
              - listitem [ref=e50]:
                - generic [ref=e51]:
                  - link "Security Bulletins" [ref=e52] [cursor=pointer]:
                    - /url: /security-bulletins/
                  - button "Toggle the collapsible sidebar category 'Security Bulletins'" [ref=e56] [cursor=pointer]
              - listitem [ref=e57]:
                - generic [ref=e58]:
                  - link "What is Palette?" [ref=e59] [cursor=pointer]:
                    - /url: /palette/
                  - button "Toggle the collapsible sidebar category 'What is Palette?'" [ref=e63] [cursor=pointer]
              - listitem [ref=e64]:
                - link "Getting Started" [ref=e65] [cursor=pointer]:
                  - /url: /getting-started/
              - listitem [ref=e69]:
                - generic [ref=e70]:
                  - link "Architecture" [ref=e71] [cursor=pointer]:
                    - /url: /architecture/
                  - button "Toggle the collapsible sidebar category 'Architecture'" [ref=e75] [cursor=pointer]
              - listitem [ref=e76]:
                - generic [ref=e77]:
                  - link "Profiles" [ref=e78] [cursor=pointer]:
                    - /url: /profiles/
                  - button "Toggle the collapsible sidebar category 'Profiles'" [ref=e84] [cursor=pointer]
              - listitem [ref=e85]:
                - generic [ref=e86]:
                  - link "Cluster Templates" [ref=e87] [cursor=pointer]:
                    - /url: /cluster-templates/
                  - button "Toggle the collapsible sidebar category 'Cluster Templates'" [ref=e91] [cursor=pointer]
              - listitem [ref=e92]:
                - generic [ref=e93]:
                  - link "Deployment Modes" [ref=e94] [cursor=pointer]:
                    - /url: /deployment-modes/
                  - button "Toggle the collapsible sidebar category 'Deployment Modes'" [ref=e98] [cursor=pointer]
              - listitem [ref=e99]:
                - generic [ref=e100]:
                  - link "Clusters" [ref=e101] [cursor=pointer]:
                    - /url: /clusters/
                  - button "Toggle the collapsible sidebar category 'Clusters'" [ref=e109] [cursor=pointer]
              - listitem [ref=e110]:
                - generic [ref=e111]:
                  - link "Bring Your Own OS (BYOOS)" [ref=e112] [cursor=pointer]:
                    - /url: /byoos/
                  - button "Toggle the collapsible sidebar category 'Bring Your Own OS (BYOOS)'" [ref=e116] [cursor=pointer]
              - listitem [ref=e117]:
                - generic [ref=e118]:
                  - link "Palette Dev Engine" [ref=e119] [cursor=pointer]:
                    - /url: /devx/
                  - button "Toggle the collapsible sidebar category 'Palette Dev Engine'" [ref=e123] [cursor=pointer]
              - listitem [ref=e124]:
                - generic [ref=e125]:
                  - link "AI Workloads" [ref=e126] [cursor=pointer]:
                    - /url: /ai-workloads/
                  - button "Toggle the collapsible sidebar category 'AI Workloads'" [ref=e130] [cursor=pointer]
              - listitem [ref=e131]:
                - generic [ref=e132]:
                  - link "Virtual Machine Orchestrator" [ref=e133] [cursor=pointer]:
                    - /url: /vm-management/
                  - button "Toggle the collapsible sidebar category 'Virtual Machine Orchestrator'" [ref=e137] [cursor=pointer]
              - listitem [ref=e138]:
                - generic [ref=e139]:
                  - link "Workspaces" [ref=e140] [cursor=pointer]:
                    - /url: /workspace/
                  - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e144] [cursor=pointer]
              - listitem [ref=e145]:
                - generic [ref=e146]:
                  - link "Packs List" [ref=e147] [cursor=pointer]:
                    - /url: /integrations/
                  - button "Toggle the collapsible sidebar category 'Packs List'" [ref=e151] [cursor=pointer]
              - listitem [ref=e152]:
                - generic [ref=e153]:
                  - link "User & Role Management" [ref=e154] [cursor=pointer]:
                    - /url: /user-management/
                  - button "Toggle the collapsible sidebar category 'User & Role Management'" [ref=e158] [cursor=pointer]
              - listitem [ref=e159]:
                - generic [ref=e160]:
                  - link "Registries and Packs" [ref=e161] [cursor=pointer]:
                    - /url: /registries-and-packs/
                  - button "Toggle the collapsible sidebar category 'Registries and Packs'" [ref=e165] [cursor=pointer]
              - listitem [ref=e166]:
                - generic [ref=e167]:
                  - link "Security" [ref=e168] [cursor=pointer]:
                    - /url: /security/
                  - button "Toggle the collapsible sidebar category 'Security'" [ref=e172] [cursor=pointer]
              - listitem [ref=e173]:
                - generic [ref=e174]:
                  - link "Audit Logs" [ref=e175] [cursor=pointer]:
                    - /url: /audit-logs/
                  - button "Toggle the collapsible sidebar category 'Audit Logs'" [ref=e179] [cursor=pointer]
              - listitem [ref=e180]:
                - generic [ref=e181]:
                  - link "Self-Hosted Palette" [ref=e182] [cursor=pointer]:
                    - /url: /enterprise-version/
                  - button "Toggle the collapsible sidebar category 'Self-Hosted Palette'" [ref=e186] [cursor=pointer]
              - listitem [ref=e187]:
                - generic [ref=e188]:
                  - link "Palette VerteX" [ref=e189] [cursor=pointer]:
                    - /url: /vertex/
                  - button "Toggle the collapsible sidebar category 'Palette VerteX'" [ref=e193] [cursor=pointer]
              - listitem [ref=e194]:
                - generic [ref=e195]:
                  - link "Tenant Administration" [ref=e196] [cursor=pointer]:
                    - /url: /tenant-settings/
                  - button "Toggle the collapsible sidebar category 'Tenant Administration'" [ref=e200] [cursor=pointer]
              - listitem [ref=e201]:
                - generic [ref=e202]:
                  - link "Automation" [expanded] [ref=e203] [cursor=pointer]:
                    - /url: /automation/
                  - button "Toggle the collapsible sidebar category 'Automation'" [ref=e207] [cursor=pointer]
                - list [ref=e208]:
                  - listitem [ref=e209]:
                    - generic [ref=e210]:
                      - link "Palette CLI" [ref=e211] [cursor=pointer]:
                        - /url: /automation/palette-cli/
                      - button "Toggle the collapsible sidebar category 'Palette CLI'" [ref=e212] [cursor=pointer]
                  - listitem [ref=e213]:
                    - generic [ref=e214]:
                      - link "Palette Go SDK" [ref=e215] [cursor=pointer]:
                        - /url: /automation/palette-sdk/
                      - button "Toggle the collapsible sidebar category 'Palette Go SDK'" [ref=e216] [cursor=pointer]
                  - listitem [ref=e217]:
                    - link "Terraform" [ref=e218] [cursor=pointer]:
                      - /url: /automation/terraform/
                  - listitem [ref=e219]:
                    - generic [ref=e220]:
                      - link "Crossplane" [ref=e221] [cursor=pointer]:
                        - /url: /automation/crossplane/
                      - button "Toggle the collapsible sidebar category 'Crossplane'" [ref=e222] [cursor=pointer]
                  - listitem [ref=e223]:
                    - generic [ref=e224]:
                      - link "Palette MCP Server" [expanded] [ref=e225] [cursor=pointer]:
                        - /url: /automation/palette-mcp/
                      - button "Toggle the collapsible sidebar category 'Palette MCP Server'" [ref=e226] [cursor=pointer]
                    - list [ref=e227]:
                      - listitem [ref=e228]:
                        - link "Architecture" [ref=e229] [cursor=pointer]:
                          - /url: /automation/palette-mcp/architecture/
                      - listitem [ref=e230]:
                        - link "Set Up Palette MCP Server" [expanded] [ref=e232] [cursor=pointer]:
                          - /url: "#"
                        - list [ref=e233]:
                          - listitem [ref=e234]:
                            - link "Set Up MCP Server with Claude Code" [ref=e235] [cursor=pointer]:
                              - /url: /automation/palette-mcp/setup/mcp-setup-claude/
                          - listitem [ref=e236]:
                            - link "Set Up MCP Server with Cursor" [ref=e237] [cursor=pointer]:
                              - /url: /automation/palette-mcp/setup/mcp-setup-cursor/
                          - listitem [ref=e238]:
                            - link "Set Up MCP Server with Antigravity" [ref=e239] [cursor=pointer]:
                              - /url: /automation/palette-mcp/setup/mcp-setup-antigravity/
                      - listitem [ref=e240]:
                        - link "Palette MCP Server Operations" [ref=e241] [cursor=pointer]:
                          - /url: /automation/palette-mcp/palette-mcp-operations/
                  - listitem [ref=e242]:
                    - link "Documentation MCP Server" [ref=e243] [cursor=pointer]:
                      - /url: /automation/docs-mcp/
              - listitem [ref=e244]:
                - generic [ref=e245]:
                  - link "Troubleshooting" [ref=e246] [cursor=pointer]:
                    - /url: /troubleshooting/
                  - button "Toggle the collapsible sidebar category 'Troubleshooting'" [ref=e250] [cursor=pointer]
              - listitem [ref=e251]:
                - link "Glossary" [ref=e252] [cursor=pointer]:
                  - /url: /glossary-all/
              - listitem [ref=e256]:
                - generic [ref=e257]:
                  - link "Compliance & Legal" [ref=e258] [cursor=pointer]:
                    - /url: /legal-licenses/
                  - button "Toggle the collapsible sidebar category 'Compliance & Legal'" [ref=e262] [cursor=pointer]
              - listitem [ref=e263]:
                - button "Privacy Settings" [ref=e264] [cursor=pointer]
      - main [ref=e267]:
        - generic [ref=e269]:
          - generic [ref=e271]:
            - article [ref=e272]:
              - navigation "Breadcrumbs" [ref=e273]:
                - list [ref=e274]:
                  - listitem [ref=e275]:
                    - link "Home page" [ref=e276] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e279]:
                    - link "Automation" [ref=e280] [cursor=pointer]:
                      - /url: /automation/
                  - listitem [ref=e281]:
                    - link "Palette MCP Server" [ref=e282] [cursor=pointer]:
                      - /url: /automation/palette-mcp/
                  - listitem [ref=e283]:
                    - generic [ref=e284]: Set Up Palette MCP Server
                  - listitem [ref=e285]:
                    - generic [ref=e286]: Set Up MCP Server with Cursor
              - generic [ref=e287]:
                - heading "Set Up MCP Server with Cursor" [level=1] [ref=e289]
                - paragraph [ref=e290]:
                  - text: This guide covers how to setup the
                  - link "Palette MCP server" [ref=e291] [cursor=pointer]:
                    - /url: https://github.com/spectrocloud/palette-agent-toolkit
                  - text: with
                  - link "Cursor" [ref=e292] [cursor=pointer]:
                    - /url: https://cursor.com/get-started
                  - text: .
                - heading [level=2] [ref=e293]:
                  - text: Prerequisites
                  - link "Direct link to Prerequisites" [ref=e294] [cursor=pointer]:
                    - /url: "#prerequisites"
                    - text: "#"
                - list [ref=e295]:
                  - listitem [ref=e296]:
                    - paragraph [ref=e297]: "Ensure the following software is installed locally on your workstation:"
                    - list [ref=e298]:
                      - listitem [ref=e299]:
                        - text: A container engine, such as
                        - link "Docker" [ref=e300] [cursor=pointer]:
                          - /url: https://www.docker.com/products/docker-desktop/
                        - text: or
                        - link "Podman" [ref=e301] [cursor=pointer]:
                          - /url: https://podman.io/docs/installation
                        - text: .
                      - listitem [ref=e302]:
                        - text: Cursor. Refer to the
                        - link "Cursor Download" [ref=e303] [cursor=pointer]:
                          - /url: https://cursor.com/get-started
                        - text: page for more information.
                  - listitem [ref=e304]:
                    - paragraph [ref=e305]: A Palette account.
                  - listitem [ref=e306]:
                    - paragraph [ref=e307]:
                      - text: A Palette API key. Check out the
                      - link "Create API Key" [ref=e308] [cursor=pointer]:
                        - /url: /user-management/authentication/api-key/create-api-key/
                      - text: guide for more information.
                - heading [level=2] [ref=e309]:
                  - text: Setup
                  - link "Direct link to Setup" [ref=e310] [cursor=pointer]:
                    - /url: "#setup"
                    - text: "#"
                - list [ref=e311]:
                  - listitem [ref=e312]:
                    - paragraph [ref=e313]: Open a terminal session on your local machine.
                  - listitem [ref=e314]:
                    - paragraph [ref=e315]:
                      - text: (Optional) To save the secrets you need to configure the Palette MCP server in a file rather than pass them directly as variables, create an
                      - code [ref=e316]: .env-mcp
                      - text: file. The file approach is more secure and manageable.
                    - list [ref=e317]:
                      - listitem [ref=e318]:
                        - paragraph [ref=e319]:
                          - text: Issue the following command to create the
                          - code [ref=e320]: .env-mcp
                          - text: file in your home directory under the
                          - code [ref=e321]: .palette
                          - text: folder.
                        - generic [ref=e323]:
                          - code [ref=e325]:
                            - generic [ref=e326]: mkdir -p ~/.palette
                            - generic [ref=e327]: touch ~/.palette/.env-mcp
                          - button "Copy code to clipboard" [ref=e329] [cursor=pointer]
                      - listitem [ref=e335]:
                        - paragraph [ref=e336]:
                          - text: Populate the
                          - code [ref=e337]: .env-mcp
                          - text: file with the following required values. Refer to the
                          - link "Server Configuration" [ref=e338] [cursor=pointer]:
                            - /url: /automation/palette-mcp/architecture/#server-configuration
                          - text: section for further details on the MCP server configuration values.
                        - generic [ref=e340]:
                          - code [ref=e342]:
                            - generic [ref=e343]: cat << EOF > ~/.palette/.env-mcp
                            - generic [ref=e344]: PALETTE_HOST=<palette-api-endpoint>
                            - generic [ref=e345]: PALETTE_API_KEY=<palette-api-key>
                            - generic [ref=e346]: EOF
                            - generic [ref=e347]: chmod 600 ~/.palette/.env-mcp
                          - button "Copy code to clipboard" [ref=e349] [cursor=pointer]
                        - generic [ref=e355]:
                          - generic [ref=e356]: info
                          - paragraph [ref=e361]:
                            - text: By default, the server operates at the tenant scope. Every call sees results across every project that your credentials can access. To scope a request to a single project, mention the project by name or UID in your prompt instead of setting an environment variable; the assistant passes it as that call's
                            - code [ref=e362]: project_uid
                            - text: argument.
                  - listitem [ref=e363]:
                    - paragraph [ref=e364]:
                      - text: Issue the following command to create a folder to store
                      - link "kubeconfig" [ref=e365] [cursor=pointer]:
                        - /url: /clusters/cluster-management/kubeconfig/
                      - text: files.
                    - paragraph [ref=e366]:
                      - text: Replace
                      - code [ref=e367]: <local-path>
                      - text: with any folder on your machine.
                    - generic [ref=e369]:
                      - code [ref=e371]:
                        - generic [ref=e372]: mkdir -p /<local-path>/kubeconfig
                      - button "Copy code to clipboard" [ref=e374] [cursor=pointer]
                - list [ref=e380]:
                  - listitem [ref=e381]:
                    - paragraph [ref=e382]:
                      - text: Open Cursor on your local machine. Navigate to
                      - strong [ref=e383]: Settings
                      - text: ">"
                      - strong [ref=e384]: Cursor Settings
                      - text: ">"
                      - strong [ref=e385]: Tools & MCP
                      - text: .
                  - listitem [ref=e386]:
                    - paragraph [ref=e387]:
                      - text: Select
                      - strong [ref=e388]: Add Custom MCP
                      - text: . The
                      - code [ref=e389]: mcp.json
                      - text: file opens.
                  - listitem [ref=e390]:
                    - paragraph [ref=e391]:
                      - text: Paste the following snippet in the file, replacing the placeholders with your local path values. Ensure that you provide full filepaths for the
                      - code [ref=e392]: kubeconfig
                      - text: folder and
                      - code [ref=e393]: .env-mcp
                      - text: file, if you have configured one.
                    - paragraph [ref=e394]:
                      - text: If you want to use Podman, replace the command
                      - code [ref=e395]: "\"docker\""
                      - text: with
                      - code [ref=e396]: "\"podman\""
                      - text: .
                    - generic [ref=e397]:
                      - tablist [ref=e398]:
                        - tab ".env-mcp File" [selected] [ref=e399] [cursor=pointer]
                        - tab "Environment Variables" [ref=e400] [cursor=pointer]
                      - tabpanel [ref=e402]:
                        - generic [ref=e404]:
                          - code [ref=e406]:
                            - generic [ref=e407]: "\"mcpServers\": {"
                            - generic [ref=e408]: "\"palette\": {"
                            - generic [ref=e409]: "\"command\": \"docker\","
                            - generic [ref=e410]: "\"args\": ["
                            - generic [ref=e411]: "\"run\","
                            - generic [ref=e412]: "\"--rm\","
                            - generic [ref=e413]: "\"-i\","
                            - generic [ref=e414]: "\"--pull\","
                            - generic [ref=e415]: "\"always\","
                            - generic [ref=e416]: "\"--mount\","
                            - generic [ref=e417]: "\"type=bind,source=/<local-path>/kubeconfig,target=/tmp/kubeconfig\","
                            - generic [ref=e418]: "\"--env-file\","
                            - generic [ref=e419]: "\"/<local-path>/.palette/.env-mcp\","
                            - generic [ref=e420]: "\"public.ecr.aws/palette-ai/palette-mcp-server:latest\""
                            - generic [ref=e421]: "]"
                            - generic [ref=e422]: "}"
                            - generic [ref=e423]: "}"
                          - generic [ref=e424]:
                            - button "Toggle word wrap" [ref=e425] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e428] [cursor=pointer]
                    - generic [ref=e434]:
                      - generic [ref=e435]: info
                      - paragraph [ref=e440]:
                        - text: To enable write operations, such as create, update, or delete tools, append
                        - code [ref=e441]: "\"--allow-write\""
                        - text: to the
                        - code [ref=e442]: args
                        - text: array after the image name. By default, the server starts in read-only mode.
                    - generic [ref=e443]:
                      - generic [ref=e444]: warning
                      - paragraph [ref=e449]:
                        - text: A kubeconfig contains cluster credentials. When you retrieve one with
                        - code [ref=e450]: read_cluster_kubeconfig
                        - text: ", pass"
                        - code [ref=e451]: write_path
                        - text: (requires
                        - code [ref=e452]: "--allow-write"
                        - text: ) to have the server save it locally with
                        - code [ref=e453]: "0600"
                        - text: permissions, and treat the saved file as sensitive.
                  - listitem [ref=e454]:
                    - paragraph [ref=e455]:
                      - text: Save the
                      - code [ref=e456]: mcp.json
                      - text: file and close it.
                  - listitem [ref=e457]:
                    - paragraph [ref=e458]:
                      - text: Navigate to
                      - strong [ref=e459]: Settings
                      - text: ">"
                      - strong [ref=e460]: Cursor Settings
                      - text: ">"
                      - strong [ref=e461]: Tools & MCP
                      - text: . Ensure that the
                      - strong [ref=e462]: palette
                      - text: MCP server is set up and enabled.
                    - paragraph [ref=e463]:
                      - img "Palette MCP setup success cursor" [ref=e464]
                  - listitem [ref=e465]:
                    - paragraph [ref=e466]:
                      - text: Install the four Palette diagnostic skills (
                      - code [ref=e467]: diagnose-cluster
                      - text: ","
                      - code [ref=e468]: diagnose-edge
                      - text: ","
                      - code [ref=e469]: health-overview
                      - text: ", and"
                      - code [ref=e470]: access-review
                      - text: ) from the Palette Agent Toolkit repository.
                    - generic [ref=e472]:
                      - code [ref=e474]:
                        - generic [ref=e475]: npx skills add github.com/spectrocloud/palette-agent-toolkit/skills
                      - generic [ref=e476]:
                        - button "Toggle word wrap" [ref=e477] [cursor=pointer]
                        - button "Copy code to clipboard" [ref=e480] [cursor=pointer]
                  - listitem [ref=e486]:
                    - paragraph [ref=e487]:
                      - text: (Optional) We recommend adding an
                      - link "Agent Skill" [ref=e488] [cursor=pointer]:
                        - /url: https://cursor.com/docs/skills
                      - text: to enable Cursor to use kubeconfig files retrieved with
                      - code [ref=e489]: read_cluster_kubeconfig
                      - text: to access clusters, if you plan to use the files in ad-hoc
                      - code [ref=e490]: kubectl
                      - text: workflows.
                    - paragraph [ref=e491]: Issue the following command to create a new file for your Palette skill.
                    - generic [ref=e493]:
                      - code [ref=e495]:
                        - generic [ref=e496]: touch ~/.cursor/skills/palette-mcp-guidance.md
                      - button "Copy code to clipboard" [ref=e498] [cursor=pointer]
                    - paragraph [ref=e504]:
                      - text: Open the file in your preferred editor and paste the following snippet into it. Replace the
                      - code [ref=e505]: <local-path>
                      - text: placeholder with a directory where you want to store kubeconfig files.
                    - generic [ref=e507]:
                      - code [ref=e509]:
                        - generic [ref=e510]: "# Palette MCP Server"
                        - generic [ref=e511]: "The Palette MCP server is a tool that you can use to interact with the Palette platform and its API. The MCP server is active as a container or a native binary and is accessible via the MCP protocol. A few things to keep in mind:"
                        - generic [ref=e512]: "- When you retrieve a cluster kubeconfig with the `read_cluster_kubeconfig` tool, save the file to a local directory on your machine located at `<local-path>/kubeconfig`."
                        - generic [ref=e513]: "Set the KUBECONFIG environment variable to the local filesystem path or use the `kubectl` command with the `--kubeconfig` flag, but ensure the path is correct."
                      - generic [ref=e514]:
                        - button "Toggle word wrap" [ref=e515] [cursor=pointer]
                        - button "Copy code to clipboard" [ref=e518] [cursor=pointer]
                - paragraph [ref=e524]: You can now use the Palette MCP server with Cursor.
                - heading [level=2] [ref=e525]:
                  - text: Validation
                  - link "Direct link to Validation" [ref=e526] [cursor=pointer]:
                    - /url: "#validation"
                    - text: "#"
                - list [ref=e527]:
                  - listitem [ref=e528]:
                    - paragraph [ref=e529]: Open Cursor on your local machine.
                  - listitem [ref=e530]:
                    - paragraph [ref=e531]:
                      - text: Open the Cursor Chat sidebar using the shortcut
                      - strong [ref=e532]: CMD + L
                      - text: or
                      - strong [ref=e533]: CTRL + L
                      - text: . Send a query about your Palette environment to check if your MCP server is connected to Palette.
                    - paragraph [ref=e534]: For example, you can ask "How many clusters do I have in Palette?" to learn more about your Palette clusters.
                    - generic [ref=e535]:
                      - generic [ref=e536]: Example Output
                      - generic [ref=e537]:
                        - code [ref=e539]:
                          - generic [ref=e540]: ❯ How many clusters do I have in Palette?
                          - generic [ref=e541]: From your Palette account (via the Palette MCP read_clusters call), you currently have 1 cluster.
                          - generic [ref=e542]: "| Name | State |"
                          - generic [ref=e543]: "| aws-cluster-test | Running |"
                        - button "Toggle word wrap" [ref=e545] [cursor=pointer]
                - generic [ref=e548]:
                  - generic [ref=e549]: info
                  - paragraph [ref=e554]:
                    - text: To enable write tools, such as create, update, and delete, append
                    - code [ref=e555]: "\"--allow-write\""
                    - text: to the
                    - code [ref=e556]: args
                    - text: array in
                    - code [ref=e557]: mcp.json
                    - text: after the image name. By default, the server starts in read-only mode.
                - heading [level=2] [ref=e558]:
                  - text: Next Steps
                  - link "Direct link to Next Steps" [ref=e559] [cursor=pointer]:
                    - /url: "#next-steps"
                    - text: "#"
                - paragraph [ref=e560]:
                  - text: Refer to the
                  - link "Palette MCP Server Operations" [ref=e561] [cursor=pointer]:
                    - /url: /automation/palette-mcp/palette-mcp-operations/
                  - text: page for further examples on how to leverage the functionality of the MCP server.
              - generic [ref=e562]:
                - generic [ref=e564]:
                  - text: "Tags:"
                  - list [ref=e565]:
                    - listitem [ref=e566]:
                      - link "ai" [ref=e567] [cursor=pointer]:
                        - /url: /tags/ai/
                    - listitem [ref=e568]:
                      - link "mcp" [ref=e569] [cursor=pointer]:
                        - /url: /tags/mcp/
                    - listitem [ref=e570]:
                      - link "automation" [ref=e571] [cursor=pointer]:
                        - /url: /tags/automation/
                - link "Edit this page" [ref=e574] [cursor=pointer]:
                  - /url: https://github.com/spectrocloud/librarium/blob/master/docs/docs-content/automation/palette-mcp/setup/mcp-setup-cursor.md
            - navigation "Docs pages" [ref=e579]:
              - link "Previous « Set Up MCP Server with Claude Code" [ref=e580] [cursor=pointer]:
                - /url: /automation/palette-mcp/setup/mcp-setup-claude/
                - generic [ref=e581]: Previous
                - generic [ref=e582]: « Set Up MCP Server with Claude Code
              - link "Next Set Up MCP Server with Antigravity »" [ref=e583] [cursor=pointer]:
                - /url: /automation/palette-mcp/setup/mcp-setup-antigravity/
                - generic [ref=e584]: Next
                - generic [ref=e585]: Set Up MCP Server with Antigravity »
          - list [ref=e588]:
            - listitem [ref=e589]:
              - link "Prerequisites" [ref=e590] [cursor=pointer]:
                - /url: "#prerequisites"
            - listitem [ref=e591]:
              - link "Setup" [ref=e592] [cursor=pointer]:
                - /url: "#setup"
            - listitem [ref=e593]:
              - link "Validation" [ref=e594] [cursor=pointer]:
                - /url: "#validation"
            - listitem [ref=e595]:
              - link "Next Steps" [ref=e596] [cursor=pointer]:
                - /url: "#next-steps"
  - button [ref=e597] [cursor=pointer]:
    - generic [ref=e600]:
      - img "Project Logo" [ref=e601]
      - paragraph [ref=e602]: Ask AI
```

# Test source

```ts
  1  | import * as fs from "fs";
  2  | import { test, expect } from "@playwright/test";
  3  | import { extractSitemapPathnames, WaitForDocusaurusHydration } from "./utils";
  4  | import excludeList from "./exclude.json";
  5  | 
  6  | const siteUrl = "http://localhost:3000";
  7  | const sitemapPath = "build/sitemap.xml";
  8  | const stylesheetPath = "visuals/screenshot.css";
  9  | const stylesheet = fs.readFileSync(stylesheetPath).toString();
  10 | 
  11 | test.describe.configure({ mode: "parallel" });
  12 | 
  13 | function isVersionedDocsPathname(pathname: string, excludeList: string[]): boolean {
  14 |   if (
  15 |     excludeList.some((excludedPath) => {
  16 |       if (excludedPath.endsWith("/*")) {
  17 |         // Let's remove the trailing "/*" to match sub-paths
  18 |         const basePath = excludedPath.slice(0, -2);
  19 |         // Exclude sub-paths only, not the index page
  20 |         return pathname.startsWith(basePath) && pathname !== `${basePath}/`;
  21 |       }
  22 |       // This is an exact match
  23 |       return pathname === excludedPath;
  24 |     })
  25 |   ) {
  26 |     return false;
  27 |   }
  28 | 
  29 |   // Additional exclusion criteria
  30 |   if (pathname.startsWith("/api/") || pathname.match(/\/\d+\.\d+\.x\//)) {
  31 |     return false;
  32 |   }
  33 | 
  34 |   return true;
  35 | }
  36 | 
  37 | function screenshotPathname(pathname: string) {
  38 |   test(`pathname ${pathname}`, async ({ page }) => {
  39 |     console.log(`Taking screenshot of ${pathname}`);
  40 |     const url = siteUrl + pathname;
  41 |     await page.goto(url);
  42 |     await page.waitForFunction(WaitForDocusaurusHydration);
  43 |     await page.waitForLoadState("domcontentloaded");
  44 |     await page.addStyleTag({ content: stylesheet });
  45 |     await page.waitForTimeout(1000); // Waits for 1000 milliseconds
> 46 |     await expect(page).toHaveScreenshot({ fullPage: true, timeout: 10000 });
     |                        ^ Error: expect(page).toHaveScreenshot(expected) failed
  47 |   });
  48 | }
  49 | 
  50 | test.describe("Docs screenshots", () => {
  51 |   const pathnames = extractSitemapPathnames(sitemapPath).filter((pathname) =>
  52 |     isVersionedDocsPathname(pathname, excludeList)
  53 |   );
  54 | 
  55 |   pathnames.forEach(screenshotPathname);
  56 | });
  57 | 
```