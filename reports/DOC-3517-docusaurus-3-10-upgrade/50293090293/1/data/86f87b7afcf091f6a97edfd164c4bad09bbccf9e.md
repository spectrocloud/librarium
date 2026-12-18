# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-cloud-accounts-maas-create/
- Location: visuals/screenshot.api.spec.ts:31:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  Expected an image 1280px by 1514px, received 1280px by 1585px. 31990 pixels (ratio 0.02 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - Expected an image 1280px by 1514px, received 1280px by 1585px. 31990 pixels (ratio 0.02 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - Expected an image 1280px by 1514px, received 1280px by 1585px. 31990 pixels (ratio 0.02 of all image pixels) are different.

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
                      - link "Cloudaccounts" [expanded] [ref=e85] [cursor=pointer]:
                        - /url: /api/v1/cloudaccounts/
                      - button "Toggle the collapsible sidebar category 'Cloudaccounts'" [ref=e86] [cursor=pointer]
                    - list [ref=e87]:
                      - listitem [ref=e88]:
                        - link "get Retrieves a list of CloudStack cloud accounts" [ref=e89] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-cloud-stack-list/
                      - listitem [ref=e90]:
                        - link "post Creates a CloudStack cloud account" [ref=e91] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-cloud-stack-create/
                      - listitem [ref=e92]:
                        - link "del Deletes the specified CloudStack account" [ref=e93] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-cloud-stack-delete/
                      - listitem [ref=e94]:
                        - link "get Returns the specified CloudStack account" [ref=e95] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-cloud-stack-get/
                      - listitem [ref=e96]:
                        - link "put Updates the specified CloudStack account" [ref=e97] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-cloud-stack-update/
                      - listitem [ref=e98]:
                        - link "get Get the cloudstack disk offerings for a given account and zone" [ref=e99] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloudstack-accounts-uid-diskofferings/
                      - listitem [ref=e100]:
                        - link "get Get the cloudstack domains for a given account" [ref=e101] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloudstack-accounts-uid-domains/
                      - listitem [ref=e102]:
                        - link "get Get the cloudstack SSH key pairs for a given account" [ref=e103] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloudstack-accounts-uid-keypairs/
                      - listitem [ref=e104]:
                        - link "get Get the cloudstack networks for a given account and zone" [ref=e105] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloudstack-accounts-uid-networks/
                      - listitem [ref=e106]:
                        - link "get Get the cloudstack compute offerings for a given account and zone" [ref=e107] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloudstack-accounts-uid-offerings/
                      - listitem [ref=e108]:
                        - link "get Get the cloudstack projects for a given account and domain" [ref=e109] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloudstack-accounts-uid-projects/
                      - listitem [ref=e110]:
                        - link "get Get the cloudstack templates for a given account and zone" [ref=e111] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloudstack-accounts-uid-templates/
                      - listitem [ref=e112]:
                        - link "get Get the cloudstack VPCs for a given account" [ref=e113] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloudstack-accounts-uid-vpcs/
                      - listitem [ref=e114]:
                        - link "get Get the cloudstack zones for a given account" [ref=e115] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloudstack-accounts-uid-zones/
                      - listitem [ref=e116]:
                        - link "get Retrieves a list of AWS cloud accounts" [ref=e117] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-aws-list/
                      - listitem [ref=e118]:
                        - link "post Creates an AWS cloud account" [ref=e119] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-aws-create/
                      - listitem [ref=e120]:
                        - link "del Deletes the specified AWS account" [ref=e121] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-aws-delete/
                      - listitem [ref=e122]:
                        - link "get Returns the specified AWS account" [ref=e123] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-aws-get/
                      - listitem [ref=e124]:
                        - link "put Updates the specified AWS account" [ref=e125] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-aws-update/
                      - listitem [ref=e126]:
                        - link "get Retrieves a list of azure cloud accounts" [ref=e127] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-azure-list/
                      - listitem [ref=e128]:
                        - link "post Create azure cloud account" [ref=e129] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-azure-create/
                      - listitem [ref=e130]:
                        - link "del Deletes the specified azure account" [ref=e131] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-azure-delete/
                      - listitem [ref=e132]:
                        - link "get Returns the specified azure cloud account" [ref=e133] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-azure-get/
                      - listitem [ref=e134]:
                        - link "put Updates the specified azure account" [ref=e135] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-azure-update/
                      - listitem [ref=e136]:
                        - link "get Retrieves a list of cloud accounts by cloud type" [ref=e137] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-custom-list/
                      - listitem [ref=e138]:
                        - link "post Creates an cloud account of specific cloud type" [ref=e139] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-custom-create/
                      - listitem [ref=e140]:
                        - link "del Deletes the specified account by cloud type" [ref=e141] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-custom-delete/
                      - listitem [ref=e142]:
                        - link "get Returns the specified account by cloud type" [ref=e143] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-custom-get/
                      - listitem [ref=e144]:
                        - link "put Updates the specified account by cloud type" [ref=e145] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-custom-update/
                      - listitem [ref=e146]:
                        - link "get Retrieves a list of gcp cloud accounts" [ref=e147] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-gcp-list/
                      - listitem [ref=e148]:
                        - link "post Creates a GCP cloud account" [ref=e149] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-gcp-create/
                      - listitem [ref=e150]:
                        - link "del Deletes the specified GCP account" [ref=e151] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-gcp-delete/
                      - listitem [ref=e152]:
                        - link "get Returns the specified GCP cloud account" [ref=e153] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-gcp-get/
                      - listitem [ref=e154]:
                        - link "put Updates the specified GCP account" [ref=e155] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-gcp-update/
                      - listitem [ref=e156]:
                        - link "get Retrieves a list of Maas cloud accounts" [ref=e157] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-maas-list/
                      - listitem [ref=e158]:
                        - link "post Creates an Maas cloud account" [ref=e159] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-maas-create/
                      - listitem [ref=e160]:
                        - link "del Deletes the specified Maas account" [ref=e161] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-maas-delete/
                      - listitem [ref=e162]:
                        - link "get Returns the specified Maas account" [ref=e163] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-maas-get/
                      - listitem [ref=e164]:
                        - link "patch Patches the specified CloudAccount Maas" [ref=e165] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-maas-patch/
                      - listitem [ref=e166]:
                        - link "put Updates the specified Maas account" [ref=e167] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-maas-update/
                      - listitem [ref=e168]:
                        - link "get Get the maas azs for a given account" [ref=e169] [cursor=pointer]:
                          - /url: /api/v1/v-1-maas-accounts-uid-azs/
                      - listitem [ref=e170]:
                        - link "get Get the maas domains for a given account" [ref=e171] [cursor=pointer]:
                          - /url: /api/v1/v-1-maas-accounts-uid-domains/
                      - listitem [ref=e172]:
                        - link "get Get the maas pools for a given account" [ref=e173] [cursor=pointer]:
                          - /url: /api/v1/v-1-maas-accounts-uid-pools/
                      - listitem [ref=e174]:
                        - link "get Get the maas subnets for a given account" [ref=e175] [cursor=pointer]:
                          - /url: /api/v1/v-1-maas-accounts-uid-subnets/
                      - listitem [ref=e176]:
                        - link "get Get the maas tags for a given account" [ref=e177] [cursor=pointer]:
                          - /url: /api/v1/v-1-maas-accounts-uid-tags/
                      - listitem [ref=e178]:
                        - link "get Retrieves a list of cloud accounts summary" [ref=e179] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-list-summary/
                      - listitem [ref=e180]:
                        - link "get Retrieves a list of vSphere cloud accounts" [ref=e181] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-vsphere-list/
                      - listitem [ref=e182]:
                        - link "post Creates a vSphere cloud account" [ref=e183] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-vsphere-create/
                      - listitem [ref=e184]:
                        - link "del Deletes the specified vSphere account" [ref=e185] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-vsphere-delete/
                      - listitem [ref=e186]:
                        - link "get Returns the specified vSphere account" [ref=e187] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-vsphere-get/
                      - listitem [ref=e188]:
                        - link "put Updates the specified VSphere account" [ref=e189] [cursor=pointer]:
                          - /url: /api/v1/v-1-cloud-accounts-vsphere-update/
                      - listitem [ref=e190]:
                        - link "get Get the vSphere computecluster resources for the given overlord account" [ref=e191] [cursor=pointer]:
                          - /url: /api/v1/v-1-vsphere-accounts-uid-cluster-res/
                      - listitem [ref=e192]:
                        - link "get Get the vSphere datacenters & datacluster for the given overlord account" [ref=e193] [cursor=pointer]:
                          - /url: /api/v1/v-1-vsphere-accounts-uid-datacenters/
                      - listitem [ref=e194]:
                        - link "patch Update the geolocation annotation" [ref=e195] [cursor=pointer]:
                          - /url: /api/v1/v-1-accounts-geolocation-patch/
                  - listitem [ref=e196]:
                    - generic [ref=e197]:
                      - link "Cloudconfigs" [ref=e198] [cursor=pointer]:
                        - /url: /api/v1/cloudconfigs/
                      - button "Toggle the collapsible sidebar category 'Cloudconfigs'" [ref=e199] [cursor=pointer]
                  - listitem [ref=e200]:
                    - generic [ref=e201]:
                      - link "Clouds" [ref=e202] [cursor=pointer]:
                        - /url: /api/v1/clouds/
                      - button "Toggle the collapsible sidebar category 'Clouds'" [ref=e203] [cursor=pointer]
                  - listitem [ref=e204]:
                    - generic [ref=e205]:
                      - link "Cluster Templates" [ref=e206] [cursor=pointer]:
                        - /url: /api/v1/cluster-templates/
                      - button "Toggle the collapsible sidebar category 'Cluster Templates'" [ref=e207] [cursor=pointer]
                  - listitem [ref=e208]:
                    - generic [ref=e209]:
                      - link "Clustergroups" [ref=e210] [cursor=pointer]:
                        - /url: /api/v1/clustergroups/
                      - button "Toggle the collapsible sidebar category 'Clustergroups'" [ref=e211] [cursor=pointer]
                  - listitem [ref=e212]:
                    - generic [ref=e213]:
                      - link "Clusterprofiles" [ref=e214] [cursor=pointer]:
                        - /url: /api/v1/clusterprofiles/
                      - button "Toggle the collapsible sidebar category 'Clusterprofiles'" [ref=e215] [cursor=pointer]
                  - listitem [ref=e216]:
                    - generic [ref=e217]:
                      - link "Dashboard" [ref=e218] [cursor=pointer]:
                        - /url: /api/v1/dashboard/
                      - button "Toggle the collapsible sidebar category 'Dashboard'" [ref=e219] [cursor=pointer]
                  - listitem [ref=e220]:
                    - generic [ref=e221]:
                      - link "Datasinks" [ref=e222] [cursor=pointer]:
                        - /url: /api/v1/datasinks/
                      - button "Toggle the collapsible sidebar category 'Datasinks'" [ref=e223] [cursor=pointer]
                  - listitem [ref=e224]:
                    - generic [ref=e225]:
                      - link "Edgehosts" [ref=e226] [cursor=pointer]:
                        - /url: /api/v1/edgehosts/
                      - button "Toggle the collapsible sidebar category 'Edgehosts'" [ref=e227] [cursor=pointer]
                  - listitem [ref=e228]:
                    - generic [ref=e229]:
                      - link "Events" [ref=e230] [cursor=pointer]:
                        - /url: /api/v1/events/
                      - button "Toggle the collapsible sidebar category 'Events'" [ref=e231] [cursor=pointer]
                  - listitem [ref=e232]:
                    - generic [ref=e233]:
                      - link "Features" [ref=e234] [cursor=pointer]:
                        - /url: /api/v1/features/
                      - button "Toggle the collapsible sidebar category 'Features'" [ref=e235] [cursor=pointer]
                  - listitem [ref=e236]:
                    - generic [ref=e237]:
                      - link "Filters" [ref=e238] [cursor=pointer]:
                        - /url: /api/v1/filters/
                      - button "Toggle the collapsible sidebar category 'Filters'" [ref=e239] [cursor=pointer]
                  - listitem [ref=e240]:
                    - generic [ref=e241]:
                      - link "Grpc" [ref=e242] [cursor=pointer]:
                        - /url: /api/v1/grpc/
                      - button "Toggle the collapsible sidebar category 'Grpc'" [ref=e243] [cursor=pointer]
                  - listitem [ref=e244]:
                    - generic [ref=e245]:
                      - link "Health" [ref=e246] [cursor=pointer]:
                        - /url: /api/v1/health/
                      - button "Toggle the collapsible sidebar category 'Health'" [ref=e247] [cursor=pointer]
                  - listitem [ref=e248]:
                    - generic [ref=e249]:
                      - link "Metrics" [ref=e250] [cursor=pointer]:
                        - /url: /api/v1/metrics/
                      - button "Toggle the collapsible sidebar category 'Metrics'" [ref=e251] [cursor=pointer]
                  - listitem [ref=e252]:
                    - generic [ref=e253]:
                      - link "Notifications" [ref=e254] [cursor=pointer]:
                        - /url: /api/v1/notifications/
                      - button "Toggle the collapsible sidebar category 'Notifications'" [ref=e255] [cursor=pointer]
                  - listitem [ref=e256]:
                    - generic [ref=e257]:
                      - link "Overlords" [ref=e258] [cursor=pointer]:
                        - /url: /api/v1/overlords/
                      - button "Toggle the collapsible sidebar category 'Overlords'" [ref=e259] [cursor=pointer]
                  - listitem [ref=e260]:
                    - generic [ref=e261]:
                      - link "Packs" [ref=e262] [cursor=pointer]:
                        - /url: /api/v1/packs/
                      - button "Toggle the collapsible sidebar category 'Packs'" [ref=e263] [cursor=pointer]
                  - listitem [ref=e264]:
                    - generic [ref=e265]:
                      - link "Pcg" [ref=e266] [cursor=pointer]:
                        - /url: /api/v1/pcg/
                      - button "Toggle the collapsible sidebar category 'Pcg'" [ref=e267] [cursor=pointer]
                  - listitem [ref=e268]:
                    - generic [ref=e269]:
                      - link "Permissions" [ref=e270] [cursor=pointer]:
                        - /url: /api/v1/permissions/
                      - button "Toggle the collapsible sidebar category 'Permissions'" [ref=e271] [cursor=pointer]
                  - listitem [ref=e272]:
                    - generic [ref=e273]:
                      - link "Plans" [ref=e274] [cursor=pointer]:
                        - /url: /api/v1/plans/
                      - button "Toggle the collapsible sidebar category 'Plans'" [ref=e275] [cursor=pointer]
                  - listitem [ref=e276]:
                    - generic [ref=e277]:
                      - link "Projects" [ref=e278] [cursor=pointer]:
                        - /url: /api/v1/projects/
                      - button "Toggle the collapsible sidebar category 'Projects'" [ref=e279] [cursor=pointer]
                  - listitem [ref=e280]:
                    - generic [ref=e281]:
                      - link "Registries" [ref=e282] [cursor=pointer]:
                        - /url: /api/v1/registries/
                      - button "Toggle the collapsible sidebar category 'Registries'" [ref=e283] [cursor=pointer]
                  - listitem [ref=e284]:
                    - generic [ref=e285]:
                      - link "Roles" [ref=e286] [cursor=pointer]:
                        - /url: /api/v1/roles/
                      - button "Toggle the collapsible sidebar category 'Roles'" [ref=e287] [cursor=pointer]
                  - listitem [ref=e288]:
                    - generic [ref=e289]:
                      - link "Services" [ref=e290] [cursor=pointer]:
                        - /url: /api/v1/services/
                      - button "Toggle the collapsible sidebar category 'Services'" [ref=e291] [cursor=pointer]
                  - listitem [ref=e292]:
                    - generic [ref=e293]:
                      - link "Spc Policies" [ref=e294] [cursor=pointer]:
                        - /url: /api/v1/spc-policies/
                      - button "Toggle the collapsible sidebar category 'Spc Policies'" [ref=e295] [cursor=pointer]
                  - listitem [ref=e296]:
                    - generic [ref=e297]:
                      - link "Spectroclusters" [ref=e298] [cursor=pointer]:
                        - /url: /api/v1/spectroclusters/
                      - button "Toggle the collapsible sidebar category 'Spectroclusters'" [ref=e299] [cursor=pointer]
                  - listitem [ref=e300]:
                    - generic [ref=e301]:
                      - link "System" [ref=e302] [cursor=pointer]:
                        - /url: /api/v1/system/
                      - button "Toggle the collapsible sidebar category 'System'" [ref=e303] [cursor=pointer]
                  - listitem [ref=e304]:
                    - generic [ref=e305]:
                      - link "Teams" [ref=e306] [cursor=pointer]:
                        - /url: /api/v1/teams/
                      - button "Toggle the collapsible sidebar category 'Teams'" [ref=e307] [cursor=pointer]
                  - listitem [ref=e308]:
                    - generic [ref=e309]:
                      - link "Tenants" [ref=e310] [cursor=pointer]:
                        - /url: /api/v1/tenants/
                      - button "Toggle the collapsible sidebar category 'Tenants'" [ref=e311] [cursor=pointer]
                  - listitem [ref=e312]:
                    - generic [ref=e313]:
                      - link "Tunnel" [ref=e314] [cursor=pointer]:
                        - /url: /api/v1/tunnel/
                      - button "Toggle the collapsible sidebar category 'Tunnel'" [ref=e315] [cursor=pointer]
                  - listitem [ref=e316]:
                    - generic [ref=e317]:
                      - link "Users" [ref=e318] [cursor=pointer]:
                        - /url: /api/v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e319] [cursor=pointer]
                  - listitem [ref=e320]:
                    - generic [ref=e321]:
                      - link "Workspaces" [ref=e322] [cursor=pointer]:
                        - /url: /api/v1/workspaces/
                      - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e323] [cursor=pointer]
              - listitem [ref=e324]:
                - generic [ref=e325]:
                  - link "Edge Management API V1" [ref=e326] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e327] [cursor=pointer]
              - listitem [ref=e328]:
                - generic [ref=e329]:
                  - link "Artifact Studio API V2" [ref=e330] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e331] [cursor=pointer]
      - main [ref=e332]:
        - generic [ref=e336]:
          - article [ref=e337]:
            - navigation "Breadcrumbs" [ref=e338]:
              - list [ref=e339]:
                - listitem [ref=e340]:
                  - link "Home page" [ref=e341] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e344]:
                  - link "Palette API V1" [ref=e345] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                - listitem [ref=e346]:
                  - link "Cloudaccounts" [ref=e347] [cursor=pointer]:
                    - /url: /api/v1/cloudaccounts/
                - listitem [ref=e348]:
                  - generic [ref=e349]: Creates an Maas cloud account
            - generic [ref=e351]:
              - generic [ref=e352]:
                - heading "Creates an Maas cloud account" [level=1] [ref=e353]
                - generic [ref=e354]:
                  - generic [ref=e355]: POST
                  - heading "https://api.spectrocloud.com/v1/cloudaccounts/maas" [level=2] [ref=e356]
                - paragraph [ref=e358]: Creates an Maas cloud account
                - heading [level=2] [ref=e359]:
                  - text: Request
                  - link "Direct link to request" [ref=e360] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e361]:
                  - heading "Header Parameters" [level=3] [ref=e363] [cursor=pointer]
                  - list [ref=e366]:
                    - generic [ref=e367]:
                      - generic [ref=e368]:
                        - strong [ref=e369]: ProjectUid
                        - generic [ref=e370]: string
                      - paragraph [ref=e371]: A project UID is required for project-scoped resources and should be omitted when targeting tenant-scoped resources
                - generic [ref=e372]:
                  - tablist [ref=e375]:
                    - tab "application/json" [selected] [ref=e376] [cursor=pointer]
                  - tabpanel [ref=e378]:
                    - generic [ref=e379]:
                      - tablist [ref=e381]:
                        - tab "Body" [selected] [ref=e382] [cursor=pointer]
                        - tab "Example (auto)" [ref=e384] [cursor=pointer]
                      - tabpanel [ref=e387]:
                        - group [ref=e388]:
                          - heading "Body" [level=3] [ref=e390] [cursor=pointer]
                          - generic [ref=e392]:
                            - paragraph [ref=e395]: Request payload to validate Maas cloud account
                            - list [ref=e396]:
                              - generic [ref=e399]:
                                - strong [ref=e400]: apiVersion
                                - generic [ref=e401]: string
                              - generic [ref=e404]:
                                - strong [ref=e405]: kind
                                - generic [ref=e406]: string
                              - group [ref=e408]:
                                - generic "metadata object" [ref=e409] [cursor=pointer]:
                                  - generic [ref=e410]:
                                    - strong [ref=e411]: metadata
                                    - generic [ref=e412]: object
                              - group [ref=e414]:
                                - generic "spec object" [ref=e415] [cursor=pointer]:
                                  - generic [ref=e416]:
                                    - strong [ref=e417]: spec
                                    - generic [ref=e418]: object
                              - group [ref=e420]:
                                - generic "status object" [ref=e421] [cursor=pointer]:
                                  - generic [ref=e422]:
                                    - strong [ref=e423]: status
                                    - generic [ref=e424]: object
                - generic [ref=e425]:
                  - generic [ref=e426]:
                    - heading [level=2] [ref=e427]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e428] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e430]:
                      - tab "201" [selected] [ref=e431] [cursor=pointer]
                  - tabpanel [ref=e433]:
                    - paragraph [ref=e436]: Created successfully
                    - group [ref=e437]:
                      - strong [ref=e439] [cursor=pointer]: Response Headers
                    - generic [ref=e440]:
                      - tablist [ref=e443]:
                        - tab "application/json" [selected] [ref=e444] [cursor=pointer]
                      - tabpanel [ref=e446]:
                        - generic [ref=e447]:
                          - tablist [ref=e449]:
                            - tab "Schema" [selected] [ref=e450] [cursor=pointer]
                            - tab "Example (auto)" [ref=e452] [cursor=pointer]
                          - tabpanel [ref=e455]:
                            - group [ref=e456]:
                              - strong [ref=e458] [cursor=pointer]: Schema
                              - list [ref=e461]:
                                - generic [ref=e464]:
                                  - strong [ref=e465]: uid
                                  - generic [ref=e466]: string
                                  - generic [ref=e468]: required
              - generic [ref=e469]:
                - group [ref=e470]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e472]'
                - generic [ref=e473]:
                  - tablist [ref=e474]:
                    - tab "curl" [selected] [ref=e475] [cursor=pointer]
                    - tab "python" [ref=e477] [cursor=pointer]
                    - tab "go" [ref=e479] [cursor=pointer]
                    - tab "nodejs" [ref=e481] [cursor=pointer]
                    - tab "java" [ref=e483] [cursor=pointer]
                  - tabpanel [ref=e485]:
                    - generic [ref=e486]:
                      - tablist [ref=e487]:
                        - tab "CURL" [selected] [ref=e488] [cursor=pointer]
                      - tabpanel [ref=e490]:
                        - generic [ref=e492]:
                          - code [ref=e494]:
                            - generic [ref=e495]: curl -L 'https://api.spectrocloud.com/v1/cloudaccounts/maas' \
                            - generic [ref=e498]: "-H 'Content-Type: application/json' \\"
                            - generic [ref=e501]: "-H 'Accept: application/json' \\"
                            - generic [ref=e504]: "-H 'ApiKey: <ApiKey>' \\"
                            - generic [ref=e507]: "-d '{"
                            - generic [ref=e510]: "\"apiVersion\": \"string\","
                            - generic [ref=e513]: "\"kind\": \"string\","
                            - generic [ref=e516]: "\"metadata\": {"
                            - generic [ref=e519]: "\"annotations\": {},"
                            - generic [ref=e522]: "\"creationTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e525]: "\"deletionTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e528]: "\"labels\": {},"
                            - generic [ref=e531]: "\"lastModifiedTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e534]: "\"name\": \"string\","
                            - generic [ref=e537]: "\"uid\": \"string\""
                            - generic [ref=e540]: "},"
                            - generic [ref=e543]: "\"spec\": {"
                            - generic [ref=e546]: "\"apiEndpoint\": \"string\","
                            - generic [ref=e549]: "\"apiKey\": \"string\","
                            - generic [ref=e552]: "\"preferredSubnets\": ["
                            - generic [ref=e555]: "\"string\""
                            - generic [ref=e558]: "]"
                            - generic [ref=e561]: "},"
                            - generic [ref=e564]: "\"status\": {"
                            - generic [ref=e567]: "\"state\": \"string\","
                            - generic [ref=e570]: "\"tokenExpiry\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e573]: "\"tokenGenerationTime\": \"2024-07-29T15:51:28.071Z\""
                            - generic [ref=e576]: "}"
                            - generic [ref=e579]: "}'"
                          - generic [ref=e582]:
                            - button "Toggle word wrap" [ref=e583] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e586] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e592] [cursor=pointer]
          - navigation "Docs pages" [ref=e600]:
            - link "Previous « Retrieves a list of Maas cloud accounts" [ref=e601] [cursor=pointer]:
              - /url: /api/v1/v-1-cloud-accounts-maas-list/
              - generic [ref=e602]: Previous
              - generic [ref=e603]: « Retrieves a list of Maas cloud accounts
            - link "Next Deletes the specified Maas account »" [ref=e604] [cursor=pointer]:
              - /url: /api/v1/v-1-cloud-accounts-maas-delete/
              - generic [ref=e605]: Next
              - generic [ref=e606]: Deletes the specified Maas account »
  - button [ref=e607] [cursor=pointer]:
    - generic [ref=e610]:
      - img "Project Logo" [ref=e611]
      - paragraph [ref=e612]: Ask AI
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