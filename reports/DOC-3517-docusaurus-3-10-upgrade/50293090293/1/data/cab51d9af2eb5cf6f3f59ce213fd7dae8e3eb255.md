# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-edge-host-devices-uid-config-get/
- Location: visuals/screenshot.api.spec.ts:31:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  13927 pixels (ratio 0.01 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 13927 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 13927 pixels (ratio 0.01 of all image pixels) are different.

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
                  - link "Palette API V1" [expanded] [ref=e54] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                  - button "Toggle the collapsible sidebar category 'Palette API V1'" [ref=e55] [cursor=pointer]
                - list [ref=e56]:
                  - listitem [ref=e57]:
                    - link "Introduction" [ref=e58] [cursor=pointer]:
                      - /url: /api/v1/palette-apis-4-10/
                  - listitem [ref=e59]:
                    - generic [ref=e60]:
                      - link "Activations" [ref=e61] [cursor=pointer]:
                        - /url: /api/v1/activations/
                      - button "Toggle the collapsible sidebar category 'Activations'" [ref=e62] [cursor=pointer]
                  - listitem [ref=e63]:
                    - generic [ref=e64]:
                      - link "Api Keys" [ref=e65] [cursor=pointer]:
                        - /url: /api/v1/api-keys/
                      - button "Toggle the collapsible sidebar category 'Api Keys'" [ref=e66] [cursor=pointer]
                  - listitem [ref=e67]:
                    - generic [ref=e68]:
                      - link "App Deployments" [ref=e69] [cursor=pointer]:
                        - /url: /api/v1/app-deployments/
                      - button "Toggle the collapsible sidebar category 'App Deployments'" [ref=e70] [cursor=pointer]
                  - listitem [ref=e71]:
                    - generic [ref=e72]:
                      - link "App Profiles" [ref=e73] [cursor=pointer]:
                        - /url: /api/v1/app-profiles/
                      - button "Toggle the collapsible sidebar category 'App Profiles'" [ref=e74] [cursor=pointer]
                  - listitem [ref=e75]:
                    - generic [ref=e76]:
                      - link "Audits" [ref=e77] [cursor=pointer]:
                        - /url: /api/v1/audits/
                      - button "Toggle the collapsible sidebar category 'Audits'" [ref=e78] [cursor=pointer]
                  - listitem [ref=e79]:
                    - generic [ref=e80]:
                      - link "Auth" [ref=e81] [cursor=pointer]:
                        - /url: /api/v1/auth/
                      - button "Toggle the collapsible sidebar category 'Auth'" [ref=e82] [cursor=pointer]
                  - listitem [ref=e83]:
                    - generic [ref=e84]:
                      - link "Cloudaccounts" [ref=e85] [cursor=pointer]:
                        - /url: /api/v1/cloudaccounts/
                      - button "Toggle the collapsible sidebar category 'Cloudaccounts'" [ref=e86] [cursor=pointer]
                  - listitem [ref=e87]:
                    - generic [ref=e88]:
                      - link "Cloudconfigs" [ref=e89] [cursor=pointer]:
                        - /url: /api/v1/cloudconfigs/
                      - button "Toggle the collapsible sidebar category 'Cloudconfigs'" [ref=e90] [cursor=pointer]
                  - listitem [ref=e91]:
                    - generic [ref=e92]:
                      - link "Clouds" [ref=e93] [cursor=pointer]:
                        - /url: /api/v1/clouds/
                      - button "Toggle the collapsible sidebar category 'Clouds'" [ref=e94] [cursor=pointer]
                  - listitem [ref=e95]:
                    - generic [ref=e96]:
                      - link "Cluster Templates" [ref=e97] [cursor=pointer]:
                        - /url: /api/v1/cluster-templates/
                      - button "Toggle the collapsible sidebar category 'Cluster Templates'" [ref=e98] [cursor=pointer]
                  - listitem [ref=e99]:
                    - generic [ref=e100]:
                      - link "Clustergroups" [ref=e101] [cursor=pointer]:
                        - /url: /api/v1/clustergroups/
                      - button "Toggle the collapsible sidebar category 'Clustergroups'" [ref=e102] [cursor=pointer]
                  - listitem [ref=e103]:
                    - generic [ref=e104]:
                      - link "Clusterprofiles" [ref=e105] [cursor=pointer]:
                        - /url: /api/v1/clusterprofiles/
                      - button "Toggle the collapsible sidebar category 'Clusterprofiles'" [ref=e106] [cursor=pointer]
                  - listitem [ref=e107]:
                    - generic [ref=e108]:
                      - link "Dashboard" [ref=e109] [cursor=pointer]:
                        - /url: /api/v1/dashboard/
                      - button "Toggle the collapsible sidebar category 'Dashboard'" [ref=e110] [cursor=pointer]
                  - listitem [ref=e111]:
                    - generic [ref=e112]:
                      - link "Datasinks" [ref=e113] [cursor=pointer]:
                        - /url: /api/v1/datasinks/
                      - button "Toggle the collapsible sidebar category 'Datasinks'" [ref=e114] [cursor=pointer]
                  - listitem [ref=e115]:
                    - generic [ref=e116]:
                      - link "Edgehosts" [expanded] [ref=e117] [cursor=pointer]:
                        - /url: /api/v1/edgehosts/
                      - button "Toggle the collapsible sidebar category 'Edgehosts'" [ref=e118] [cursor=pointer]
                    - list [ref=e119]:
                      - listitem [ref=e120]:
                        - link "post Create the edge host device" [ref=e121] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-create/
                      - listitem [ref=e122]:
                        - link "get Retrieves a list of edge hosts metadata matching the filter condition" [ref=e123] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-hosts-metadata-quick-filter-get/
                      - listitem [ref=e124]:
                        - link "post Registers the edge host device" [ref=e125] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-register/
                      - listitem [ref=e126]:
                        - link "get Retrieves a list of edge hosts tags" [ref=e127] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-hosts-tags-get/
                      - listitem [ref=e128]:
                        - link "get Retrieves a list of edge tokens" [ref=e129] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-tokens-list/
                      - listitem [ref=e130]:
                        - link "post Create the edge token" [ref=e131] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-tokens-create/
                      - listitem [ref=e132]:
                        - link "del Deletes the specified edge token" [ref=e133] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-tokens-uid-delete/
                      - listitem [ref=e134]:
                        - link "get Returns the specified edge token" [ref=e135] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-tokens-uid-get/
                      - listitem [ref=e136]:
                        - link "put Updates the specified edge token" [ref=e137] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-tokens-uid-update/
                      - listitem [ref=e138]:
                        - link "put Revoke or re-activate the edge token access" [ref=e139] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-tokens-uid-state/
                      - listitem [ref=e140]:
                        - link "del Deletes the specified edge host device" [ref=e141] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-delete/
                      - listitem [ref=e142]:
                        - link "get Returns the specified edge host device" [ref=e143] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-get/
                      - listitem [ref=e144]:
                        - link "put Updates the specified edge host device" [ref=e145] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-update/
                      - listitem [ref=e146]:
                        - link "del Deassociate the clusters to the edge host" [ref=e147] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-cluster-deassociate/
                      - listitem [ref=e148]:
                        - link "patch Associate the clusters to the edge host" [ref=e149] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-cluster-associate/
                      - listitem [ref=e150]:
                        - link "get Get the specified edge host device configuration" [ref=e151] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-config-get/
                      - listitem [ref=e152]:
                        - link "patch Updates the edge host health" [ref=e153] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-health-update/
                      - listitem [ref=e154]:
                        - link "patch Update the specified edge host device host check sum" [ref=e155] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-device-host-check-sum-update/
                      - listitem [ref=e156]:
                        - link "patch Update the specified edge host device host pairing key" [ref=e157] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-device-host-pairing-key-update/
                      - listitem [ref=e158]:
                        - link "put Updates the specified edge host device meta" [ref=e159] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-meta-update/
                      - listitem [ref=e160]:
                        - link "get Returns the specified edge host's manifest" [ref=e161] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-pack-manifests-uid-get/
                      - listitem [ref=e162]:
                        - link "patch Patch update specified edge host's packs status" [ref=e163] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-packs-status-patch/
                      - listitem [ref=e164]:
                        - link "get Returns the associated profiles of a specified edge host device" [ref=e165] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-profiles-get/
                      - listitem [ref=e166]:
                        - link "put Associate cluster profiles to the specified edge host device" [ref=e167] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-profiles-update/
                      - listitem [ref=e168]:
                        - link "put Reset the cluster through edge host" [ref=e169] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-hosts-uid-reset/
                      - listitem [ref=e170]:
                        - link "get Download the specified edge host device spc" [ref=e171] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-spc-download/
                      - listitem [ref=e172]:
                        - link "patch Updates the specified edge host device tunnel configuration" [ref=e173] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-tunnel-config-update/
                      - listitem [ref=e174]:
                        - link "patch Updates the edge host tunnel status" [ref=e175] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-tunnel-status-update/
                      - listitem [ref=e176]:
                        - link "put Updates the specified edge host device vsphere properties" [ref=e177] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-host-devices-uid-vsphere-properties-update/
                  - listitem [ref=e178]:
                    - generic [ref=e179]:
                      - link "Events" [ref=e180] [cursor=pointer]:
                        - /url: /api/v1/events/
                      - button "Toggle the collapsible sidebar category 'Events'" [ref=e181] [cursor=pointer]
                  - listitem [ref=e182]:
                    - generic [ref=e183]:
                      - link "Features" [ref=e184] [cursor=pointer]:
                        - /url: /api/v1/features/
                      - button "Toggle the collapsible sidebar category 'Features'" [ref=e185] [cursor=pointer]
                  - listitem [ref=e186]:
                    - generic [ref=e187]:
                      - link "Filters" [ref=e188] [cursor=pointer]:
                        - /url: /api/v1/filters/
                      - button "Toggle the collapsible sidebar category 'Filters'" [ref=e189] [cursor=pointer]
                  - listitem [ref=e190]:
                    - generic [ref=e191]:
                      - link "Grpc" [ref=e192] [cursor=pointer]:
                        - /url: /api/v1/grpc/
                      - button "Toggle the collapsible sidebar category 'Grpc'" [ref=e193] [cursor=pointer]
                  - listitem [ref=e194]:
                    - generic [ref=e195]:
                      - link "Health" [ref=e196] [cursor=pointer]:
                        - /url: /api/v1/health/
                      - button "Toggle the collapsible sidebar category 'Health'" [ref=e197] [cursor=pointer]
                  - listitem [ref=e198]:
                    - generic [ref=e199]:
                      - link "Metrics" [ref=e200] [cursor=pointer]:
                        - /url: /api/v1/metrics/
                      - button "Toggle the collapsible sidebar category 'Metrics'" [ref=e201] [cursor=pointer]
                  - listitem [ref=e202]:
                    - generic [ref=e203]:
                      - link "Notifications" [ref=e204] [cursor=pointer]:
                        - /url: /api/v1/notifications/
                      - button "Toggle the collapsible sidebar category 'Notifications'" [ref=e205] [cursor=pointer]
                  - listitem [ref=e206]:
                    - generic [ref=e207]:
                      - link "Overlords" [ref=e208] [cursor=pointer]:
                        - /url: /api/v1/overlords/
                      - button "Toggle the collapsible sidebar category 'Overlords'" [ref=e209] [cursor=pointer]
                  - listitem [ref=e210]:
                    - generic [ref=e211]:
                      - link "Packs" [ref=e212] [cursor=pointer]:
                        - /url: /api/v1/packs/
                      - button "Toggle the collapsible sidebar category 'Packs'" [ref=e213] [cursor=pointer]
                  - listitem [ref=e214]:
                    - generic [ref=e215]:
                      - link "Pcg" [ref=e216] [cursor=pointer]:
                        - /url: /api/v1/pcg/
                      - button "Toggle the collapsible sidebar category 'Pcg'" [ref=e217] [cursor=pointer]
                  - listitem [ref=e218]:
                    - generic [ref=e219]:
                      - link "Permissions" [ref=e220] [cursor=pointer]:
                        - /url: /api/v1/permissions/
                      - button "Toggle the collapsible sidebar category 'Permissions'" [ref=e221] [cursor=pointer]
                  - listitem [ref=e222]:
                    - generic [ref=e223]:
                      - link "Plans" [ref=e224] [cursor=pointer]:
                        - /url: /api/v1/plans/
                      - button "Toggle the collapsible sidebar category 'Plans'" [ref=e225] [cursor=pointer]
                  - listitem [ref=e226]:
                    - generic [ref=e227]:
                      - link "Projects" [ref=e228] [cursor=pointer]:
                        - /url: /api/v1/projects/
                      - button "Toggle the collapsible sidebar category 'Projects'" [ref=e229] [cursor=pointer]
                  - listitem [ref=e230]:
                    - generic [ref=e231]:
                      - link "Registries" [ref=e232] [cursor=pointer]:
                        - /url: /api/v1/registries/
                      - button "Toggle the collapsible sidebar category 'Registries'" [ref=e233] [cursor=pointer]
                  - listitem [ref=e234]:
                    - generic [ref=e235]:
                      - link "Roles" [ref=e236] [cursor=pointer]:
                        - /url: /api/v1/roles/
                      - button "Toggle the collapsible sidebar category 'Roles'" [ref=e237] [cursor=pointer]
                  - listitem [ref=e238]:
                    - generic [ref=e239]:
                      - link "Services" [ref=e240] [cursor=pointer]:
                        - /url: /api/v1/services/
                      - button "Toggle the collapsible sidebar category 'Services'" [ref=e241] [cursor=pointer]
                  - listitem [ref=e242]:
                    - generic [ref=e243]:
                      - link "Spc Policies" [ref=e244] [cursor=pointer]:
                        - /url: /api/v1/spc-policies/
                      - button "Toggle the collapsible sidebar category 'Spc Policies'" [ref=e245] [cursor=pointer]
                  - listitem [ref=e246]:
                    - generic [ref=e247]:
                      - link "Spectroclusters" [ref=e248] [cursor=pointer]:
                        - /url: /api/v1/spectroclusters/
                      - button "Toggle the collapsible sidebar category 'Spectroclusters'" [ref=e249] [cursor=pointer]
                  - listitem [ref=e250]:
                    - generic [ref=e251]:
                      - link "System" [ref=e252] [cursor=pointer]:
                        - /url: /api/v1/system/
                      - button "Toggle the collapsible sidebar category 'System'" [ref=e253] [cursor=pointer]
                  - listitem [ref=e254]:
                    - generic [ref=e255]:
                      - link "Teams" [ref=e256] [cursor=pointer]:
                        - /url: /api/v1/teams/
                      - button "Toggle the collapsible sidebar category 'Teams'" [ref=e257] [cursor=pointer]
                  - listitem [ref=e258]:
                    - generic [ref=e259]:
                      - link "Tenants" [ref=e260] [cursor=pointer]:
                        - /url: /api/v1/tenants/
                      - button "Toggle the collapsible sidebar category 'Tenants'" [ref=e261] [cursor=pointer]
                  - listitem [ref=e262]:
                    - generic [ref=e263]:
                      - link "Tunnel" [ref=e264] [cursor=pointer]:
                        - /url: /api/v1/tunnel/
                      - button "Toggle the collapsible sidebar category 'Tunnel'" [ref=e265] [cursor=pointer]
                  - listitem [ref=e266]:
                    - generic [ref=e267]:
                      - link "Users" [ref=e268] [cursor=pointer]:
                        - /url: /api/v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e269] [cursor=pointer]
                  - listitem [ref=e270]:
                    - generic [ref=e271]:
                      - link "Workspaces" [ref=e272] [cursor=pointer]:
                        - /url: /api/v1/workspaces/
                      - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e273] [cursor=pointer]
              - listitem [ref=e274]:
                - generic [ref=e275]:
                  - link "Edge Management API V1" [ref=e276] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e277] [cursor=pointer]
              - listitem [ref=e278]:
                - generic [ref=e279]:
                  - link "Artifact Studio API V2" [ref=e280] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e281] [cursor=pointer]
      - main [ref=e282]:
        - generic [ref=e286]:
          - article [ref=e287]:
            - navigation "Breadcrumbs" [ref=e288]:
              - list [ref=e289]:
                - listitem [ref=e290]:
                  - link "Home page" [ref=e291] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e294]:
                  - link "Palette API V1" [ref=e295] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                - listitem [ref=e296]:
                  - link "Edgehosts" [ref=e297] [cursor=pointer]:
                    - /url: /api/v1/edgehosts/
                - listitem [ref=e298]:
                  - generic [ref=e299]: Get the specified edge host device configuration
            - generic [ref=e301]:
              - generic [ref=e302]:
                - heading "Get the specified edge host device configuration" [level=1] [ref=e303]
                - generic [ref=e304]:
                  - generic [ref=e305]: GET
                  - heading "https://api.spectrocloud.com/v1/edgehosts/:uid/config" [level=2] [ref=e306]
                - paragraph [ref=e308]: Get the specified edge host device configuration
                - heading [level=2] [ref=e309]:
                  - text: Request
                  - link "Direct link to request" [ref=e310] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e311]:
                  - heading "Path Parameters" [level=3] [ref=e313] [cursor=pointer]
                  - list [ref=e316]:
                    - generic [ref=e318]:
                      - strong [ref=e319]: uid
                      - generic [ref=e320]: string
                      - generic [ref=e322]: required
                - group [ref=e323]:
                  - heading "Header Parameters" [level=3] [ref=e325] [cursor=pointer]
                  - list [ref=e328]:
                    - generic [ref=e329]:
                      - generic [ref=e330]:
                        - strong [ref=e331]: ProjectUid
                        - generic [ref=e332]: string
                      - paragraph [ref=e333]: A project UID is required for project-scoped resources and should be omitted when targeting tenant-scoped resources
                - generic [ref=e334]:
                  - generic [ref=e335]:
                    - heading [level=2] [ref=e336]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e337] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e339]:
                      - tab "200" [selected] [ref=e340] [cursor=pointer]
                  - tabpanel [ref=e342]:
                    - paragraph [ref=e345]: OK
                    - generic [ref=e346]:
                      - tablist [ref=e349]:
                        - tab "application/json" [selected] [ref=e350] [cursor=pointer]
                      - tabpanel [ref=e352]:
                        - generic [ref=e353]:
                          - tablist [ref=e355]:
                            - tab "Schema" [selected] [ref=e356] [cursor=pointer]
                            - tab "Example (auto)" [ref=e358] [cursor=pointer]
                          - tabpanel [ref=e361]:
                            - group [ref=e362]:
                              - strong [ref=e364] [cursor=pointer]: Schema
                              - list [ref=e367]:
                                - generic [ref=e370]:
                                  - strong [ref=e371]: clusterUids
                                  - generic [ref=e372]: string[]
                                - group [ref=e374]:
                                  - generic "tunnelConfig object" [ref=e375] [cursor=pointer]:
                                    - generic [ref=e376]:
                                      - strong [ref=e377]: tunnelConfig
                                      - generic [ref=e378]: object
              - generic [ref=e379]:
                - group [ref=e380]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e382]'
                - generic [ref=e383]:
                  - tablist [ref=e384]:
                    - tab "curl" [selected] [ref=e385] [cursor=pointer]
                    - tab "python" [ref=e387] [cursor=pointer]
                    - tab "go" [ref=e389] [cursor=pointer]
                    - tab "nodejs" [ref=e391] [cursor=pointer]
                    - tab "java" [ref=e393] [cursor=pointer]
                  - tabpanel [ref=e395]:
                    - generic [ref=e396]:
                      - tablist [ref=e397]:
                        - tab "CURL" [selected] [ref=e398] [cursor=pointer]
                      - tabpanel [ref=e400]:
                        - generic [ref=e402]:
                          - code [ref=e404]:
                            - generic [ref=e405]: curl -L 'https://api.spectrocloud.com/v1/edgehosts/:uid/config' \
                            - generic [ref=e408]: "-H 'Accept: application/json' \\"
                            - generic [ref=e411]: "-H 'ApiKey: <ApiKey>'"
                          - generic [ref=e414]:
                            - button "Toggle word wrap" [ref=e415] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e418] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e424] [cursor=pointer]
          - navigation "Docs pages" [ref=e432]:
            - link "Previous « Associate the clusters to the edge host" [ref=e433] [cursor=pointer]:
              - /url: /api/v1/v-1-edge-host-devices-uid-cluster-associate/
              - generic [ref=e434]: Previous
              - generic [ref=e435]: « Associate the clusters to the edge host
            - link "Next Updates the edge host health »" [ref=e436] [cursor=pointer]:
              - /url: /api/v1/v-1-edge-host-devices-health-update/
              - generic [ref=e437]: Next
              - generic [ref=e438]: Updates the edge host health »
  - button [ref=e439] [cursor=pointer]:
    - generic [ref=e442]:
      - img "Project Logo" [ref=e443]
      - paragraph [ref=e444]: Ask AI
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