# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/edge-v1/v-1-edge-host-configuration-status/
- Location: visuals/screenshot.api.spec.ts:31:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  14240 pixels (ratio 0.02 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 14240 pixels (ratio 0.02 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 14240 pixels (ratio 0.02 of all image pixels) are different.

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
                - link "Introduction" [ref=e44] [cursor=pointer]:
                  - /url: /api/introduction/
              - listitem [ref=e48]:
                - link "Example Usage" [ref=e49] [cursor=pointer]:
                  - /url: /api/samples/
              - listitem [ref=e50]:
                - link "Postman Collection" [ref=e51] [cursor=pointer]:
                  - /url: /api/postman-collection/
              - listitem [ref=e52]:
                - generic [ref=e53]:
                  - link "Palette API V1" [ref=e54] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                  - button "Toggle the collapsible sidebar category 'Palette API V1'" [ref=e55] [cursor=pointer]
              - listitem [ref=e56]:
                - generic [ref=e57]:
                  - link "Edge Management API V1" [expanded] [ref=e58] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e59] [cursor=pointer]
                - list [ref=e60]:
                  - listitem [ref=e61]:
                    - link "Introduction" [ref=e62] [cursor=pointer]:
                      - /url: /api/edge-v1/local-management-apis/
                  - listitem [ref=e63]:
                    - generic [ref=e64]:
                      - link "Edge Mgmt" [expanded] [ref=e65] [cursor=pointer]:
                        - /url: /api/edge-v1/edge-mgmt/
                      - button "Toggle the collapsible sidebar category 'Edge Mgmt'" [ref=e66] [cursor=pointer]
                    - list [ref=e67]:
                      - listitem [ref=e68]:
                        - link "get Get the details of the cluster." [ref=e69] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-config/
                      - listitem [ref=e70]:
                        - link "post Creates a cluster with the provided cluster configuration" [ref=e71] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-create-cluster/
                      - listitem [ref=e72]:
                        - link "del Delete a cluster" [ref=e73] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-delete-cluster/
                      - listitem [ref=e74]:
                        - 'link "patch DEPRECATED - This endpoint is deprecated and will be removed in future versions. Use /v1/edge-mgmt/cluster/{clusterName} instead" [ref=e75] [cursor=pointer]':
                          - /url: /api/edge-v1/v-1-patch-cluster/
                      - listitem [ref=e76]:
                        - link "get list the details of the cluster’s packs." [ref=e77] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-applications/
                      - listitem [ref=e78]:
                        - link "get Get Cluster Certificates Info" [ref=e79] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-certificate-details/
                      - listitem [ref=e80]:
                        - link "get Get Edge Cluster details" [ref=e81] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-get/
                      - listitem [ref=e82]:
                        - link "get List cluster events" [ref=e83] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-get-cluster-events/
                      - listitem [ref=e84]:
                        - link "post Creates a pairing request" [ref=e85] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-pair/
                      - listitem [ref=e86]:
                        - link "get Get all existing pairing requests" [ref=e87] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-pair-details/
                      - listitem [ref=e88]:
                        - link "post Rejects a pairing request" [ref=e89] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-pair-reject/
                      - listitem [ref=e90]:
                        - link "post Verifies whether all cluster hosts are able to connect to palette" [ref=e91] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-pair-verify-connection/
                      - listitem [ref=e92]:
                        - link "put Updates a cluster with the provided cluster configuration" [ref=e93] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-update-cluster-profiles/
                      - listitem [ref=e94]:
                        - link "post Validate cluster profile variables" [ref=e95] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-validate-cluster-profile-variables/
                      - listitem [ref=e96]:
                        - link "get List existing Harbor Content Details" [ref=e97] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-harbor-contents-details/
                      - listitem [ref=e98]:
                        - link "get List Harbor Content Sync Status" [ref=e99] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-harbor-contents-sync-status-details/
                      - listitem [ref=e100]:
                        - link "get Gets the harbor health status" [ref=e101] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-harbor-health/
                      - listitem [ref=e102]:
                        - link "post Renew Cluster Certificates" [ref=e103] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-renew-certs/
                      - listitem [ref=e104]:
                        - link "put Update cluster settings" [ref=e105] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-native-cluster-settings/
                      - listitem [ref=e106]:
                        - link "get Get the cluster-profile update lock state for this device" [ref=e107] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-update-lock/
                      - listitem [ref=e108]:
                        - link "post Take the cluster-profile update lock off, or put it back on" [ref=e109] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-update-lock-gate/
                      - listitem [ref=e110]:
                        - link "get Get the cluster-profile templates behind a held update" [ref=e111] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-update-lock-held-profile/
                      - listitem [ref=e112]:
                        - link "put Updates a cluster with the provided cluster configuration" [ref=e113] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-update-cluster-config/
                      - listitem [ref=e114]:
                        - link "patch Patch a cluster with the provided cluster configuration" [ref=e115] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-patch-cluster-config/
                      - listitem [ref=e116]:
                        - link "put Set the taints and labels for a single host" [ref=e117] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-set-host-overrides/
                      - listitem [ref=e118]:
                        - link "get parses the preloaded cluster-config archive if it was included in the ISO." [ref=e119] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-config-archive-embedded/
                      - listitem [ref=e120]:
                        - link "get parses the cluster-config archive if it exists." [ref=e121] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-config-archive-overriden/
                      - listitem [ref=e122]:
                        - link "del Delete or reject the cluster update archive" [ref=e123] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-delete-cluster-update-archive/
                      - listitem [ref=e124]:
                        - link "get parses the cluster-config update archive if it was included in the uploaded content-bundle." [ref=e125] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-config-archive-update/
                      - listitem [ref=e126]:
                        - link "get Fetch the cluster node pool details including edge host details." [ref=e127] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-machine-pool-detail/
                      - listitem [ref=e128]:
                        - link "post Create a machine pool" [ref=e129] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-machine-pool-create/
                      - listitem [ref=e130]:
                        - link "put Update machine pools" [ref=e131] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-machine-pool-update/
                      - listitem [ref=e132]:
                        - link "del Delete machine pools" [ref=e133] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-machine-pool-delete/
                      - listitem [ref=e134]:
                        - link "patch Patch machine pools" [ref=e135] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-machine-pool-patch/
                      - listitem [ref=e136]:
                        - link "del Delete a machine pool node" [ref=e137] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-machine-pool-node-delete/
                      - listitem [ref=e138]:
                        - link "get A list of the K8s Cluster Nodes" [ref=e139] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-nodes/
                      - listitem [ref=e140]:
                        - link "get Ping an endpoint" [ref=e141] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-ping-host/
                      - listitem [ref=e142]:
                        - link "get Display route that IP packets take to a network host" [ref=e143] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-trace-route-host/
                      - listitem [ref=e144]:
                        - link "get Get edge host info" [ref=e145] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-info/
                      - listitem [ref=e146]:
                        - link "get Get the public key used to verify the signed content." [ref=e147] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-get-content-signing-public-key/
                      - listitem [ref=e148]:
                        - link "post Reboot edge host" [ref=e149] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-action-reboot/
                      - listitem [ref=e150]:
                        - link "post Reset edge host" [ref=e151] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-action-reset/
                      - listitem [ref=e152]:
                        - link "post Shutdown edge host" [ref=e153] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-action-shutdown/
                      - listitem [ref=e154]:
                        - link "post Uploads the cluster config archive and extracts it to the required location on the edge host." [ref=e155] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-cluster-config-upload/
                      - listitem [ref=e156]:
                        - link "post Uploads an archive file and extracts it to the required location on the edge host." [ref=e157] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-content-upload/
                      - listitem [ref=e158]:
                        - link "get Retrieves the list of audit logs" [ref=e159] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-audits/
                      - listitem [ref=e160]:
                        - link "get Download audit logs" [ref=e161] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-audit-download/
                      - listitem [ref=e162]:
                        - link "get Retrieves the list of filter options to display on audit ui page" [ref=e163] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-audit-filter/
                      - listitem [ref=e164]:
                        - link "get Get edge host configurations." [ref=e165] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-configurations-get/
                      - listitem [ref=e166]:
                        - link "put Update Edge Host configurations" [ref=e167] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-configurations-update/
                      - listitem [ref=e168]:
                        - link "get Edge host configurations status" [ref=e169] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-configuration-status/
                      - listitem [ref=e170]:
                        - link "put Configure the data volume group from selected disks" [ref=e171] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-data-volume-group-update/
                      - listitem [ref=e172]:
                        - link "del Delete the data volume group" [ref=e173] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-data-volume-group-delete/
                      - listitem [ref=e174]:
                        - link "put Set or clear the mount point of an existing logical volume" [ref=e175] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-logical-volume-mount-point-update/
                      - listitem [ref=e176]:
                        - link "get Download edge host Logs" [ref=e177] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-download-logs/
                      - listitem [ref=e178]:
                        - link "get List last 'logCount' edge host error logs" [ref=e179] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-error-logs/
                      - listitem [ref=e180]:
                        - link "get List custom files from the '/var/log/files' directory" [ref=e181] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-list-custom-files/
                      - listitem [ref=e182]:
                        - link "get Download a custom file from the user-defined or default directory" [ref=e183] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-custom-file-download/
                      - listitem [ref=e184]:
                        - link "post Start edge host log collection" [ref=e185] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-generate-logs/
                      - listitem [ref=e186]:
                        - link "get Edge host log collection status" [ref=e187] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-generate-logs-status/
                      - listitem [ref=e188]:
                        - link "post Link edge host to another edge host" [ref=e189] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-link/
                      - listitem [ref=e190]:
                        - link "post Generate a link token for linking edge hosts" [ref=e191] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-link-generate-token/
                      - listitem [ref=e192]:
                        - link "get Get the status of the edge host link" [ref=e193] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-link-status/
                      - listitem [ref=e194]:
                        - link "post Unlink edge host from other edge hosts" [ref=e195] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-edge-host-unlink/
                      - listitem [ref=e196]:
                        - link "get Get metadata of last uploaded content archive file" [ref=e197] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-uploaded-content-details/
                      - listitem [ref=e198]:
                        - link "get Get edge host userdata" [ref=e199] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-get-edge-host-userdata/
                      - listitem [ref=e200]:
                        - link "put Update edge host userdata" [ref=e201] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-put-edge-host-userdata/
                      - listitem [ref=e202]:
                        - link "post Update edge host userdata" [ref=e203] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-post-edge-host-userdata/
                      - listitem [ref=e204]:
                        - link "get Get life cycle events of cluster and edge host" [ref=e205] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-get-lifecycle-events/
                      - listitem [ref=e206]:
                        - link "get List bonds" [ref=e207] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-bonds/
                      - listitem [ref=e208]:
                        - link "get Get bond" [ref=e209] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-bond/
                      - listitem [ref=e210]:
                        - link "put Create or update bond" [ref=e211] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-bond-update/
                      - listitem [ref=e212]:
                        - link "post Create bond" [ref=e213] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-bond-create/
                      - listitem [ref=e214]:
                        - link "del Delete bond" [ref=e215] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-bond-delete/
                      - listitem [ref=e216]:
                        - link "get List bridges" [ref=e217] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-bridges/
                      - listitem [ref=e218]:
                        - link "get Get bridge" [ref=e219] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-bridge/
                      - listitem [ref=e220]:
                        - link "put Create or update bridge" [ref=e221] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-bridge-update/
                      - listitem [ref=e222]:
                        - link "post Create bridge" [ref=e223] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-bridge-create/
                      - listitem [ref=e224]:
                        - link "del Delete bridge" [ref=e225] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-bridge-delete/
                      - listitem [ref=e226]:
                        - link "get Get network config options" [ref=e227] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-config-options/
                      - listitem [ref=e228]:
                        - link "get List NICs" [ref=e229] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-interfaces/
                      - listitem [ref=e230]:
                        - link "get Get NIC" [ref=e231] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-interface/
                      - listitem [ref=e232]:
                        - link "put Update NIC config" [ref=e233] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-interface-update/
                      - listitem [ref=e234]:
                        - link "get Get the currently selected management interface and the candidate list" [ref=e235] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-management-interface/
                      - listitem [ref=e236]:
                        - link "put Set the management interface" [ref=e237] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-management-interface-update/
                      - listitem [ref=e238]:
                        - link "get List VLANs" [ref=e239] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-vla-ns/
                      - listitem [ref=e240]:
                        - link "get Get VLAN" [ref=e241] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-vlan/
                      - listitem [ref=e242]:
                        - link "put Create or update VLAN" [ref=e243] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-vlan-update/
                      - listitem [ref=e244]:
                        - link "post Create VLAN" [ref=e245] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-vlan-create/
                      - listitem [ref=e246]:
                        - link "del Delete VLAN" [ref=e247] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-network-vlan-delete/
                      - listitem [ref=e248]:
                        - link "get Get general settings" [ref=e249] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-settings/
                      - listitem [ref=e250]:
                        - link "get List widget manifests" [ref=e251] [cursor=pointer]:
                          - /url: /api/edge-v1/v-1-list-ui-widgets/
                  - listitem [ref=e252]:
                    - generic [ref=e253]:
                      - link "Eula" [ref=e254] [cursor=pointer]:
                        - /url: /api/edge-v1/eula/
                      - button "Toggle the collapsible sidebar category 'Eula'" [ref=e255] [cursor=pointer]
                  - listitem [ref=e256]:
                    - generic [ref=e257]:
                      - link "Ping" [ref=e258] [cursor=pointer]:
                        - /url: /api/edge-v1/ping/
                      - button "Toggle the collapsible sidebar category 'Ping'" [ref=e259] [cursor=pointer]
                  - listitem [ref=e260]:
                    - generic [ref=e261]:
                      - link "Users" [ref=e262] [cursor=pointer]:
                        - /url: /api/edge-v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e263] [cursor=pointer]
              - listitem [ref=e264]:
                - generic [ref=e265]:
                  - link "Artifact Studio API V2" [ref=e266] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e267] [cursor=pointer]
      - main [ref=e268]:
        - generic [ref=e272]:
          - article [ref=e273]:
            - navigation "Breadcrumbs" [ref=e274]:
              - list [ref=e275]:
                - listitem [ref=e276]:
                  - link "Home page" [ref=e277] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e280]:
                  - link "Edge Management API V1" [ref=e281] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                - listitem [ref=e282]:
                  - link "Edge Mgmt" [ref=e283] [cursor=pointer]:
                    - /url: /api/edge-v1/edge-mgmt/
                - listitem [ref=e284]:
                  - generic [ref=e285]: Edge host configurations status
            - generic [ref=e287]:
              - generic [ref=e288]:
                - heading "Edge host configurations status" [level=1] [ref=e289]
                - generic [ref=e290]:
                  - generic [ref=e291]: GET
                  - heading "https://edge-host-ip:5080/v1/edge-mgmt/edgehosts/current/configurations/status" [level=2] [ref=e292]
                - paragraph [ref=e294]: Edge host configurations status
                - generic [ref=e295]:
                  - generic [ref=e296]:
                    - heading [level=2] [ref=e297]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e298] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e300]:
                      - tab "200" [selected] [ref=e301] [cursor=pointer]
                      - tab "500" [ref=e302] [cursor=pointer]
                  - tabpanel [ref=e304]:
                    - paragraph [ref=e307]: (empty)
                    - generic [ref=e308]:
                      - tablist [ref=e311]:
                        - tab "application/json" [selected] [ref=e312] [cursor=pointer]
                      - tabpanel [ref=e314]:
                        - generic [ref=e315]:
                          - tablist [ref=e317]:
                            - tab "Schema" [selected] [ref=e318] [cursor=pointer]
                            - tab "Example (auto)" [ref=e320] [cursor=pointer]
                          - tabpanel [ref=e323]:
                            - group [ref=e324]:
                              - strong [ref=e326] [cursor=pointer]: Schema
                              - list [ref=e329]:
                                - generic [ref=e332]:
                                  - strong [ref=e333]: errorMessage
                                  - generic [ref=e334]: string
                                - generic [ref=e336]:
                                  - generic [ref=e337]:
                                    - strong [ref=e338]: state
                                    - generic [ref=e339]: string
                                  - paragraph [ref=e341]:
                                    - strong [ref=e342]: "Possible values:"
                                    - text: "["
                                    - code [ref=e343]: Not Configured
                                    - text: ","
                                    - code [ref=e344]: In Progress
                                    - text: ","
                                    - code [ref=e345]: Configured
                                    - text: ","
                                    - code [ref=e346]: Failed
                                    - text: "]"
              - generic [ref=e347]:
                - group [ref=e348]:
                  - 'heading "Authorization: Authorization" [level=4] [ref=e350]'
                - generic [ref=e351]:
                  - tablist [ref=e352]:
                    - tab "curl" [selected] [ref=e353] [cursor=pointer]
                    - tab "python" [ref=e355] [cursor=pointer]
                    - tab "go" [ref=e357] [cursor=pointer]
                    - tab "nodejs" [ref=e359] [cursor=pointer]
                    - tab "java" [ref=e361] [cursor=pointer]
                  - tabpanel [ref=e363]:
                    - generic [ref=e364]:
                      - tablist [ref=e365]:
                        - tab "CURL" [selected] [ref=e366] [cursor=pointer]
                      - tabpanel [ref=e368]:
                        - generic [ref=e370]:
                          - code [ref=e372]:
                            - generic [ref=e373]: curl -L 'https://edge-host-ip:5080/v1/edge-mgmt/edgehosts/current/configurations/status' \
                            - generic [ref=e376]: "-H 'Accept: application/json' \\"
                            - generic [ref=e379]: "-H 'Authorization: <Authorization>'"
                          - generic [ref=e382]:
                            - button "Toggle word wrap" [ref=e383] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e386] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e392] [cursor=pointer]
          - navigation "Docs pages" [ref=e400]:
            - link "Previous « Update Edge Host configurations" [ref=e401] [cursor=pointer]:
              - /url: /api/edge-v1/v-1-edge-host-configurations-update/
              - generic [ref=e402]: Previous
              - generic [ref=e403]: « Update Edge Host configurations
            - link "Next Configure the data volume group from selected disks »" [ref=e404] [cursor=pointer]:
              - /url: /api/edge-v1/v-1-edge-host-data-volume-group-update/
              - generic [ref=e405]: Next
              - generic [ref=e406]: Configure the data volume group from selected disks »
  - button [ref=e407] [cursor=pointer]:
    - generic [ref=e410]:
      - img "Project Logo" [ref=e411]
      - paragraph [ref=e412]: Ask AI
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
  13 | function isApiDocsPathname(pathname: string, excludeList: string[]): boolean {
  14 |   if (excludeList.some((excludedPath) => pathname === excludedPath || pathname.startsWith(excludedPath))) {
  15 |     console.log(`Excluding ${pathname} because it matches or starts with an exclude list pattern`);
  16 |     return false;
  17 |   }
  18 |   // return false if the pathname does not start with /api/
  19 |   if (pathname.startsWith("/api/") && !pathname.match(/^\/api\/(\d+\.\d+\.x)\//)) {
  20 |     return true;
  21 |   }
  22 |   return false;
  23 | }
  24 | 
  25 | test.beforeAll(() => {
  26 |   console.log("Excluded pages: ", excludeList);
  27 |   console.log("Total pages: ", extractSitemapPathnames(sitemapPath).length);
  28 | });
  29 | 
  30 | function screenshotPathname(pathname: string) {
  31 |   test(`pathname ${pathname}`, async ({ page }) => {
  32 |     console.log(`Taking screenshot of ${pathname}`);
  33 |     const url = siteUrl + pathname;
  34 |     await page.goto(url);
  35 |     await page.waitForFunction(WaitForDocusaurusHydration);
  36 |     await page.waitForLoadState("domcontentloaded");
  37 |     await page.addStyleTag({ content: stylesheet });
  38 |     await page.waitForTimeout(1000); // Waits for 1000 milliseconds
> 39 |     await expect(page).toHaveScreenshot({ fullPage: true, timeout: 10000 });
     |                        ^ Error: expect(page).toHaveScreenshot(expected) failed
  40 |   });
  41 | }
  42 | 
  43 | test.describe("API docs screenshots", () => {
  44 |   const pathnames = extractSitemapPathnames(sitemapPath).filter((pathname) => isApiDocsPathname(pathname, excludeList));
  45 |   pathnames.forEach(screenshotPathname);
  46 | });
  47 | 
```