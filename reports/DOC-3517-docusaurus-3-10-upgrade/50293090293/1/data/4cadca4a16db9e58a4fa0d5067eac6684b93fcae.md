# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-workspace-ops-backup-update/
- Location: visuals/screenshot.api.spec.ts:31:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  Expected an image 1280px by 1204px, received 1280px by 1275px. 26960 pixels (ratio 0.02 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - Expected an image 1280px by 1204px, received 1280px by 1275px. 26960 pixels (ratio 0.02 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - Expected an image 1280px by 1204px, received 1280px by 1275px. 26960 pixels (ratio 0.02 of all image pixels) are different.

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
                      - link "Edgehosts" [ref=e117] [cursor=pointer]:
                        - /url: /api/v1/edgehosts/
                      - button "Toggle the collapsible sidebar category 'Edgehosts'" [ref=e118] [cursor=pointer]
                  - listitem [ref=e119]:
                    - generic [ref=e120]:
                      - link "Events" [ref=e121] [cursor=pointer]:
                        - /url: /api/v1/events/
                      - button "Toggle the collapsible sidebar category 'Events'" [ref=e122] [cursor=pointer]
                  - listitem [ref=e123]:
                    - generic [ref=e124]:
                      - link "Features" [ref=e125] [cursor=pointer]:
                        - /url: /api/v1/features/
                      - button "Toggle the collapsible sidebar category 'Features'" [ref=e126] [cursor=pointer]
                  - listitem [ref=e127]:
                    - generic [ref=e128]:
                      - link "Filters" [ref=e129] [cursor=pointer]:
                        - /url: /api/v1/filters/
                      - button "Toggle the collapsible sidebar category 'Filters'" [ref=e130] [cursor=pointer]
                  - listitem [ref=e131]:
                    - generic [ref=e132]:
                      - link "Grpc" [ref=e133] [cursor=pointer]:
                        - /url: /api/v1/grpc/
                      - button "Toggle the collapsible sidebar category 'Grpc'" [ref=e134] [cursor=pointer]
                  - listitem [ref=e135]:
                    - generic [ref=e136]:
                      - link "Health" [ref=e137] [cursor=pointer]:
                        - /url: /api/v1/health/
                      - button "Toggle the collapsible sidebar category 'Health'" [ref=e138] [cursor=pointer]
                  - listitem [ref=e139]:
                    - generic [ref=e140]:
                      - link "Metrics" [ref=e141] [cursor=pointer]:
                        - /url: /api/v1/metrics/
                      - button "Toggle the collapsible sidebar category 'Metrics'" [ref=e142] [cursor=pointer]
                  - listitem [ref=e143]:
                    - generic [ref=e144]:
                      - link "Notifications" [ref=e145] [cursor=pointer]:
                        - /url: /api/v1/notifications/
                      - button "Toggle the collapsible sidebar category 'Notifications'" [ref=e146] [cursor=pointer]
                  - listitem [ref=e147]:
                    - generic [ref=e148]:
                      - link "Overlords" [ref=e149] [cursor=pointer]:
                        - /url: /api/v1/overlords/
                      - button "Toggle the collapsible sidebar category 'Overlords'" [ref=e150] [cursor=pointer]
                  - listitem [ref=e151]:
                    - generic [ref=e152]:
                      - link "Packs" [ref=e153] [cursor=pointer]:
                        - /url: /api/v1/packs/
                      - button "Toggle the collapsible sidebar category 'Packs'" [ref=e154] [cursor=pointer]
                  - listitem [ref=e155]:
                    - generic [ref=e156]:
                      - link "Pcg" [ref=e157] [cursor=pointer]:
                        - /url: /api/v1/pcg/
                      - button "Toggle the collapsible sidebar category 'Pcg'" [ref=e158] [cursor=pointer]
                  - listitem [ref=e159]:
                    - generic [ref=e160]:
                      - link "Permissions" [ref=e161] [cursor=pointer]:
                        - /url: /api/v1/permissions/
                      - button "Toggle the collapsible sidebar category 'Permissions'" [ref=e162] [cursor=pointer]
                  - listitem [ref=e163]:
                    - generic [ref=e164]:
                      - link "Plans" [ref=e165] [cursor=pointer]:
                        - /url: /api/v1/plans/
                      - button "Toggle the collapsible sidebar category 'Plans'" [ref=e166] [cursor=pointer]
                  - listitem [ref=e167]:
                    - generic [ref=e168]:
                      - link "Projects" [ref=e169] [cursor=pointer]:
                        - /url: /api/v1/projects/
                      - button "Toggle the collapsible sidebar category 'Projects'" [ref=e170] [cursor=pointer]
                  - listitem [ref=e171]:
                    - generic [ref=e172]:
                      - link "Registries" [ref=e173] [cursor=pointer]:
                        - /url: /api/v1/registries/
                      - button "Toggle the collapsible sidebar category 'Registries'" [ref=e174] [cursor=pointer]
                  - listitem [ref=e175]:
                    - generic [ref=e176]:
                      - link "Roles" [ref=e177] [cursor=pointer]:
                        - /url: /api/v1/roles/
                      - button "Toggle the collapsible sidebar category 'Roles'" [ref=e178] [cursor=pointer]
                  - listitem [ref=e179]:
                    - generic [ref=e180]:
                      - link "Services" [ref=e181] [cursor=pointer]:
                        - /url: /api/v1/services/
                      - button "Toggle the collapsible sidebar category 'Services'" [ref=e182] [cursor=pointer]
                  - listitem [ref=e183]:
                    - generic [ref=e184]:
                      - link "Spc Policies" [ref=e185] [cursor=pointer]:
                        - /url: /api/v1/spc-policies/
                      - button "Toggle the collapsible sidebar category 'Spc Policies'" [ref=e186] [cursor=pointer]
                  - listitem [ref=e187]:
                    - generic [ref=e188]:
                      - link "Spectroclusters" [ref=e189] [cursor=pointer]:
                        - /url: /api/v1/spectroclusters/
                      - button "Toggle the collapsible sidebar category 'Spectroclusters'" [ref=e190] [cursor=pointer]
                  - listitem [ref=e191]:
                    - generic [ref=e192]:
                      - link "System" [ref=e193] [cursor=pointer]:
                        - /url: /api/v1/system/
                      - button "Toggle the collapsible sidebar category 'System'" [ref=e194] [cursor=pointer]
                  - listitem [ref=e195]:
                    - generic [ref=e196]:
                      - link "Teams" [ref=e197] [cursor=pointer]:
                        - /url: /api/v1/teams/
                      - button "Toggle the collapsible sidebar category 'Teams'" [ref=e198] [cursor=pointer]
                  - listitem [ref=e199]:
                    - generic [ref=e200]:
                      - link "Tenants" [ref=e201] [cursor=pointer]:
                        - /url: /api/v1/tenants/
                      - button "Toggle the collapsible sidebar category 'Tenants'" [ref=e202] [cursor=pointer]
                  - listitem [ref=e203]:
                    - generic [ref=e204]:
                      - link "Tunnel" [ref=e205] [cursor=pointer]:
                        - /url: /api/v1/tunnel/
                      - button "Toggle the collapsible sidebar category 'Tunnel'" [ref=e206] [cursor=pointer]
                  - listitem [ref=e207]:
                    - generic [ref=e208]:
                      - link "Users" [ref=e209] [cursor=pointer]:
                        - /url: /api/v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e210] [cursor=pointer]
                  - listitem [ref=e211]:
                    - generic [ref=e212]:
                      - link "Workspaces" [expanded] [ref=e213] [cursor=pointer]:
                        - /url: /api/v1/workspaces/
                      - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e214] [cursor=pointer]
                    - list [ref=e215]:
                      - listitem [ref=e216]:
                        - link "post Create workspace" [ref=e217] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspaces-create/
                      - listitem [ref=e218]:
                        - link "get Returns the specified team's workspaces and roles data" [ref=e219] [cursor=pointer]:
                          - /url: /api/v1/v-1-teams-workspace-get-roles/
                      - listitem [ref=e220]:
                        - link "put Updates the workspace roles for the specified team" [ref=e221] [cursor=pointer]:
                          - /url: /api/v1/v-1-teams-workspace-roles-put/
                      - listitem [ref=e222]:
                        - link "get Returns the specified User workspaces and Roles information" [ref=e223] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-workspace-get-roles/
                      - listitem [ref=e224]:
                        - link "put Updates the workspace roles for user" [ref=e225] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-workspace-roles-put/
                      - listitem [ref=e226]:
                        - link "get Validates the workspace name" [ref=e227] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspaces-validate-name/
                      - listitem [ref=e228]:
                        - link "del Deletes the specified workspace" [ref=e229] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspaces-uid-delete/
                      - listitem [ref=e230]:
                        - link "get Returns the specified workspace" [ref=e231] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspaces-uid-get/
                      - listitem [ref=e232]:
                        - link "del Delete workspace backup" [ref=e233] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspace-ops-backup-delete/
                      - listitem [ref=e234]:
                        - link "get Returns the workspace backup result" [ref=e235] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspace-ops-backup-get/
                      - listitem [ref=e236]:
                        - link "post Create workspace backup settings" [ref=e237] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspace-ops-backup-create/
                      - listitem [ref=e238]:
                        - link "put Update workspace backup settings" [ref=e239] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspace-ops-backup-update/
                      - listitem [ref=e240]:
                        - link "post Create On demand Workspace Backup" [ref=e241] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspace-ops-backup-on-demand-create/
                      - listitem [ref=e242]:
                        - link "put Updates the specified workspace namespaces" [ref=e243] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspaces-uid-cluster-namespaces-update/
                      - listitem [ref=e244]:
                        - link "post Create cluster rbac in workspace" [ref=e245] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspaces-cluster-rbac-create/
                      - listitem [ref=e246]:
                        - link "del Deletes the specified workspace cluster rbac" [ref=e247] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspaces-uid-cluster-rbac-delete/
                      - listitem [ref=e248]:
                        - link "put Updates the specified workspace cluster rbac" [ref=e249] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspaces-uid-cluster-rbac-update/
                      - listitem [ref=e250]:
                        - link "put Updates the specified workspace meta" [ref=e251] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspaces-uid-meta-update/
                      - listitem [ref=e252]:
                        - link "put Updates the specified workspace resource allocations" [ref=e253] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspaces-uid-resource-allocations-update/
                      - listitem [ref=e254]:
                        - link "get Returns the workspace restore result" [ref=e255] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspace-ops-restore-get/
                      - listitem [ref=e256]:
                        - link "post Create On demand Workspace Restore" [ref=e257] [cursor=pointer]:
                          - /url: /api/v1/v-1-workspace-ops-restore-on-demand-create/
              - listitem [ref=e258]:
                - generic [ref=e259]:
                  - link "Edge Management API V1" [ref=e260] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e261] [cursor=pointer]
              - listitem [ref=e262]:
                - generic [ref=e263]:
                  - link "Artifact Studio API V2" [ref=e264] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e265] [cursor=pointer]
      - main [ref=e266]:
        - generic [ref=e270]:
          - article [ref=e271]:
            - navigation "Breadcrumbs" [ref=e272]:
              - list [ref=e273]:
                - listitem [ref=e274]:
                  - link "Home page" [ref=e275] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e278]:
                  - link "Palette API V1" [ref=e279] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                - listitem [ref=e280]:
                  - link "Workspaces" [ref=e281] [cursor=pointer]:
                    - /url: /api/v1/workspaces/
                - listitem [ref=e282]:
                  - generic [ref=e283]: Update workspace backup settings
            - generic [ref=e285]:
              - generic [ref=e286]:
                - heading "Update workspace backup settings" [level=1] [ref=e287]
                - generic [ref=e288]:
                  - generic [ref=e289]: PUT
                  - heading "https://api.spectrocloud.com/v1/workspaces/:uid/backup" [level=2] [ref=e290]
                - paragraph [ref=e292]: Update workspace backup settings
                - heading [level=2] [ref=e293]:
                  - text: Request
                  - link "Direct link to request" [ref=e294] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e295]:
                  - heading "Path Parameters" [level=3] [ref=e297] [cursor=pointer]
                  - list [ref=e300]:
                    - generic [ref=e302]:
                      - strong [ref=e303]: uid
                      - generic [ref=e304]: string
                      - generic [ref=e306]: required
                - group [ref=e307]:
                  - heading "Header Parameters" [level=3] [ref=e309] [cursor=pointer]
                  - list [ref=e312]:
                    - generic [ref=e313]:
                      - generic [ref=e314]:
                        - strong [ref=e315]: ProjectUid
                        - generic [ref=e316]: string
                      - paragraph [ref=e317]: A project UID is required for project-scoped resources and should be omitted when targeting tenant-scoped resources
                - generic [ref=e318]:
                  - tablist [ref=e321]:
                    - tab "application/json" [selected] [ref=e322] [cursor=pointer]
                  - tabpanel [ref=e324]:
                    - generic [ref=e325]:
                      - tablist [ref=e327]:
                        - tab "Body" [selected] [ref=e328] [cursor=pointer]
                        - tab "Example (auto)" [ref=e330] [cursor=pointer]
                      - tabpanel [ref=e333]:
                        - group [ref=e334]:
                          - heading "Body" [level=3] [ref=e336] [cursor=pointer]
                          - list [ref=e339]:
                            - group [ref=e341]:
                              - strong [ref=e344] [cursor=pointer]: backupConfig
                            - generic [ref=e347]:
                              - strong [ref=e348]: clusterUids
                              - generic [ref=e349]: string[]
                            - generic [ref=e352]:
                              - strong [ref=e353]: includeAllClusters
                              - generic [ref=e354]: boolean
                - generic [ref=e355]:
                  - generic [ref=e356]:
                    - heading [level=2] [ref=e357]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e358] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e360]:
                      - tab "204" [selected] [ref=e361] [cursor=pointer]
                  - tabpanel [ref=e363]:
                    - paragraph [ref=e366]: The resource was updated successfully
              - generic [ref=e367]:
                - group [ref=e368]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e370]'
                - generic [ref=e371]:
                  - tablist [ref=e372]:
                    - tab "curl" [selected] [ref=e373] [cursor=pointer]
                    - tab "python" [ref=e375] [cursor=pointer]
                    - tab "go" [ref=e377] [cursor=pointer]
                    - tab "nodejs" [ref=e379] [cursor=pointer]
                    - tab "java" [ref=e381] [cursor=pointer]
                  - tabpanel [ref=e383]:
                    - generic [ref=e384]:
                      - tablist [ref=e385]:
                        - tab "CURL" [selected] [ref=e386] [cursor=pointer]
                      - tabpanel [ref=e388]:
                        - generic [ref=e390]:
                          - code [ref=e392]:
                            - generic [ref=e393]: curl -L -X PUT 'https://api.spectrocloud.com/v1/workspaces/:uid/backup' \
                            - generic [ref=e396]: "-H 'Content-Type: application/json' \\"
                            - generic [ref=e399]: "-H 'ApiKey: <ApiKey>' \\"
                            - generic [ref=e402]: "-d '{"
                            - generic [ref=e405]: "\"backupConfig\": {"
                            - generic [ref=e408]: "\"backupLocationName\": \"string\","
                            - generic [ref=e411]: "\"backupLocationUid\": \"string\","
                            - generic [ref=e414]: "\"backupName\": \"string\","
                            - generic [ref=e417]: "\"backupPrefix\": \"string\","
                            - generic [ref=e420]: "\"durationInHours\": 0,"
                            - generic [ref=e423]: "\"includeAllDisks\": true,"
                            - generic [ref=e426]: "\"includeClusterResourceMode\": \"Always\","
                            - generic [ref=e429]: "\"includeClusterResources\": true,"
                            - generic [ref=e432]: "\"locationType\": \"string\","
                            - generic [ref=e435]: "\"namespaces\": ["
                            - generic [ref=e438]: "\"string\""
                            - generic [ref=e441]: "],"
                            - generic [ref=e444]: "\"schedule\": {"
                            - generic [ref=e447]: "\"scheduledRunTime\": \"string\""
                            - generic [ref=e450]: "}"
                            - generic [ref=e453]: "},"
                            - generic [ref=e456]: "\"clusterUids\": ["
                            - generic [ref=e459]: "\"string\""
                            - generic [ref=e462]: "],"
                            - generic [ref=e465]: "\"includeAllClusters\": true"
                            - generic [ref=e468]: "}'"
                          - generic [ref=e471]:
                            - button "Toggle word wrap" [ref=e472] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e475] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e481] [cursor=pointer]
          - navigation "Docs pages" [ref=e489]:
            - link "Previous « Create workspace backup settings" [ref=e490] [cursor=pointer]:
              - /url: /api/v1/v-1-workspace-ops-backup-create/
              - generic [ref=e491]: Previous
              - generic [ref=e492]: « Create workspace backup settings
            - link "Next Create On demand Workspace Backup »" [ref=e493] [cursor=pointer]:
              - /url: /api/v1/v-1-workspace-ops-backup-on-demand-create/
              - generic [ref=e494]: Next
              - generic [ref=e495]: Create On demand Workspace Backup »
  - button [ref=e496] [cursor=pointer]:
    - generic [ref=e499]:
      - img "Project Logo" [ref=e500]
      - paragraph [ref=e501]: Ask AI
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