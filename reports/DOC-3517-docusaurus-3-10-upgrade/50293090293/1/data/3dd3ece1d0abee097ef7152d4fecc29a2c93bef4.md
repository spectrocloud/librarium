# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-plans-create/
- Location: visuals/screenshot.api.spec.ts:31:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  Expected an image 1280px by 1343px, received 1280px by 1414px. 30932 pixels (ratio 0.02 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - Expected an image 1280px by 1343px, received 1280px by 1414px. 30932 pixels (ratio 0.02 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - Expected an image 1280px by 1343px, received 1280px by 1414px. 30932 pixels (ratio 0.02 of all image pixels) are different.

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
                      - link "Plans" [expanded] [ref=e165] [cursor=pointer]:
                        - /url: /api/v1/plans/
                      - button "Toggle the collapsible sidebar category 'Plans'" [ref=e166] [cursor=pointer]
                    - list [ref=e167]:
                      - listitem [ref=e168]:
                        - link "get Retrieves a list of plans" [ref=e169] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-list/
                      - listitem [ref=e170]:
                        - link "post Creates a user plan" [ref=e171] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-create/
                      - listitem [ref=e172]:
                        - link "get Returns the specified plan" [ref=e173] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-uid-get/
                      - listitem [ref=e174]:
                        - link "del Deletes the specified Plan's credit data" [ref=e175] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-uid-credits-uid-delete/
                      - listitem [ref=e176]:
                        - link "put Updates the specified Plan's credit data" [ref=e177] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-uid-credits-uid-update/
                      - listitem [ref=e178]:
                        - link "patch Updates the specified plan's expiry" [ref=e179] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-uid-expiry-patch/
                      - listitem [ref=e180]:
                        - link "post Adds free credit to the specified plan" [ref=e181] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-uid-free-credit-add/
                      - listitem [ref=e182]:
                        - link "put Updates the specified plan's limit" [ref=e183] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-uid-plan-limit-update/
                      - listitem [ref=e184]:
                        - link "put Changes the plan type for the specified plan" [ref=e185] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-uid-plan-type-update/
                      - listitem [ref=e186]:
                        - link "patch Adds renewal data to the existing plan" [ref=e187] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-uid-renewal/
                      - listitem [ref=e188]:
                        - link "post Adds sla breach credit to the specified plan" [ref=e189] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-uid-sla-credit-add/
                  - listitem [ref=e190]:
                    - generic [ref=e191]:
                      - link "Projects" [ref=e192] [cursor=pointer]:
                        - /url: /api/v1/projects/
                      - button "Toggle the collapsible sidebar category 'Projects'" [ref=e193] [cursor=pointer]
                  - listitem [ref=e194]:
                    - generic [ref=e195]:
                      - link "Registries" [ref=e196] [cursor=pointer]:
                        - /url: /api/v1/registries/
                      - button "Toggle the collapsible sidebar category 'Registries'" [ref=e197] [cursor=pointer]
                  - listitem [ref=e198]:
                    - generic [ref=e199]:
                      - link "Roles" [ref=e200] [cursor=pointer]:
                        - /url: /api/v1/roles/
                      - button "Toggle the collapsible sidebar category 'Roles'" [ref=e201] [cursor=pointer]
                  - listitem [ref=e202]:
                    - generic [ref=e203]:
                      - link "Services" [ref=e204] [cursor=pointer]:
                        - /url: /api/v1/services/
                      - button "Toggle the collapsible sidebar category 'Services'" [ref=e205] [cursor=pointer]
                  - listitem [ref=e206]:
                    - generic [ref=e207]:
                      - link "Spc Policies" [ref=e208] [cursor=pointer]:
                        - /url: /api/v1/spc-policies/
                      - button "Toggle the collapsible sidebar category 'Spc Policies'" [ref=e209] [cursor=pointer]
                  - listitem [ref=e210]:
                    - generic [ref=e211]:
                      - link "Spectroclusters" [ref=e212] [cursor=pointer]:
                        - /url: /api/v1/spectroclusters/
                      - button "Toggle the collapsible sidebar category 'Spectroclusters'" [ref=e213] [cursor=pointer]
                  - listitem [ref=e214]:
                    - generic [ref=e215]:
                      - link "System" [ref=e216] [cursor=pointer]:
                        - /url: /api/v1/system/
                      - button "Toggle the collapsible sidebar category 'System'" [ref=e217] [cursor=pointer]
                  - listitem [ref=e218]:
                    - generic [ref=e219]:
                      - link "Teams" [ref=e220] [cursor=pointer]:
                        - /url: /api/v1/teams/
                      - button "Toggle the collapsible sidebar category 'Teams'" [ref=e221] [cursor=pointer]
                  - listitem [ref=e222]:
                    - generic [ref=e223]:
                      - link "Tenants" [ref=e224] [cursor=pointer]:
                        - /url: /api/v1/tenants/
                      - button "Toggle the collapsible sidebar category 'Tenants'" [ref=e225] [cursor=pointer]
                  - listitem [ref=e226]:
                    - generic [ref=e227]:
                      - link "Tunnel" [ref=e228] [cursor=pointer]:
                        - /url: /api/v1/tunnel/
                      - button "Toggle the collapsible sidebar category 'Tunnel'" [ref=e229] [cursor=pointer]
                  - listitem [ref=e230]:
                    - generic [ref=e231]:
                      - link "Users" [ref=e232] [cursor=pointer]:
                        - /url: /api/v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e233] [cursor=pointer]
                  - listitem [ref=e234]:
                    - generic [ref=e235]:
                      - link "Workspaces" [ref=e236] [cursor=pointer]:
                        - /url: /api/v1/workspaces/
                      - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e237] [cursor=pointer]
              - listitem [ref=e238]:
                - generic [ref=e239]:
                  - link "Edge Management API V1" [ref=e240] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e241] [cursor=pointer]
              - listitem [ref=e242]:
                - generic [ref=e243]:
                  - link "Artifact Studio API V2" [ref=e244] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e245] [cursor=pointer]
      - main [ref=e246]:
        - generic [ref=e250]:
          - article [ref=e251]:
            - navigation "Breadcrumbs" [ref=e252]:
              - list [ref=e253]:
                - listitem [ref=e254]:
                  - link "Home page" [ref=e255] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e258]:
                  - link "Palette API V1" [ref=e259] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                - listitem [ref=e260]:
                  - link "Plans" [ref=e261] [cursor=pointer]:
                    - /url: /api/v1/plans/
                - listitem [ref=e262]:
                  - generic [ref=e263]: Creates a user plan
            - generic [ref=e265]:
              - generic [ref=e266]:
                - heading "Creates a user plan" [level=1] [ref=e267]
                - generic [ref=e268]:
                  - generic [ref=e269]: POST
                  - heading "https://api.spectrocloud.com/v1/plans" [level=2] [ref=e270]
                - paragraph [ref=e272]: Creates a user plan
                - heading [level=2] [ref=e273]:
                  - text: Request
                  - link "Direct link to request" [ref=e274] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e275]:
                  - heading "Header Parameters" [level=3] [ref=e277] [cursor=pointer]
                  - list [ref=e280]:
                    - generic [ref=e281]:
                      - generic [ref=e282]:
                        - strong [ref=e283]: ProjectUid
                        - generic [ref=e284]: string
                      - paragraph [ref=e285]: A project UID is required for project-scoped resources and should be omitted when targeting tenant-scoped resources
                - generic [ref=e286]:
                  - tablist [ref=e289]:
                    - tab "application/json" [selected] [ref=e290] [cursor=pointer]
                  - tabpanel [ref=e292]:
                    - generic [ref=e293]:
                      - tablist [ref=e295]:
                        - tab "Body" [selected] [ref=e296] [cursor=pointer]
                        - tab "Example (auto)" [ref=e298] [cursor=pointer]
                      - tabpanel [ref=e301]:
                        - group [ref=e302]:
                          - heading "Body" [level=3] [ref=e304] [cursor=pointer]
                          - list [ref=e307]:
                            - group [ref=e309]:
                              - generic "metadata object" [ref=e310] [cursor=pointer]:
                                - generic [ref=e311]:
                                  - strong [ref=e312]: metadata
                                  - generic [ref=e313]: object
                            - group [ref=e315]:
                              - strong [ref=e318] [cursor=pointer]: spec
                            - group [ref=e320]:
                              - generic "status object" [ref=e321] [cursor=pointer]:
                                - generic [ref=e322]:
                                  - strong [ref=e323]: status
                                  - generic [ref=e324]: object
                - generic [ref=e325]:
                  - generic [ref=e326]:
                    - heading [level=2] [ref=e327]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e328] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e330]:
                      - tab "201" [selected] [ref=e331] [cursor=pointer]
                  - tabpanel [ref=e333]:
                    - paragraph [ref=e336]: Created successfully
                    - group [ref=e337]:
                      - strong [ref=e339] [cursor=pointer]: Response Headers
                    - generic [ref=e340]:
                      - tablist [ref=e343]:
                        - tab "application/json" [selected] [ref=e344] [cursor=pointer]
                      - tabpanel [ref=e346]:
                        - generic [ref=e347]:
                          - tablist [ref=e349]:
                            - tab "Schema" [selected] [ref=e350] [cursor=pointer]
                            - tab "Example (auto)" [ref=e352] [cursor=pointer]
                          - tabpanel [ref=e355]:
                            - group [ref=e356]:
                              - strong [ref=e358] [cursor=pointer]: Schema
                              - list [ref=e361]:
                                - generic [ref=e364]:
                                  - strong [ref=e365]: uid
                                  - generic [ref=e366]: string
                                  - generic [ref=e368]: required
              - generic [ref=e369]:
                - group [ref=e370]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e372]'
                - generic [ref=e373]:
                  - tablist [ref=e374]:
                    - tab "curl" [selected] [ref=e375] [cursor=pointer]
                    - tab "python" [ref=e377] [cursor=pointer]
                    - tab "go" [ref=e379] [cursor=pointer]
                    - tab "nodejs" [ref=e381] [cursor=pointer]
                    - tab "java" [ref=e383] [cursor=pointer]
                  - tabpanel [ref=e385]:
                    - generic [ref=e386]:
                      - tablist [ref=e387]:
                        - tab "CURL" [selected] [ref=e388] [cursor=pointer]
                      - tabpanel [ref=e390]:
                        - generic [ref=e392]:
                          - code [ref=e394]:
                            - generic [ref=e395]: curl -L 'https://api.spectrocloud.com/v1/plans' \
                            - generic [ref=e398]: "-H 'Content-Type: application/json' \\"
                            - generic [ref=e401]: "-H 'Accept: application/json' \\"
                            - generic [ref=e404]: "-H 'ApiKey: <ApiKey>' \\"
                            - generic [ref=e407]: "-d '{"
                            - generic [ref=e410]: "\"metadata\": {"
                            - generic [ref=e413]: "\"annotations\": {},"
                            - generic [ref=e416]: "\"creationTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e419]: "\"deletionTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e422]: "\"labels\": {},"
                            - generic [ref=e425]: "\"lastModifiedTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e428]: "\"name\": \"string\","
                            - generic [ref=e431]: "\"uid\": \"string\""
                            - generic [ref=e434]: "},"
                            - generic [ref=e437]: "\"spec\": {"
                            - generic [ref=e440]: "\"cost\": {"
                            - generic [ref=e443]: "\"discount\": 0,"
                            - generic [ref=e446]: "\"price\": 0"
                            - generic [ref=e449]: "},"
                            - generic [ref=e452]: "\"developerCredits\": {"
                            - generic [ref=e455]: "\"cpu\": 0,"
                            - generic [ref=e458]: "\"memoryGiB\": 0,"
                            - generic [ref=e461]: "\"storageGiB\": 0,"
                            - generic [ref=e464]: "\"virtualClustersLimit\": 0"
                            - generic [ref=e467]: "},"
                            - generic [ref=e470]: "\"expiry\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e473]: "\"freeCredits\": ["
                            - generic [ref=e476]: "{"
                            - generic [ref=e479]: "\"cpuCoreHours\": 0,"
                            - generic [ref=e482]: "\"creditUid\": \"string\","
                            - generic [ref=e485]: "\"expiry\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e488]: "\"name\": \"string\","
                            - generic [ref=e491]: "\"start\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e494]: "\"type\": \"Pure\""
                            - generic [ref=e497]: "}"
                            - generic [ref=e500]: "],"
                            - generic [ref=e503]: "\"planLimit\": {"
                            - generic [ref=e506]: "\"alloy\": {"
                            - generic [ref=e509]: "\"cpuCoreHours\": 0,"
                            - generic [ref=e512]: "\"overageLimitPercentage\": 25,"
                            - generic [ref=e515]: "\"warnLimitPercentage\": 90"
                            - generic [ref=e518]: "},"
                            - generic [ref=e521]: "\"isOnDemand\": true,"
                            - generic [ref=e524]: "\"isUnlimited\": true,"
                            - generic [ref=e527]: "\"pure\": {"
                            - generic [ref=e530]: "\"cpuCoreHours\": 0,"
                            - generic [ref=e533]: "\"overageLimitPercentage\": 25,"
                            - generic [ref=e536]: "\"warnLimitPercentage\": 90"
                            - generic [ref=e539]: "}"
                            - generic [ref=e542]: "},"
                            - generic [ref=e545]: "\"renewal\": {"
                            - generic [ref=e548]: "\"expiry\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e551]: "\"planLimit\": {"
                            - generic [ref=e554]: "\"alloy\": {"
                            - generic [ref=e557]: "\"cpuCoreHours\": 0,"
                            - generic [ref=e560]: "\"overageLimitPercentage\": 25,"
                            - generic [ref=e563]: "\"warnLimitPercentage\": 90"
                            - generic [ref=e566]: "},"
                            - generic [ref=e569]: "\"isOnDemand\": true,"
                            - generic [ref=e572]: "\"isUnlimited\": true,"
                            - generic [ref=e575]: "\"pure\": {"
                            - generic [ref=e578]: "\"cpuCoreHours\": 0,"
                            - generic [ref=e581]: "\"overageLimitPercentage\": 25,"
                            - generic [ref=e584]: "\"warnLimitPercentage\": 90"
                            - generic [ref=e587]: "}"
                            - generic [ref=e590]: "},"
                            - generic [ref=e593]: "\"start\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e596]: "\"type\": \"Trial\""
                            - generic [ref=e599]: "},"
                            - generic [ref=e602]: "\"slaCredits\": ["
                            - generic [ref=e605]: "{"
                            - generic [ref=e608]: "\"cpuCoreHours\": 0,"
                            - generic [ref=e611]: "\"creditUid\": \"string\","
                            - generic [ref=e614]: "\"expiry\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e617]: "\"name\": \"string\","
                            - generic [ref=e620]: "\"start\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e623]: "\"type\": \"Pure\""
                            - generic [ref=e626]: "}"
                            - generic [ref=e629]: "],"
                            - generic [ref=e632]: "\"start\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e635]: "\"tierPricing\": {"
                            - generic [ref=e638]: "\"alloyPricing\": ["
                            - generic [ref=e641]: "{"
                            - generic [ref=e644]: "\"discount\": 0,"
                            - generic [ref=e647]: "\"startFrom\": 0,"
                            - generic [ref=e650]: "\"unitAmount\": 0,"
                            - generic [ref=e653]: "\"upTo\": 0,"
                            - generic [ref=e656]: "\"upToInfinity\": true"
                            - generic [ref=e659]: "}"
                            - generic [ref=e662]: "],"
                            - generic [ref=e665]: "\"purePricing\": ["
                            - generic [ref=e668]: "{"
                            - generic [ref=e671]: "\"discount\": 0,"
                            - generic [ref=e674]: "\"startFrom\": 0,"
                            - generic [ref=e677]: "\"unitAmount\": 0,"
                            - generic [ref=e680]: "\"upTo\": 0,"
                            - generic [ref=e683]: "\"upToInfinity\": true"
                            - generic [ref=e686]: "}"
                            - generic [ref=e689]: "]"
                            - generic [ref=e692]: "},"
                            - generic [ref=e695]: "\"type\": \"Trial\""
                            - generic [ref=e698]: "},"
                            - generic [ref=e701]: "\"status\": {"
                            - generic [ref=e704]: "\"changeLogs\": ["
                            - generic [ref=e707]: "\"string\""
                            - generic [ref=e710]: "]"
                            - generic [ref=e713]: "}"
                            - generic [ref=e716]: "}'"
                          - generic [ref=e719]:
                            - button "Toggle word wrap" [ref=e720] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e723] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e729] [cursor=pointer]
          - navigation "Docs pages" [ref=e737]:
            - link "Previous « Retrieves a list of plans" [ref=e738] [cursor=pointer]:
              - /url: /api/v1/v-1-plans-list/
              - generic [ref=e739]: Previous
              - generic [ref=e740]: « Retrieves a list of plans
            - link "Next Returns the specified plan »" [ref=e741] [cursor=pointer]:
              - /url: /api/v1/v-1-plans-uid-get/
              - generic [ref=e742]: Next
              - generic [ref=e743]: Returns the specified plan »
  - button [ref=e744] [cursor=pointer]:
    - generic [ref=e747]:
      - img "Project Logo" [ref=e748]
      - paragraph [ref=e749]: Ask AI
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