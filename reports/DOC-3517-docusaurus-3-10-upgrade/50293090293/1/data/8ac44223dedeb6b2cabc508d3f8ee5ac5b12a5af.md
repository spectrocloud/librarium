# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-overlords-uid-maas-pool-create/
- Location: visuals/screenshot.api.spec.ts:31:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  Expected an image 1280px by 1536px, received 1280px by 1607px. 32463 pixels (ratio 0.02 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - Expected an image 1280px by 1536px, received 1280px by 1607px. 32463 pixels (ratio 0.02 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - Expected an image 1280px by 1536px, received 1280px by 1607px. 32463 pixels (ratio 0.02 of all image pixels) are different.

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
                      - link "Overlords" [expanded] [ref=e149] [cursor=pointer]:
                        - /url: /api/v1/overlords/
                      - button "Toggle the collapsible sidebar category 'Overlords'" [ref=e150] [cursor=pointer]
                    - list [ref=e151]:
                      - listitem [ref=e152]:
                        - link "get Retrieves a list of overlords owned by the tenant" [ref=e153] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-list/
                      - listitem [ref=e154]:
                        - link "get Returns the manifests required for the private gateway installation" [ref=e155] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-cloud-stack-manifest/
                      - listitem [ref=e156]:
                        - link "post create the CloudStack cloudaccount for the private gateway" [ref=e157] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-cloud-stack-account-create/
                      - listitem [ref=e158]:
                        - link "put update the CloudStack cloudaccount for the private gateway" [ref=e159] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-cloud-stack-account-update/
                      - listitem [ref=e160]:
                        - link "post validate the CloudStack cloudaccount for the private gateway" [ref=e161] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-cloud-stack-account-validate/
                      - listitem [ref=e162]:
                        - link "post create the CloudStack cloud config for the private gateway" [ref=e163] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-cloud-stack-cloud-config-create/
                      - listitem [ref=e164]:
                        - link "put update the CloudStack cloud config for the private gateway" [ref=e165] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-cloud-stack-cloud-config-update/
                      - listitem [ref=e166]:
                        - link "get Returns the specified CloudStack private gateway cluster profile" [ref=e167] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-cloud-stack-cluster-profile/
                      - listitem [ref=e168]:
                        - link "post validate the Azure cloudaccount for the private gateway" [ref=e169] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-account-validate/
                      - listitem [ref=e170]:
                        - link "post Validate AKS cluster name availability via the private gateway" [ref=e171] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-aks-cluster-name-validate/
                      - listitem [ref=e172]:
                        - link "post List Azure AD groups via the private gateway" [ref=e173] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-groups/
                      - listitem [ref=e174]:
                        - link "post List Azure user-assigned managed identities via the private gateway" [ref=e175] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-identities/
                      - listitem [ref=e176]:
                        - link "post Validate Azure managed identity permissions via the private gateway" [ref=e177] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-identities-permissions-validate/
                      - listitem [ref=e178]:
                        - link "post Get one Azure user-assigned managed identity via the private gateway" [ref=e179] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-identity/
                      - listitem [ref=e180]:
                        - link "post List Azure virtual networks via the private gateway" [ref=e181] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-networks/
                      - listitem [ref=e182]:
                        - link "post List Azure private DNS zones via the private gateway" [ref=e183] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-private-dns-zones/
                      - listitem [ref=e184]:
                        - link "post List Azure regions via the private gateway" [ref=e185] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-regions/
                      - listitem [ref=e186]:
                        - link "post List Azure resource groups via the private gateway" [ref=e187] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-resource-groups/
                      - listitem [ref=e188]:
                        - link "post List Azure storage accounts via the private gateway" [ref=e189] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-storage-accounts/
                      - listitem [ref=e190]:
                        - link "post List Azure storage containers via the private gateway" [ref=e191] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-storage-containers/
                      - listitem [ref=e192]:
                        - link "post List Azure subscriptions via the private gateway" [ref=e193] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-subscriptions/
                      - listitem [ref=e194]:
                        - link "post List Azure availability zones via the private gateway" [ref=e195] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-azure-properties-zones/
                      - listitem [ref=e196]:
                        - link "get Returns the manifests required for the private gateway installation" [ref=e197] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-maas-manifest/
                      - listitem [ref=e198]:
                        - link "post create the maas cloudaccount for the private gateway" [ref=e199] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-maas-account-create/
                      - listitem [ref=e200]:
                        - link "put update the maas cloudaccount for the private gateway" [ref=e201] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-maas-account-update/
                      - listitem [ref=e202]:
                        - link "post validate the maas cloudaccount for the private gateway" [ref=e203] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-maas-account-validate/
                      - listitem [ref=e204]:
                        - link "post create the maas cloud config for the private gateway" [ref=e205] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-maas-cloud-config-create/
                      - listitem [ref=e206]:
                        - link "put update the maas cloud config for the private gateway" [ref=e207] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-maas-cloud-config-update/
                      - listitem [ref=e208]:
                        - link "get Returns the specified maas private gateway cluster profile" [ref=e209] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-maas-cluster-profile/
                      - listitem [ref=e210]:
                        - link "get Retrieves a list of IP Pools for the specified maas private gateway" [ref=e211] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-maas-pools-list/
                      - listitem [ref=e212]:
                        - link "post Creates an IP pool definition for the specified maas private gateway" [ref=e213] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-maas-pool-create/
                      - listitem [ref=e214]:
                        - link "del Deletes the maas private gateway's specified IP Pool data" [ref=e215] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-maas-pool-delete/
                      - listitem [ref=e216]:
                        - link "put Updates the maas private gateway's specified IP Pool data" [ref=e217] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-maas-pool-update/
                      - listitem [ref=e218]:
                        - link "post migrate all the clusters from source overlord to target overlord" [ref=e219] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-migrate/
                      - listitem [ref=e220]:
                        - link "get Returns the pairing code for the private gateway" [ref=e221] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-pairing-code/
                      - listitem [ref=e222]:
                        - link "get Returns the manifests required for the private gateway installation" [ref=e223] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-vsphere-manifest/
                      - listitem [ref=e224]:
                        - link "get Returns overlord's ova information" [ref=e225] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-vsphere-ova-get/
                      - listitem [ref=e226]:
                        - link "post Creates the system private gateway for the specified tenant" [ref=e227] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-system/
                      - listitem [ref=e228]:
                        - link "post create the vSphere cloudaccount for the private gateway" [ref=e229] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-vsphere-account-create/
                      - listitem [ref=e230]:
                        - link "put update the vSphere cloudaccount for the private gateway" [ref=e231] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-vsphere-account-update/
                      - listitem [ref=e232]:
                        - link "post validate the vSphere cloudaccount for the private gateway" [ref=e233] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-vsphere-account-validate/
                      - listitem [ref=e234]:
                        - link "post create the vSphere cloud config for the private gateway" [ref=e235] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-vsphere-cloud-config-create/
                      - listitem [ref=e236]:
                        - link "put update the vSphere cloud config for the private gateway" [ref=e237] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-vsphere-cloud-config-update/
                      - listitem [ref=e238]:
                        - link "get Returns the specified vsphere private gateway cluster profile" [ref=e239] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-vsphere-cluster-profile/
                      - listitem [ref=e240]:
                        - link "get Retrieves a list of IP Pools for the specified private gateway" [ref=e241] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-pools-list/
                      - listitem [ref=e242]:
                        - link "post Creates an IP pool defintion for the sepcified private gateway" [ref=e243] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-pool-create/
                      - listitem [ref=e244]:
                        - link "del Deletes the private gateways's specified IP Pool data" [ref=e245] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-pool-delete/
                      - listitem [ref=e246]:
                        - link "put Updates the private gateways's specified IP Pool data" [ref=e247] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-pool-update/
                      - listitem [ref=e248]:
                        - link "get Retrieves the vSphere computecluster resources for the specified private gateway's account" [ref=e249] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-vsphere-computecluster-res/
                      - listitem [ref=e250]:
                        - link "get Retrieves the vSphere datacenters & datacluster for the specified private gateway's account" [ref=e251] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-vsphere-datacenters/
                      - listitem [ref=e252]:
                        - link "del delete the private gateway" [ref=e253] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-delete/
                      - listitem [ref=e254]:
                        - link "get Returns the specified private gateway's for the given uid" [ref=e255] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-get/
                      - listitem [ref=e256]:
                        - link "put update the private gateway's metadata" [ref=e257] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-metadata-update/
                      - listitem [ref=e258]:
                        - link "put reset the private gateway by disaaociating the private gateway's resources" [ref=e259] [cursor=pointer]:
                          - /url: /api/v1/v-1-overlords-uid-reset/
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
                  - link "Overlords" [ref=e347] [cursor=pointer]:
                    - /url: /api/v1/overlords/
                - listitem [ref=e348]:
                  - generic [ref=e349]: Creates an IP pool definition for the specified maas private gateway
            - generic [ref=e351]:
              - generic [ref=e352]:
                - heading "Creates an IP pool definition for the specified maas private gateway" [level=1] [ref=e353]
                - generic [ref=e354]:
                  - generic [ref=e355]: POST
                  - heading "https://api.spectrocloud.com/v1/overlords/maas/:uid/pools" [level=2] [ref=e356]
                - paragraph [ref=e358]: Creates an IP pool definition for the specified maas private gateway
                - heading [level=2] [ref=e359]:
                  - text: Request
                  - link "Direct link to request" [ref=e360] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e361]:
                  - heading "Path Parameters" [level=3] [ref=e363] [cursor=pointer]
                  - list [ref=e366]:
                    - generic [ref=e368]:
                      - strong [ref=e369]: uid
                      - generic [ref=e370]: string
                      - generic [ref=e372]: required
                - group [ref=e373]:
                  - heading "Header Parameters" [level=3] [ref=e375] [cursor=pointer]
                  - list [ref=e378]:
                    - generic [ref=e379]:
                      - generic [ref=e380]:
                        - strong [ref=e381]: ProjectUid
                        - generic [ref=e382]: string
                      - paragraph [ref=e383]: A project UID is required for project-scoped resources and should be omitted when targeting tenant-scoped resources
                - generic [ref=e384]:
                  - tablist [ref=e387]:
                    - tab "application/json" [selected] [ref=e388] [cursor=pointer]
                  - tabpanel [ref=e390]:
                    - generic [ref=e391]:
                      - tablist [ref=e393]:
                        - tab "Body" [selected] [ref=e394] [cursor=pointer]
                        - tab "Example (auto)" [ref=e396] [cursor=pointer]
                      - tabpanel [ref=e399]:
                        - group [ref=e400]:
                          - heading "Body" [level=3] [ref=e402] [cursor=pointer]
                          - list [ref=e405]:
                            - group [ref=e407]:
                              - generic "metadata object" [ref=e408] [cursor=pointer]:
                                - generic [ref=e409]:
                                  - strong [ref=e410]: metadata
                                  - generic [ref=e411]: object
                            - group [ref=e413]:
                              - generic "spec object" [ref=e414] [cursor=pointer]:
                                - generic [ref=e415]:
                                  - strong [ref=e416]: spec
                                  - generic [ref=e417]: object
                - generic [ref=e418]:
                  - generic [ref=e419]:
                    - heading [level=2] [ref=e420]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e421] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e423]:
                      - tab "201" [selected] [ref=e424] [cursor=pointer]
                  - tabpanel [ref=e426]:
                    - paragraph [ref=e429]: Created successfully
                    - group [ref=e430]:
                      - strong [ref=e432] [cursor=pointer]: Response Headers
                    - generic [ref=e433]:
                      - tablist [ref=e436]:
                        - tab "application/json" [selected] [ref=e437] [cursor=pointer]
                      - tabpanel [ref=e439]:
                        - generic [ref=e440]:
                          - tablist [ref=e442]:
                            - tab "Schema" [selected] [ref=e443] [cursor=pointer]
                            - tab "Example (auto)" [ref=e445] [cursor=pointer]
                          - tabpanel [ref=e448]:
                            - group [ref=e449]:
                              - strong [ref=e451] [cursor=pointer]: Schema
                              - list [ref=e454]:
                                - generic [ref=e457]:
                                  - strong [ref=e458]: uid
                                  - generic [ref=e459]: string
                                  - generic [ref=e461]: required
              - generic [ref=e462]:
                - group [ref=e463]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e465]'
                - generic [ref=e466]:
                  - tablist [ref=e467]:
                    - tab "curl" [selected] [ref=e468] [cursor=pointer]
                    - tab "python" [ref=e470] [cursor=pointer]
                    - tab "go" [ref=e472] [cursor=pointer]
                    - tab "nodejs" [ref=e474] [cursor=pointer]
                    - tab "java" [ref=e476] [cursor=pointer]
                  - tabpanel [ref=e478]:
                    - generic [ref=e479]:
                      - tablist [ref=e480]:
                        - tab "CURL" [selected] [ref=e481] [cursor=pointer]
                      - tabpanel [ref=e483]:
                        - generic [ref=e485]:
                          - code [ref=e487]:
                            - generic [ref=e488]: curl -L 'https://api.spectrocloud.com/v1/overlords/maas/:uid/pools' \
                            - generic [ref=e491]: "-H 'Content-Type: application/json' \\"
                            - generic [ref=e494]: "-H 'Accept: application/json' \\"
                            - generic [ref=e497]: "-H 'ApiKey: <ApiKey>' \\"
                            - generic [ref=e500]: "-d '{"
                            - generic [ref=e503]: "\"metadata\": {"
                            - generic [ref=e506]: "\"annotations\": {},"
                            - generic [ref=e509]: "\"creationTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e512]: "\"deletionTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e515]: "\"labels\": {},"
                            - generic [ref=e518]: "\"lastModifiedTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e521]: "\"name\": \"string\","
                            - generic [ref=e524]: "\"uid\": \"string\""
                            - generic [ref=e527]: "},"
                            - generic [ref=e530]: "\"spec\": {"
                            - generic [ref=e533]: "\"pool\": {"
                            - generic [ref=e536]: "\"end\": \"string\","
                            - generic [ref=e539]: "\"gateway\": \"string\","
                            - generic [ref=e542]: "\"nameserver\": {"
                            - generic [ref=e545]: "\"addresses\": ["
                            - generic [ref=e548]: "\"string\""
                            - generic [ref=e551]: "],"
                            - generic [ref=e554]: "\"search\": ["
                            - generic [ref=e557]: "\"string\""
                            - generic [ref=e560]: "]"
                            - generic [ref=e563]: "},"
                            - generic [ref=e566]: "\"prefix\": 0,"
                            - generic [ref=e569]: "\"start\": \"string\","
                            - generic [ref=e572]: "\"subnet\": \"string\""
                            - generic [ref=e575]: "},"
                            - generic [ref=e578]: "\"restrictToSingleCluster\": true"
                            - generic [ref=e581]: "}"
                            - generic [ref=e584]: "}'"
                          - generic [ref=e587]:
                            - button "Toggle word wrap" [ref=e588] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e591] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e597] [cursor=pointer]
          - navigation "Docs pages" [ref=e605]:
            - link "Previous « Retrieves a list of IP Pools for the specified maas private gateway" [ref=e606] [cursor=pointer]:
              - /url: /api/v1/v-1-overlords-uid-maas-pools-list/
              - generic [ref=e607]: Previous
              - generic [ref=e608]: « Retrieves a list of IP Pools for the specified maas private gateway
            - link "Next Deletes the maas private gateway's specified IP Pool data »" [ref=e609] [cursor=pointer]:
              - /url: /api/v1/v-1-overlords-uid-maas-pool-delete/
              - generic [ref=e610]: Next
              - generic [ref=e611]: Deletes the maas private gateway's specified IP Pool data »
  - button [ref=e612] [cursor=pointer]:
    - generic [ref=e615]:
      - img "Project Logo" [ref=e616]
      - paragraph [ref=e617]: Ask AI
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