# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-registries-pack-list/
- Location: visuals/screenshot.api.spec.ts:31:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  14173 pixels (ratio 0.01 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 14173 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 14173 pixels (ratio 0.01 of all image pixels) are different.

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
                      - link "Registries" [expanded] [ref=e173] [cursor=pointer]:
                        - /url: /api/v1/registries/
                      - button "Toggle the collapsible sidebar category 'Registries'" [ref=e174] [cursor=pointer]
                    - list [ref=e175]:
                      - listitem [ref=e176]:
                        - link "get Retrieves a list of Helm registries" [ref=e177] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-helm-list/
                      - listitem [ref=e178]:
                        - link "post Creates a helm registry" [ref=e179] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-helm-create/
                      - listitem [ref=e180]:
                        - link "get Retrieves a list of helm registries as summary" [ref=e181] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-helm-summary-list/
                      - listitem [ref=e182]:
                        - link "post Check if helm registry is valid" [ref=e183] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-helm-validate/
                      - listitem [ref=e184]:
                        - link "del Deletes the specified helm registry" [ref=e185] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-helm-uid-delete/
                      - listitem [ref=e186]:
                        - link "get Returns the specified Helm registry" [ref=e187] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-helm-uid-get/
                      - listitem [ref=e188]:
                        - link "put Updates the specified helm registry" [ref=e189] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-helm-uid-update/
                      - listitem [ref=e190]:
                        - link "post Sync Helm registry" [ref=e191] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-helm-uid-sync/
                      - listitem [ref=e192]:
                        - link "get Get helm registry sync status" [ref=e193] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-helm-uid-sync-status/
                      - listitem [ref=e194]:
                        - link "get Retrieves a list of registries metadata" [ref=e195] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-metadata/
                      - listitem [ref=e196]:
                        - link "post Creates a basic oci registry" [ref=e197] [cursor=pointer]:
                          - /url: /api/v1/v-1-basic-oci-registries-create/
                      - listitem [ref=e198]:
                        - link "post Check if oci registry is valid" [ref=e199] [cursor=pointer]:
                          - /url: /api/v1/v-1-basic-oci-registries-validate/
                      - listitem [ref=e200]:
                        - link "post Creates a ecr registry" [ref=e201] [cursor=pointer]:
                          - /url: /api/v1/v-1-ecr-registries-create/
                      - listitem [ref=e202]:
                        - link "post Check if ecr registry is valid" [ref=e203] [cursor=pointer]:
                          - /url: /api/v1/v-1-ecr-registries-validate/
                      - listitem [ref=e204]:
                        - link "get Creates a image registry" [ref=e205] [cursor=pointer]:
                          - /url: /api/v1/v-1-oci-image-registry-get/
                      - listitem [ref=e206]:
                        - link "get Retrieves a oci registries summary" [ref=e207] [cursor=pointer]:
                          - /url: /api/v1/v-1-oci-registries-summary/
                      - listitem [ref=e208]:
                        - link "get Returns the information of specified oci registry" [ref=e209] [cursor=pointer]:
                          - /url: /api/v1/v-1-oci-registries-get/
                      - listitem [ref=e210]:
                        - link "del Deletes the specified basic oci registry" [ref=e211] [cursor=pointer]:
                          - /url: /api/v1/v-1-basic-oci-registries-uid-delete/
                      - listitem [ref=e212]:
                        - link "get Returns the basic oci registry" [ref=e213] [cursor=pointer]:
                          - /url: /api/v1/v-1-basic-oci-registries-uid-get/
                      - listitem [ref=e214]:
                        - link "put Updates the specified basic oci registry" [ref=e215] [cursor=pointer]:
                          - /url: /api/v1/v-1-basic-oci-registries-uid-update/
                      - listitem [ref=e216]:
                        - link "post Sync oci registry" [ref=e217] [cursor=pointer]:
                          - /url: /api/v1/v-1-basic-oci-registries-uid-sync/
                      - listitem [ref=e218]:
                        - link "get Get oci registry sync status" [ref=e219] [cursor=pointer]:
                          - /url: /api/v1/v-1-basic-oci-registries-uid-sync-status/
                      - listitem [ref=e220]:
                        - link "del Deletes the specified ecr registry" [ref=e221] [cursor=pointer]:
                          - /url: /api/v1/v-1-ecr-registries-uid-delete/
                      - listitem [ref=e222]:
                        - link "get Returns the specified ecr registry" [ref=e223] [cursor=pointer]:
                          - /url: /api/v1/v-1-ecr-registries-uid-get/
                      - listitem [ref=e224]:
                        - link "put Updates the specified ecr registry" [ref=e225] [cursor=pointer]:
                          - /url: /api/v1/v-1-ecr-registries-uid-update/
                      - listitem [ref=e226]:
                        - link "post Sync ecr registry" [ref=e227] [cursor=pointer]:
                          - /url: /api/v1/v-1-ecr-registries-uid-sync/
                      - listitem [ref=e228]:
                        - link "get Get ecr registry sync status" [ref=e229] [cursor=pointer]:
                          - /url: /api/v1/v-1-ecr-registries-uid-sync-status/
                      - listitem [ref=e230]:
                        - link "get Retrieves a list of Pack registries" [ref=e231] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-pack-list/
                      - listitem [ref=e232]:
                        - link "post Creates a pack registry" [ref=e233] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-pack-create/
                      - listitem [ref=e234]:
                        - link "get Retrieves a list of pack registries as summary" [ref=e235] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-pack-summary-list/
                      - listitem [ref=e236]:
                        - link "post Check if pack registry is valid" [ref=e237] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-pack-validate/
                      - listitem [ref=e238]:
                        - link "del Deletes the specified pack registry" [ref=e239] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-pack-uid-delete/
                      - listitem [ref=e240]:
                        - link "get Returns the specified Pack registry" [ref=e241] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-pack-uid-get/
                      - listitem [ref=e242]:
                        - link "put Updates the specified pack registry" [ref=e243] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-pack-uid-update/
                      - listitem [ref=e244]:
                        - link "post Sync Pack registry" [ref=e245] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-pack-uid-sync/
                      - listitem [ref=e246]:
                        - link "get Get pack registry sync status" [ref=e247] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-pack-uid-sync-status/
                      - listitem [ref=e248]:
                        - link "get Returns the specified system scope registry configuration" [ref=e249] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-name-config-get/
                      - listitem [ref=e250]:
                        - link "del Deletes the specified registry" [ref=e251] [cursor=pointer]:
                          - /url: /api/v1/v-1-registries-uid-delete/
                  - listitem [ref=e252]:
                    - generic [ref=e253]:
                      - link "Roles" [ref=e254] [cursor=pointer]:
                        - /url: /api/v1/roles/
                      - button "Toggle the collapsible sidebar category 'Roles'" [ref=e255] [cursor=pointer]
                  - listitem [ref=e256]:
                    - generic [ref=e257]:
                      - link "Services" [ref=e258] [cursor=pointer]:
                        - /url: /api/v1/services/
                      - button "Toggle the collapsible sidebar category 'Services'" [ref=e259] [cursor=pointer]
                  - listitem [ref=e260]:
                    - generic [ref=e261]:
                      - link "Spc Policies" [ref=e262] [cursor=pointer]:
                        - /url: /api/v1/spc-policies/
                      - button "Toggle the collapsible sidebar category 'Spc Policies'" [ref=e263] [cursor=pointer]
                  - listitem [ref=e264]:
                    - generic [ref=e265]:
                      - link "Spectroclusters" [ref=e266] [cursor=pointer]:
                        - /url: /api/v1/spectroclusters/
                      - button "Toggle the collapsible sidebar category 'Spectroclusters'" [ref=e267] [cursor=pointer]
                  - listitem [ref=e268]:
                    - generic [ref=e269]:
                      - link "System" [ref=e270] [cursor=pointer]:
                        - /url: /api/v1/system/
                      - button "Toggle the collapsible sidebar category 'System'" [ref=e271] [cursor=pointer]
                  - listitem [ref=e272]:
                    - generic [ref=e273]:
                      - link "Teams" [ref=e274] [cursor=pointer]:
                        - /url: /api/v1/teams/
                      - button "Toggle the collapsible sidebar category 'Teams'" [ref=e275] [cursor=pointer]
                  - listitem [ref=e276]:
                    - generic [ref=e277]:
                      - link "Tenants" [ref=e278] [cursor=pointer]:
                        - /url: /api/v1/tenants/
                      - button "Toggle the collapsible sidebar category 'Tenants'" [ref=e279] [cursor=pointer]
                  - listitem [ref=e280]:
                    - generic [ref=e281]:
                      - link "Tunnel" [ref=e282] [cursor=pointer]:
                        - /url: /api/v1/tunnel/
                      - button "Toggle the collapsible sidebar category 'Tunnel'" [ref=e283] [cursor=pointer]
                  - listitem [ref=e284]:
                    - generic [ref=e285]:
                      - link "Users" [ref=e286] [cursor=pointer]:
                        - /url: /api/v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e287] [cursor=pointer]
                  - listitem [ref=e288]:
                    - generic [ref=e289]:
                      - link "Workspaces" [ref=e290] [cursor=pointer]:
                        - /url: /api/v1/workspaces/
                      - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e291] [cursor=pointer]
              - listitem [ref=e292]:
                - generic [ref=e293]:
                  - link "Edge Management API V1" [ref=e294] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e295] [cursor=pointer]
              - listitem [ref=e296]:
                - generic [ref=e297]:
                  - link "Artifact Studio API V2" [ref=e298] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e299] [cursor=pointer]
      - main [ref=e300]:
        - generic [ref=e304]:
          - article [ref=e305]:
            - navigation "Breadcrumbs" [ref=e306]:
              - list [ref=e307]:
                - listitem [ref=e308]:
                  - link "Home page" [ref=e309] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e312]:
                  - link "Palette API V1" [ref=e313] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                - listitem [ref=e314]:
                  - link "Registries" [ref=e315] [cursor=pointer]:
                    - /url: /api/v1/registries/
                - listitem [ref=e316]:
                  - generic [ref=e317]: Retrieves a list of Pack registries
            - generic [ref=e319]:
              - generic [ref=e320]:
                - heading "Retrieves a list of Pack registries" [level=1] [ref=e321]
                - generic [ref=e322]:
                  - generic [ref=e323]: GET
                  - heading "https://api.spectrocloud.com/v1/registries/pack" [level=2] [ref=e324]
                - paragraph [ref=e326]: Retrieves a list of Pack registries
                - heading [level=2] [ref=e327]:
                  - text: Request
                  - link "Direct link to request" [ref=e328] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e329]:
                  - heading "Query Parameters" [level=3] [ref=e331] [cursor=pointer]
                  - list [ref=e334]:
                    - generic [ref=e335]:
                      - generic [ref=e336]:
                        - strong [ref=e337]: fields
                        - generic [ref=e338]: string
                      - paragraph [ref=e339]: "Set of fields to be presented in the response with values. The fields are comma separated. Eg: metadata.uid,metadata.name"
                    - generic [ref=e340]:
                      - generic [ref=e341]:
                        - strong [ref=e342]: filters
                        - generic [ref=e343]: string
                      - paragraph [ref=e344]: "Filters can be combined with AND, OR operators with field path name. Eg: metadata.name=TestServiceANDspec.cloudType=aws"
                      - paragraph [ref=e345]: Server will be restricted to certain fields based on the indexed data for each resource.
                    - generic [ref=e346]:
                      - generic [ref=e347]:
                        - strong [ref=e348]: orderBy
                        - generic [ref=e349]: string
                      - paragraph [ref=e350]: "Specify the fields with sort order. 1 indicates ascending and -1 for descending. Eg: orderBy=metadata.name=1,metadata.uid=-1"
                    - generic [ref=e351]:
                      - generic [ref=e352]:
                        - strong [ref=e353]: limit
                        - generic [ref=e354]: integer<int64>
                      - paragraph [ref=e355]:
                        - text: limit is a maximum number of responses to return for a list call. Default and maximum value of the limit is 50. If more items exist, the server will set the
                        - code [ref=e356]: continue
                        - text: field on the list metadata to a value that can be used with the same initial query to retrieve the next set of results.
                      - generic [ref=e357]:
                        - strong [ref=e358]: "Default value:"
                        - code [ref=e360]: "50"
                    - generic [ref=e361]:
                      - generic [ref=e362]:
                        - strong [ref=e363]: offset
                        - generic [ref=e364]: integer<int64>
                      - paragraph [ref=e365]: offset is the next index number from which the response will start. The response offset value can be used along with continue token for the pagination.
                    - generic [ref=e366]:
                      - generic [ref=e367]:
                        - strong [ref=e368]: continue
                        - generic [ref=e369]: string
                      - paragraph [ref=e370]: continue token to paginate the subsequent data items
                    - generic [ref=e371]:
                      - generic [ref=e372]:
                        - strong [ref=e373]: scope
                        - generic [ref=e374]: string
                      - paragraph [ref=e375]:
                        - strong [ref=e376]: "Possible values:"
                        - text: "["
                        - code [ref=e377]: system
                        - text: ","
                        - code [ref=e378]: tenant
                        - text: ","
                        - code [ref=e379]: all
                        - text: "]"
                      - generic [ref=e380]:
                        - strong [ref=e381]: "Default value:"
                        - code [ref=e383]: all
                - group [ref=e384]:
                  - heading "Header Parameters" [level=3] [ref=e386] [cursor=pointer]
                  - list [ref=e389]:
                    - generic [ref=e390]:
                      - generic [ref=e391]:
                        - strong [ref=e392]: ProjectUid
                        - generic [ref=e393]: string
                      - paragraph [ref=e394]: A project UID is required for project-scoped resources and should be omitted when targeting tenant-scoped resources
                - generic [ref=e395]:
                  - generic [ref=e396]:
                    - heading [level=2] [ref=e397]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e398] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e400]:
                      - tab "200" [selected] [ref=e401] [cursor=pointer]
                  - tabpanel [ref=e403]:
                    - paragraph [ref=e406]: An array of registry items
                    - generic [ref=e407]:
                      - tablist [ref=e410]:
                        - tab "application/json" [selected] [ref=e411] [cursor=pointer]
                      - tabpanel [ref=e413]:
                        - generic [ref=e414]:
                          - tablist [ref=e416]:
                            - tab "Schema" [selected] [ref=e417] [cursor=pointer]
                            - tab "Example (auto)" [ref=e419] [cursor=pointer]
                          - tabpanel [ref=e422]:
                            - group [ref=e423]:
                              - strong [ref=e425] [cursor=pointer]: Schema
                              - list [ref=e428]:
                                - group [ref=e430]:
                                  - generic "items object[] required" [ref=e431] [cursor=pointer]:
                                    - generic [ref=e432]:
                                      - strong [ref=e433]: items
                                      - generic [ref=e434]: object[]
                                      - generic [ref=e436]: required
                                - group [ref=e438]:
                                  - generic "listmeta object" [ref=e439] [cursor=pointer]:
                                    - generic [ref=e440]:
                                      - strong [ref=e441]: listmeta
                                      - generic [ref=e442]: object
              - generic [ref=e443]:
                - group [ref=e444]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e446]'
                - generic [ref=e447]:
                  - tablist [ref=e448]:
                    - tab "curl" [selected] [ref=e449] [cursor=pointer]
                    - tab "python" [ref=e451] [cursor=pointer]
                    - tab "go" [ref=e453] [cursor=pointer]
                    - tab "nodejs" [ref=e455] [cursor=pointer]
                    - tab "java" [ref=e457] [cursor=pointer]
                  - tabpanel [ref=e459]:
                    - generic [ref=e460]:
                      - tablist [ref=e461]:
                        - tab "CURL" [selected] [ref=e462] [cursor=pointer]
                      - tabpanel [ref=e464]:
                        - generic [ref=e466]:
                          - code [ref=e468]:
                            - generic [ref=e469]: curl -L 'https://api.spectrocloud.com/v1/registries/pack?limit=50&scope=all' \
                            - generic [ref=e472]: "-H 'Accept: application/json' \\"
                            - generic [ref=e475]: "-H 'ApiKey: <ApiKey>'"
                          - generic [ref=e478]:
                            - button "Toggle word wrap" [ref=e479] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e482] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e488] [cursor=pointer]
          - navigation "Docs pages" [ref=e496]:
            - link "Previous « Get ecr registry sync status" [ref=e497] [cursor=pointer]:
              - /url: /api/v1/v-1-ecr-registries-uid-sync-status/
              - generic [ref=e498]: Previous
              - generic [ref=e499]: « Get ecr registry sync status
            - link "Next Creates a pack registry »" [ref=e500] [cursor=pointer]:
              - /url: /api/v1/v-1-registries-pack-create/
              - generic [ref=e501]: Next
              - generic [ref=e502]: Creates a pack registry »
  - button [ref=e503] [cursor=pointer]:
    - generic [ref=e506]:
      - img "Project Logo" [ref=e507]
      - paragraph [ref=e508]: Ask AI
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