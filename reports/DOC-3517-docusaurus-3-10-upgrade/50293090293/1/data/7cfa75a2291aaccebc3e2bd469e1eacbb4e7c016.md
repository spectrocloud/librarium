# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.docs.spec.ts >> Docs screenshots >> pathname /clusters/edge/cluster-management/upgrade-behavior/
- Location: visuals/screenshot.docs.spec.ts:38:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  Expected an image 1280px by 7505px, received 1280px by 7501px. 188030 pixels (ratio 0.02 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - Expected an image 1280px by 7505px, received 1280px by 7501px. 188030 pixels (ratio 0.02 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - Expected an image 1280px by 7505px, received 1280px by 7501px. 188030 pixels (ratio 0.02 of all image pixels) are different.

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
                  - link "Clusters" [expanded] [ref=e101] [cursor=pointer]:
                    - /url: /clusters/
                  - button "Toggle the collapsible sidebar category 'Clusters'" [ref=e109] [cursor=pointer]
                - list [ref=e110]:
                  - listitem [ref=e111]:
                    - generic [ref=e112]:
                      - link "Public Cloud Clusters" [ref=e113] [cursor=pointer]:
                        - /url: /clusters/public-cloud/
                      - button "Toggle the collapsible sidebar category 'Public Cloud Clusters'" [ref=e117] [cursor=pointer]
                  - listitem [ref=e118]:
                    - generic [ref=e119]:
                      - link "Data Center Clusters" [ref=e120] [cursor=pointer]:
                        - /url: /clusters/data-center/
                      - button "Toggle the collapsible sidebar category 'Data Center Clusters'" [ref=e124] [cursor=pointer]
                  - listitem [ref=e125]:
                    - generic [ref=e126]:
                      - link "Edge" [expanded] [ref=e127] [cursor=pointer]:
                        - /url: /clusters/edge/
                      - button "Toggle the collapsible sidebar category 'Edge'" [ref=e131] [cursor=pointer]
                    - list [ref=e132]:
                      - listitem [ref=e133]:
                        - generic [ref=e134]:
                          - link "Architecture" [ref=e135] [cursor=pointer]:
                            - /url: /clusters/edge/architecture/
                          - button "Toggle the collapsible sidebar category 'Architecture'" [ref=e136] [cursor=pointer]
                      - listitem [ref=e137]:
                        - link "Hardware Requirements" [ref=e138] [cursor=pointer]:
                          - /url: /clusters/edge/hardware-requirements/
                      - listitem [ref=e139]:
                        - link "Deployment Lifecycle" [ref=e140] [cursor=pointer]:
                          - /url: /clusters/edge/edge-native-lifecycle/
                      - listitem [ref=e141]:
                        - generic [ref=e142]:
                          - link "Trusted Boot" [ref=e143] [cursor=pointer]:
                            - /url: /clusters/edge/trusted-boot/
                          - button "Toggle the collapsible sidebar category 'Trusted Boot'" [ref=e144] [cursor=pointer]
                      - listitem [ref=e145]:
                        - link "Edge Compatibility Matrix" [ref=e146] [cursor=pointer]:
                          - /url: /clusters/edge/edge-compatibility-matrix/
                      - listitem [ref=e147]:
                        - generic [ref=e148]:
                          - link "Install Configuration" [ref=e149] [cursor=pointer]:
                            - /url: /clusters/edge/edge-configuration/
                          - button "Toggle the collapsible sidebar category 'Install Configuration'" [ref=e150] [cursor=pointer]
                      - listitem [ref=e151]:
                        - generic [ref=e152]:
                          - link "EdgeForge Workflow" [ref=e153] [cursor=pointer]:
                            - /url: /clusters/edge/edgeforge-workflow/
                          - button "Toggle the collapsible sidebar category 'EdgeForge Workflow'" [ref=e154] [cursor=pointer]
                      - listitem [ref=e155]:
                        - generic [ref=e156]:
                          - link "Local UI" [ref=e157] [cursor=pointer]:
                            - /url: /clusters/edge/local-ui/
                          - button "Toggle the collapsible sidebar category 'Local UI'" [ref=e158] [cursor=pointer]
                      - listitem [ref=e159]:
                        - generic [ref=e160]:
                          - link "Deployment" [ref=e161] [cursor=pointer]:
                            - /url: /clusters/edge/site-deployment/
                          - button "Toggle the collapsible sidebar category 'Deployment'" [ref=e162] [cursor=pointer]
                      - listitem [ref=e163]:
                        - generic [ref=e164]:
                          - link "Cluster Management" [expanded] [ref=e165] [cursor=pointer]:
                            - /url: /clusters/edge/cluster-management/
                          - button "Toggle the collapsible sidebar category 'Cluster Management'" [ref=e166] [cursor=pointer]
                        - list [ref=e167]:
                          - listitem [ref=e168]:
                            - link "Connect to Edge Host Using Remote Shell" [ref=e169] [cursor=pointer]:
                              - /url: /clusters/edge/cluster-management/remote-shell/
                          - listitem [ref=e170]:
                            - link "Edge Cluster Upgrade Behavior" [ref=e171] [cursor=pointer]:
                              - /url: /clusters/edge/cluster-management/upgrade-behavior/
                          - listitem [ref=e172]:
                            - link "Renew Certificates for Local Clusters" [ref=e173] [cursor=pointer]:
                              - /url: /clusters/edge/cluster-management/certificate-renewal/
                          - listitem [ref=e174]:
                            - link "Configure Palette Agent Version" [ref=e175] [cursor=pointer]:
                              - /url: /clusters/edge/cluster-management/agent-upgrade-airgap/
                          - listitem [ref=e176]:
                            - link "Reset Host via Terminal" [ref=e177] [cursor=pointer]:
                              - /url: /clusters/edge/cluster-management/reset-host/
                          - listitem [ref=e178]:
                            - link "Replace a Failed Node" [ref=e179] [cursor=pointer]:
                              - /url: /clusters/edge/cluster-management/replace-failed-node/
                          - listitem [ref=e180]:
                            - link "Replace a Control Plane Edge Host" [ref=e181] [cursor=pointer]:
                              - /url: /clusters/edge/cluster-management/control-plane-host-replacement/
                          - listitem [ref=e182]:
                            - link "Skip Node Draining" [ref=e183] [cursor=pointer]:
                              - /url: /clusters/edge/cluster-management/skip-draining/
                          - listitem [ref=e184]:
                            - link "Configure OS Upgrade Timeout" [ref=e185] [cursor=pointer]:
                              - /url: /clusters/edge/cluster-management/os-upgrade-timeout/
                          - listitem [ref=e186]:
                            - link "Lock Profile Updates" [ref=e187] [cursor=pointer]:
                              - /url: /clusters/edge/cluster-management/lock-profile-updates/
                      - listitem [ref=e188]:
                        - generic [ref=e189]:
                          - link "Networking" [ref=e190] [cursor=pointer]:
                            - /url: /clusters/edge/networking/
                          - button "Toggle the collapsible sidebar category 'Networking'" [ref=e191] [cursor=pointer]
                      - listitem [ref=e192]:
                        - generic [ref=e193]:
                          - link "Third Party Integrations" [ref=e194] [cursor=pointer]:
                            - /url: /clusters/edge/third-party-integrations/
                          - button "Toggle the collapsible sidebar category 'Third Party Integrations'" [ref=e195] [cursor=pointer]
                  - listitem [ref=e196]:
                    - generic [ref=e197]:
                      - link "Palette Virtual Clusters" [ref=e198] [cursor=pointer]:
                        - /url: /clusters/palette-virtual-clusters/
                      - button "Toggle the collapsible sidebar category 'Palette Virtual Clusters'" [ref=e202] [cursor=pointer]
                  - listitem [ref=e203]:
                    - generic [ref=e204]:
                      - link "Imported Clusters" [ref=e205] [cursor=pointer]:
                        - /url: /clusters/imported-clusters/
                      - button "Toggle the collapsible sidebar category 'Imported Clusters'" [ref=e209] [cursor=pointer]
                  - listitem [ref=e210]:
                    - generic [ref=e211]:
                      - link "Manage Clusters" [ref=e212] [cursor=pointer]:
                        - /url: /clusters/cluster-management/
                      - button "Toggle the collapsible sidebar category 'Manage Clusters'" [ref=e216] [cursor=pointer]
                  - listitem [ref=e217]:
                    - generic [ref=e218]:
                      - link "Cluster Groups" [ref=e219] [cursor=pointer]:
                        - /url: /clusters/cluster-groups/
                      - button "Toggle the collapsible sidebar category 'Cluster Groups'" [ref=e223] [cursor=pointer]
                  - listitem [ref=e224]:
                    - generic [ref=e225]:
                      - link "Private Cloud Gateway" [ref=e226] [cursor=pointer]:
                        - /url: /clusters/pcg/
                      - button "Toggle the collapsible sidebar category 'Private Cloud Gateway'" [ref=e230] [cursor=pointer]
              - listitem [ref=e231]:
                - generic [ref=e232]:
                  - link "Bring Your Own OS (BYOOS)" [ref=e233] [cursor=pointer]:
                    - /url: /byoos/
                  - button "Toggle the collapsible sidebar category 'Bring Your Own OS (BYOOS)'" [ref=e237] [cursor=pointer]
              - listitem [ref=e238]:
                - generic [ref=e239]:
                  - link "Palette Dev Engine" [ref=e240] [cursor=pointer]:
                    - /url: /devx/
                  - button "Toggle the collapsible sidebar category 'Palette Dev Engine'" [ref=e244] [cursor=pointer]
              - listitem [ref=e245]:
                - generic [ref=e246]:
                  - link "AI Workloads" [ref=e247] [cursor=pointer]:
                    - /url: /ai-workloads/
                  - button "Toggle the collapsible sidebar category 'AI Workloads'" [ref=e251] [cursor=pointer]
              - listitem [ref=e252]:
                - generic [ref=e253]:
                  - link "Virtual Machine Orchestrator" [ref=e254] [cursor=pointer]:
                    - /url: /vm-management/
                  - button "Toggle the collapsible sidebar category 'Virtual Machine Orchestrator'" [ref=e258] [cursor=pointer]
              - listitem [ref=e259]:
                - generic [ref=e260]:
                  - link "Workspaces" [ref=e261] [cursor=pointer]:
                    - /url: /workspace/
                  - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e265] [cursor=pointer]
              - listitem [ref=e266]:
                - generic [ref=e267]:
                  - link "Packs List" [ref=e268] [cursor=pointer]:
                    - /url: /integrations/
                  - button "Toggle the collapsible sidebar category 'Packs List'" [ref=e272] [cursor=pointer]
              - listitem [ref=e273]:
                - generic [ref=e274]:
                  - link "User & Role Management" [ref=e275] [cursor=pointer]:
                    - /url: /user-management/
                  - button "Toggle the collapsible sidebar category 'User & Role Management'" [ref=e279] [cursor=pointer]
              - listitem [ref=e280]:
                - generic [ref=e281]:
                  - link "Registries and Packs" [ref=e282] [cursor=pointer]:
                    - /url: /registries-and-packs/
                  - button "Toggle the collapsible sidebar category 'Registries and Packs'" [ref=e286] [cursor=pointer]
              - listitem [ref=e287]:
                - generic [ref=e288]:
                  - link "Security" [ref=e289] [cursor=pointer]:
                    - /url: /security/
                  - button "Toggle the collapsible sidebar category 'Security'" [ref=e293] [cursor=pointer]
              - listitem [ref=e294]:
                - generic [ref=e295]:
                  - link "Audit Logs" [ref=e296] [cursor=pointer]:
                    - /url: /audit-logs/
                  - button "Toggle the collapsible sidebar category 'Audit Logs'" [ref=e300] [cursor=pointer]
              - listitem [ref=e301]:
                - generic [ref=e302]:
                  - link "Self-Hosted Palette" [ref=e303] [cursor=pointer]:
                    - /url: /enterprise-version/
                  - button "Toggle the collapsible sidebar category 'Self-Hosted Palette'" [ref=e307] [cursor=pointer]
              - listitem [ref=e308]:
                - generic [ref=e309]:
                  - link "Palette VerteX" [ref=e310] [cursor=pointer]:
                    - /url: /vertex/
                  - button "Toggle the collapsible sidebar category 'Palette VerteX'" [ref=e314] [cursor=pointer]
              - listitem [ref=e315]:
                - generic [ref=e316]:
                  - link "Tenant Administration" [ref=e317] [cursor=pointer]:
                    - /url: /tenant-settings/
                  - button "Toggle the collapsible sidebar category 'Tenant Administration'" [ref=e321] [cursor=pointer]
              - listitem [ref=e322]:
                - generic [ref=e323]:
                  - link "Automation" [ref=e324] [cursor=pointer]:
                    - /url: /automation/
                  - button "Toggle the collapsible sidebar category 'Automation'" [ref=e328] [cursor=pointer]
              - listitem [ref=e329]:
                - generic [ref=e330]:
                  - link "Troubleshooting" [ref=e331] [cursor=pointer]:
                    - /url: /troubleshooting/
                  - button "Toggle the collapsible sidebar category 'Troubleshooting'" [ref=e335] [cursor=pointer]
              - listitem [ref=e336]:
                - link "Glossary" [ref=e337] [cursor=pointer]:
                  - /url: /glossary-all/
              - listitem [ref=e341]:
                - generic [ref=e342]:
                  - link "Compliance & Legal" [ref=e343] [cursor=pointer]:
                    - /url: /legal-licenses/
                  - button "Toggle the collapsible sidebar category 'Compliance & Legal'" [ref=e347] [cursor=pointer]
              - listitem [ref=e348]:
                - button "Privacy Settings" [ref=e349] [cursor=pointer]
      - main [ref=e352]:
        - generic [ref=e354]:
          - generic [ref=e356]:
            - article [ref=e357]:
              - navigation "Breadcrumbs" [ref=e358]:
                - list [ref=e359]:
                  - listitem [ref=e360]:
                    - link "Home page" [ref=e361] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e364]:
                    - link "Clusters" [ref=e365] [cursor=pointer]:
                      - /url: /clusters/
                  - listitem [ref=e366]:
                    - link "Edge" [ref=e367] [cursor=pointer]:
                      - /url: /clusters/edge/
                  - listitem [ref=e368]:
                    - link "Cluster Management" [ref=e369] [cursor=pointer]:
                      - /url: /clusters/edge/cluster-management/
                  - listitem [ref=e370]:
                    - generic [ref=e371]: Edge Cluster Upgrade Behavior
              - generic [ref=e372]:
                - heading "Edge Cluster Upgrade Behavior" [level=1] [ref=e374]
                - paragraph [ref=e375]:
                  - text: When you update an active Edge cluster's profile, Palette will upgrade the active cluster to the latest version of the profile. Depending on the nature of the change, implementing an upgrade might involve repaving a cluster, rebooting a cluster, restarting services, or doing nothing. For more information about cluster repaves, refer to
                  - link "Repave Behavior and Configurations" [ref=e376] [cursor=pointer]:
                    - /url: /clusters/cluster-management/node-pool/#repave-behavior-and-configuration
                  - text: . For more information about how to update a cluster profile, refer to
                  - link "Update a Cluster" [ref=e377] [cursor=pointer]:
                    - /url: /clusters/cluster-management/cluster-updates/
                  - text: .
                - generic [ref=e378]:
                  - generic [ref=e379]: warning
                  - list [ref=e384]:
                    - listitem [ref=e385]: If a cluster's Kubernetes service is down, updates to the cluster's profile will not get applied to the cluster. You must fix the issue impacting the Kubernetes service first. Once the Kubernetes service is back to being operational, the Palette agent will apply the updates from the cluster profile to the cluster.
                - heading [level=2] [ref=e386]:
                  - text: Known Issues
                  - link "Direct link to Known Issues" [ref=e387] [cursor=pointer]:
                    - /url: "#known-issues"
                    - text: "#"
                - list [ref=e388]:
                  - listitem [ref=e389]:
                    - text: For RKE2 clusters, updates to the
                    - code [ref=e390]: stages.*
                    - text: section in the Operating System (OS) and the Kubernetes pack of the cluster profile will trigger a repave instead of a reboot. The only exception is changes to the
                    - code [ref=e391]: stages.reconcile.*
                    - text: section, which will behave as expected and trigger a configuration reload.
                - heading [level=2] [ref=e392]:
                  - text: A/B Partitioning in Upgrades
                  - link "Direct link to A/B Partitioning in Upgrades" [ref=e393] [cursor=pointer]:
                    - /url: "#ab-partitioning-in-upgrades"
                    - text: "#"
                - paragraph [ref=e394]: "Edge clusters created with Kairos-based provider images use A/B system partitions to handle upgrades. In an A/B partitions system, the Edge host retains two bootable partitions: an active partition and a passive partition. In a normal startup sequence, the bootloader will load the active image. In the event that the active image is not bootable, the bootloader will load the passive image."
                - paragraph [ref=e395]: During upgrades, the image that the cluster is upgrading to becomes a transitional image. When the upgrade is successful, the transitional image becomes the new active image, while the old active image becomes the new passive image. The old passive image is then discarded.
                - paragraph [ref=e396]:
                  - img "Diagram of the A/B Partition upgrade process" [ref=e397]
                - heading [level=2] [ref=e398]:
                  - text: Upgrade Behaviors
                  - link "Direct link to Upgrade Behaviors" [ref=e399] [cursor=pointer]:
                    - /url: "#upgrade-behaviors"
                    - text: "#"
                - paragraph [ref=e400]: A cluster could respond to an upgrade in several ways. The table below lists the potential upgrade behaviors you could encounter.
                - table [ref=e401]:
                  - rowgroup [ref=e402]:
                    - row [ref=e403]:
                      - columnheader "Upgrade Behavior" [ref=e404]
                      - columnheader "Description" [ref=e405]
                  - rowgroup [ref=e406]:
                    - row [ref=e407]:
                      - cell "Repave" [ref=e408]
                      - cell "Repaves all nodes in the cluster, starting with the control plane." [ref=e409]
                    - row [ref=e410]:
                      - cell "Reboot" [ref=e411]
                      - cell "Reboots all nodes in the cluster, starting with the control plane." [ref=e412]
                    - row [ref=e413]:
                      - cell "Service restart" [ref=e414]
                      - cell "Restarts specific services in all nodes in the cluster, starting with the control plane." [ref=e415]
                    - row [ref=e416]:
                      - cell "Configuration reload" [ref=e417]
                      - cell [ref=e418]:
                        - text: Updates the configurations without needing to restart services or the node. This is only triggered when you update
                        - code [ref=e419]: stage.reconcile.*
                        - text: in the Operating System (OS) layer.
                    - row [ref=e420]:
                      - cell "No operations (No-op)" [ref=e421]
                      - cell "Acknowledges the update request but does nothing." [ref=e422]
                - heading [level=2] [ref=e423]:
                  - text: Upgrade Behavior by Change Location
                  - link "Direct link to Upgrade Behavior by Change Location" [ref=e424] [cursor=pointer]:
                    - /url: "#upgrade-behavior-by-change-location"
                    - text: "#"
                - paragraph [ref=e425]: Updates in the OS or Kubernetes layers can trigger different upgrade behaviors depending on the exact values changed.
                - heading [level=3] [ref=e426]:
                  - text: OS Layer
                  - link "Direct link to OS Layer" [ref=e427] [cursor=pointer]:
                    - /url: "#os-layer"
                    - text: "#"
                - table [ref=e428]:
                  - rowgroup [ref=e429]:
                    - row [ref=e430]:
                      - columnheader "Repave" [ref=e431]
                      - columnheader "Reboot" [ref=e432]
                      - columnheader "Service Restart" [ref=e433]
                      - columnheader "No-op" [ref=e434]
                  - rowgroup [ref=e435]:
                    - row [ref=e436]:
                      - cell [ref=e437]:
                        - text: "-"
                        - code [ref=e438]: options.system.uri
                      - cell [ref=e439]:
                        - text: "-"
                        - code [ref=e440]: stages.rootfs.*
                        - text: "-"
                        - code [ref=e441]: stages.initramfs.*
                        - text: "-"
                        - code [ref=e442]: stages.boot.*
                        - text: "-"
                        - code [ref=e443]: stages.fs.*
                        - text: "-"
                        - code [ref=e444]: stages.network.*
                        - text: "-"
                        - code [ref=e445]: stages.after-install.*
                        - text: "-"
                        - code [ref=e446]: stages.after-install-chroot.*
                        - text: "-"
                        - code [ref=e447]: stages.after-upgrade.*
                        - text: "-"
                        - code [ref=e448]: stages.after-upgrade-chroot.*
                        - text: "-"
                        - code [ref=e449]: stages.after-reset.*
                        - text: "-"
                        - code [ref=e450]: stages.after-reset-chroot.*
                        - text: "-"
                        - code [ref=e451]: stages.before-install.*
                        - text: "-"
                        - code [ref=e452]: stages.before-upgrade.*
                        - text: "-"
                        - code [ref=e453]: stages.before-reset.*
                      - cell "None." [ref=e454]
                      - cell [ref=e455]:
                        - text: "-"
                        - code [ref=e456]: pack.*
                        - text: "-"
                        - code [ref=e457]: providerCredentials.*
                        - text: "-"
                        - code [ref=e458]: options.system.registry
                        - text: "-"
                        - code [ref=e459]: options.system.repo
                        - text: "-"
                        - code [ref=e460]: options.system.k8sDistribution
                        - text: "-"
                        - code [ref=e461]: options.system.osName
                        - text: "-"
                        - code [ref=e462]: options.system.peVersion
                        - text: "-"
                        - code [ref=e463]: options.system.customTag
                        - text: "-"
                        - code [ref=e464]: options.system.osVersion
                        - text: "-"
                        - code [ref=e465]: options.system.upgradeTimeoutMinutes
                - generic [ref=e466]:
                  - generic [ref=e467]: warning
                  - paragraph [ref=e472]:
                    - text: Changes to any other parameters that are used by the
                    - code [ref=e473]: options.system.uri
                    - text: parameter will also trigger a cluster repave. For example, if your
                    - code [ref=e474]: options.system.uri
                    - text: parameter is
                    - code [ref=e475]: "{{ .spectro.pack.edge-native-byoi.options.system.registry }}/{{ .spectro.pack.edge-native-byoi.options.system.repo }}:{{ .spectro.pack.edge-native-byoi.options.system.k8sDistribution }}"
                    - text: ", changes to"
                    - code [ref=e476]: .spectro.pack.edge-native-byoi.options.system.registry
                    - text: will trigger a cluster repave because it changes the
                    - code [ref=e477]: options.system.uri
                    - text: parameter.
                - heading [level=3] [ref=e478]:
                  - text: Kubernetes Layer
                  - link "Direct link to Kubernetes Layer" [ref=e479] [cursor=pointer]:
                    - /url: "#kubernetes-layer"
                    - text: "#"
                - generic [ref=e480]:
                  - tablist [ref=e481]:
                    - tab "PXK-E" [selected] [ref=e482] [cursor=pointer]
                    - tab "K3s" [ref=e483] [cursor=pointer]
                    - tab "RKE2" [ref=e484] [cursor=pointer]
                  - tabpanel [ref=e486]:
                    - table [ref=e487]:
                      - rowgroup [ref=e488]:
                        - row [ref=e489]:
                          - columnheader "Repave" [ref=e490]
                          - columnheader "Reboot" [ref=e491]
                          - columnheader "Service Restart" [ref=e492]
                          - columnheader "No-op" [ref=e493]
                      - rowgroup [ref=e494]:
                        - row [ref=e495]:
                          - cell "None." [ref=e496]
                          - cell [ref=e497]:
                            - text: "-"
                            - code [ref=e498]: stages.rootfs.*
                            - text: "-"
                            - code [ref=e499]: stages.initramfs.*
                            - text: "-"
                            - code [ref=e500]: stages.boot.*
                            - text: "-"
                            - code [ref=e501]: stages.fs.*
                            - text: "-"
                            - code [ref=e502]: stages.network.*
                            - text: "-"
                            - code [ref=e503]: stages.after-install.*
                            - text: "-"
                            - code [ref=e504]: stages.after-install-chroot.*
                            - text: "-"
                            - code [ref=e505]: stages.after-upgrade.*
                            - text: "-"
                            - code [ref=e506]: stages.after-upgrade-chroot.*
                            - text: "-"
                            - code [ref=e507]: stages.after-reset.*
                            - text: "-"
                            - code [ref=e508]: stages.after-reset-chroot.*
                            - text: "-"
                            - code [ref=e509]: stages.before-install.*
                            - text: "-"
                            - code [ref=e510]: stages.before-upgrade.*
                            - text: "-"
                            - code [ref=e511]: stages.before-reset.*
                          - cell [ref=e512]:
                            - text: "-"
                            - code [ref=e513]: cluster.*
                          - cell [ref=e514]:
                            - text: "-"
                            - code [ref=e515]: clientConfig.*
                            - text: "-"
                            - code [ref=e516]: pack.*
                - heading [level=3] [ref=e517]:
                  - text: Network Layer
                  - link "Direct link to Network Layer" [ref=e518] [cursor=pointer]:
                    - /url: "#network-layer"
                    - text: "#"
                - paragraph [ref=e519]: Changes made to the Container Network Interface (CNI) pack typically do not result in cluster repave or reboot, and can be applied by restarting the related networking services.
                - generic [ref=e520]:
                  - generic [ref=e521]: warning
                  - paragraph [ref=e526]: Do not change to a different CNI pack after provisioning a cluster. You can make changes to the existing CNI pack, but if you want to use a different CNI pack altogether, we recommend you create another cluster.
                - heading [level=3] [ref=e527]:
                  - text: Storage Layer
                  - link "Direct link to Storage Layer" [ref=e528] [cursor=pointer]:
                    - /url: "#storage-layer"
                    - text: "#"
                - paragraph [ref=e529]: Changes made to the storage layer typically do not result in cluster repave or reboot and can be applied by restarting the related storage services.
                - generic [ref=e530]:
                  - generic [ref=e531]: warning
                  - paragraph [ref=e536]: Do not change to a different storage pack after provisioning a cluster. You can make changes to the existing storage pack, but if you want to use a different storage pack altogether, we recommend you create another cluster.
                - heading [level=2] [ref=e537]:
                  - text: Upgrade Order
                  - link "Direct link to Upgrade Order" [ref=e538] [cursor=pointer]:
                    - /url: "#upgrade-order"
                    - text: "#"
                - paragraph [ref=e539]: When a cluster profile update changes the OS, Kubernetes, network, or storage layer of an Edge cluster, the Palette agent upgrades the infrastructure layers before the add-on layers. Each step applies only if the update changes that layer. The upgrade proceeds in the following order.
                - list [ref=e540]:
                  - listitem [ref=e541]:
                    - paragraph [ref=e542]:
                      - text: The Palette agent applies OS and Kubernetes changes to one node at a time, starting with the control plane nodes, followed by the worker nodes. Worker pools with
                      - strong [ref=e543]: Skip worker node update
                      - text: enabled keep their current OS and Kubernetes versions. Refer to
                      - link "Node Upgrades" [ref=e544] [cursor=pointer]:
                        - /url: "#node-upgrades"
                      - text: and
                      - link "Decoupled Control Plane and Worker Node Upgrades" [ref=e545] [cursor=pointer]:
                        - /url: "#decoupled-control-plane-and-worker-node-upgrades"
                      - text: for more information.
                  - listitem [ref=e546]:
                    - paragraph [ref=e547]: After all nodes finish their upgrade, the Palette agent upgrades the network layer and waits for its workloads to roll out.
                  - listitem [ref=e548]:
                    - paragraph [ref=e549]: The Palette agent upgrades the storage layer and waits for its workloads to roll out.
                  - listitem [ref=e550]:
                    - paragraph [ref=e551]:
                      - text: The Palette agent upgrades the add-on layers of the cluster profile. Refer to
                      - link "Add-on Layers" [ref=e552] [cursor=pointer]:
                        - /url: "#add-on-layers"
                      - text: for more information.
                - heading [level=3] [ref=e553]:
                  - text: Node Upgrades
                  - link "Direct link to Node Upgrades" [ref=e554] [cursor=pointer]:
                    - /url: "#node-upgrades"
                    - text: "#"
                - paragraph [ref=e555]:
                  - text: The Palette agent upgrades one node at a time. After a node finishes its upgrade, the agent waits at least 2 minutes, so that a node that reboots has time to go offline. The agent then waits for the node to report a
                  - code [ref=e556]: Ready
                  - text: status before it upgrades the next node. Together, the two waits prevent a second control plane node from starting its upgrade while the previous one is still restarting, and add at least 2 minutes to the upgrade for each node in the cluster.
                - paragraph [ref=e557]:
                  - text: If a node does not report a
                  - code [ref=e558]: Ready
                  - text: status within 30 minutes of finishing its upgrade, the Palette agent continues with the next node.
                - paragraph [ref=e559]:
                  - text: In a cluster with more than one control plane node, when the Palette agent upgrades the control plane node that holds the cluster's virtual IP (VIP) address, kube-vip moves the VIP to another control plane node. Requests to the Kubernetes API server through the VIP might briefly fail while the VIP moves. How long the move takes depends on the kube-vip leader election parameters (
                  - code [ref=e560]: vip_leaseduration
                  - text: ","
                  - code [ref=e561]: vip_renewdeadline
                  - text: ", and"
                  - code [ref=e562]: vip_retryperiod
                  - text: ). Refer to
                  - link "Publish Cluster Services with Kube-vip" [ref=e563] [cursor=pointer]:
                    - /url: /clusters/edge/networking/kubevip/#default-values
                  - text: for the default values.
                - heading [level=3] [ref=e564]:
                  - text: Add-on Layers
                  - link "Direct link to Add-on Layers" [ref=e565] [cursor=pointer]:
                    - /url: "#add-on-layers"
                    - text: "#"
                - paragraph [ref=e566]: While the infrastructure layers upgrade, the Palette agent holds the add-on layers, so that it does not deploy add-on packs on the previous infrastructure.
                - paragraph [ref=e567]:
                  - text: If the infrastructure layers are still upgrading 2 hours after the upgrade starts, the Palette agent stops holding the add-on layers and upgrades them. If you set the
                  - code [ref=e568]: system.upgradeTimeoutMinutes
                  - text: parameter of the OS layer to more than 120 minutes, the agent holds the add-on layers for that long instead. Refer to
                  - link "Configure the OS Upgrade Timeout" [ref=e569] [cursor=pointer]:
                    - /url: /clusters/edge/cluster-management/os-upgrade-timeout/
                  - text: for more information.
                - paragraph [ref=e570]: The Palette agent applies updates that change only add-on layers without waiting.
                - heading [level=2] [ref=e571]:
                  - text: Decoupled Control Plane and Worker Node Upgrades
                  - link "Direct link to Decoupled Control Plane and Worker Node Upgrades" [ref=e572] [cursor=pointer]:
                    - /url: "#decoupled-control-plane-and-worker-node-upgrades"
                    - text: "#"
                - paragraph [ref=e573]:
                  - text: Edge Native clusters that use Palette eXtended Kubernetes Edge (PXK-E) or Canonical Kubernetes support upgrading the control plane independently from worker pools. You can enable the
                  - strong [ref=e574]: Skip worker node update (Optional)
                  - text: toggle on individual worker pools to defer their Kubernetes upgrade while the control plane advances. This decouples worker upgrades from control plane upgrades, which lets you move the control plane forward, for example to apply a security patch, without repaving worker nodes. It also reduces the number of worker upgrades needed to cross several Kubernetes minor versions.
                - generic [ref=e575]:
                  - generic [ref=e576]: info
                  - paragraph [ref=e581]: Decoupled control plane and worker node upgrades are supported for PXK-E and Canonical Kubernetes only. K3s and RKE2 clusters are not supported.
                - paragraph [ref=e582]: Support also depends on how the cluster is managed.
                - table [ref=e583]:
                  - rowgroup [ref=e584]:
                    - row [ref=e585]:
                      - columnheader "Cluster management" [ref=e586]:
                        - strong [ref=e587]: Cluster management
                      - columnheader "Support" [ref=e588]:
                        - strong [ref=e589]: Support
                  - rowgroup [ref=e590]:
                    - row [ref=e591]:
                      - cell "Connected (centrally managed)" [ref=e592]
                      - cell "Supported. Configure the toggle in Palette." [ref=e593]
                    - row [ref=e594]:
                      - cell "Locally managed, airgapped" [ref=e595]
                      - cell "Supported. Configure the toggle in Local UI or through the Local UI API." [ref=e596]
                - paragraph [ref=e597]:
                  - text: When a cluster profile update bumps the Kubernetes version, the control plane and any worker pools that do not have
                  - strong [ref=e598]: Skip worker node update
                  - text: enabled are upgraded. Worker pools with the toggle enabled are skipped and stay at their current Kubernetes version. Control plane nodes are always upgraded to the Kubernetes and OS versions declared in the cluster profile, and are upgraded one at a time.
                - paragraph [ref=e599]: A skipped worker pool can still be updated on Day-2 for other node configuration changes, such as taints and labels. Its Kubernetes and OS versions stay unchanged.
                - paragraph [ref=e600]:
                  - text: The Kubernetes
                  - link "N-3 minor version skew" [ref=e601] [cursor=pointer]:
                    - /url: https://kubernetes.io/releases/version-skew-policy/
                  - text: is enforced. If a profile update would push a worker pool more than three minor versions behind the control plane, the update is rejected and the profile is not applied to the cluster. Disable the toggle on the affected pools first.
                - paragraph [ref=e602]: Scale-up is not permitted while the toggle is enabled. Scale-up requests on a pool with the toggle enabled are rejected, whether initiated manually or by the cluster autoscaler, because a new node cannot honor the pool's pinned Kubernetes version. To expand capacity, create a new worker pool and add Edge hosts to it instead.
                - heading [level=3] [ref=e603]:
                  - text: Upgrade a Skipped Worker Pool
                  - link "Direct link to Upgrade a Skipped Worker Pool" [ref=e604] [cursor=pointer]:
                    - /url: "#upgrade-a-skipped-worker-pool"
                    - text: "#"
                - paragraph [ref=e605]:
                  - text: To sync the Kubernetes version of a skipped worker pool with the current Kubernetes control plane version, disable the
                  - strong [ref=e606]: Skip worker node update
                  - text: toggle on that pool.
                - generic [ref=e607]:
                  - generic [ref=e608]: danger
                  - paragraph [ref=e613]:
                    - text: Disabling
                    - strong [ref=e614]: Skip worker node update
                    - text: triggers a repave of the worker pool. Ensure you are ready to repave before disabling the toggle.
                - paragraph [ref=e615]:
                  - text: For configuration details, refer to
                  - link "Skip Worker Node Update" [ref=e616] [cursor=pointer]:
                    - /url: /clusters/cluster-management/node-pool/#skip-worker-node-update
                  - text: . For step-by-step instructions to trigger the upgrade, refer to
                  - link "Trigger Worker Node Upgrade" [ref=e617] [cursor=pointer]:
                    - /url: /clusters/cluster-management/cluster-updates/#trigger-worker-node-upgrade
                  - text: .
              - generic [ref=e618]:
                - generic [ref=e620]:
                  - text: "Tags:"
                  - list [ref=e621]:
                    - listitem [ref=e622]:
                      - link "edge" [ref=e623] [cursor=pointer]:
                        - /url: /tags/edge/
                    - listitem [ref=e624]:
                      - link "architecture" [ref=e625] [cursor=pointer]:
                        - /url: /tags/architecture/
                - link "Edit this page" [ref=e628] [cursor=pointer]:
                  - /url: https://github.com/spectrocloud/librarium/blob/master/docs/docs-content/clusters/edge/cluster-management/upgrade-behavior.md
            - navigation "Docs pages" [ref=e633]:
              - link "Previous « Connect to Edge Host Using Remote Shell" [ref=e634] [cursor=pointer]:
                - /url: /clusters/edge/cluster-management/remote-shell/
                - generic [ref=e635]: Previous
                - generic [ref=e636]: « Connect to Edge Host Using Remote Shell
              - link "Next Renew Certificates for Local Clusters »" [ref=e637] [cursor=pointer]:
                - /url: /clusters/edge/cluster-management/certificate-renewal/
                - generic [ref=e638]: Next
                - generic [ref=e639]: Renew Certificates for Local Clusters »
          - list [ref=e642]:
            - listitem [ref=e643]:
              - link "Known Issues" [ref=e644] [cursor=pointer]:
                - /url: "#known-issues"
            - listitem [ref=e645]:
              - link "A/B Partitioning in Upgrades" [ref=e646] [cursor=pointer]:
                - /url: "#ab-partitioning-in-upgrades"
            - listitem [ref=e647]:
              - link "Upgrade Behaviors" [ref=e648] [cursor=pointer]:
                - /url: "#upgrade-behaviors"
            - listitem [ref=e649]:
              - link "Upgrade Behavior by Change Location" [ref=e650] [cursor=pointer]:
                - /url: "#upgrade-behavior-by-change-location"
              - list [ref=e651]:
                - listitem [ref=e652]:
                  - link "OS Layer" [ref=e653] [cursor=pointer]:
                    - /url: "#os-layer"
                - listitem [ref=e654]:
                  - link "Kubernetes Layer" [ref=e655] [cursor=pointer]:
                    - /url: "#kubernetes-layer"
                - listitem [ref=e656]:
                  - link "Network Layer" [ref=e657] [cursor=pointer]:
                    - /url: "#network-layer"
                - listitem [ref=e658]:
                  - link "Storage Layer" [ref=e659] [cursor=pointer]:
                    - /url: "#storage-layer"
            - listitem [ref=e660]:
              - link "Upgrade Order" [ref=e661] [cursor=pointer]:
                - /url: "#upgrade-order"
              - list [ref=e662]:
                - listitem [ref=e663]:
                  - link "Node Upgrades" [ref=e664] [cursor=pointer]:
                    - /url: "#node-upgrades"
                - listitem [ref=e665]:
                  - link "Add-on Layers" [ref=e666] [cursor=pointer]:
                    - /url: "#add-on-layers"
            - listitem [ref=e667]:
              - link "Decoupled Control Plane and Worker Node Upgrades" [ref=e668] [cursor=pointer]:
                - /url: "#decoupled-control-plane-and-worker-node-upgrades"
              - list [ref=e669]:
                - listitem [ref=e670]:
                  - link "Upgrade a Skipped Worker Pool" [ref=e671] [cursor=pointer]:
                    - /url: "#upgrade-a-skipped-worker-pool"
  - button [ref=e672] [cursor=pointer]:
    - generic [ref=e675]:
      - img "Project Logo" [ref=e676]
      - paragraph [ref=e677]: Ask AI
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