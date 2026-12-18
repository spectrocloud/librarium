# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-vsphere-dns-mappings-get/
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
                      - link "Users" [expanded] [ref=e209] [cursor=pointer]:
                        - /url: /api/v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e210] [cursor=pointer]
                    - list [ref=e211]:
                      - listitem [ref=e212]:
                        - link "get Lists users" [ref=e213] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-list/
                      - listitem [ref=e214]:
                        - link "post Create User" [ref=e215] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-create/
                      - listitem [ref=e216]:
                        - link "get Returns the specified users location" [ref=e217] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-get/
                      - listitem [ref=e218]:
                        - link "post Create a Azure location" [ref=e219] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-azure-create/
                      - listitem [ref=e220]:
                        - link "get Returns the specified Azure location" [ref=e221] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-azure-get/
                      - listitem [ref=e222]:
                        - link "put Updates the specified Azure location" [ref=e223] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-azure-update/
                      - listitem [ref=e224]:
                        - link "post Create a GCP location" [ref=e225] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-gcp-create/
                      - listitem [ref=e226]:
                        - link "get Returns the specified GCP location" [ref=e227] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-gcp-get/
                      - listitem [ref=e228]:
                        - link "put Updates the specified GCP location" [ref=e229] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-gcp-update/
                      - listitem [ref=e230]:
                        - link "post Create a MinIO location" [ref=e231] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-minio-create/
                      - listitem [ref=e232]:
                        - link "get Returns the specified MinIO location" [ref=e233] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-minio-get/
                      - listitem [ref=e234]:
                        - link "put Updates the specified MinIO location" [ref=e235] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-minio-update/
                      - listitem [ref=e236]:
                        - link "post Create a S3 location" [ref=e237] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-s-3-create/
                      - listitem [ref=e238]:
                        - link "del Returns the specified S3 location" [ref=e239] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-s-3-delete/
                      - listitem [ref=e240]:
                        - link "get Returns the specified S3 location" [ref=e241] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-s-3-get/
                      - listitem [ref=e242]:
                        - link "put Updates the specified S3 location" [ref=e243] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-s-3-update/
                      - listitem [ref=e244]:
                        - link "patch Update the default backup location" [ref=e245] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-default-update/
                      - listitem [ref=e246]:
                        - link "del Deletes the specified location" [ref=e247] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-location-delete/
                      - listitem [ref=e248]:
                        - link "get Returns the SSH keys" [ref=e249] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-assets-ssh-get/
                      - listitem [ref=e250]:
                        - link "post Creates a SSH key" [ref=e251] [cursor=pointer]:
                          - /url: /api/v1/v-1-user-assets-ssh-create/
                      - listitem [ref=e252]:
                        - link "del Returns the specified user ssh key" [ref=e253] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-asset-ssh-delete/
                      - listitem [ref=e254]:
                        - link "get Returns the specified user ssh key" [ref=e255] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-asset-ssh-get-uid/
                      - listitem [ref=e256]:
                        - link "put Updates the specified user ssh key" [ref=e257] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-asset-ssh-update/
                      - listitem [ref=e258]:
                        - link "get Returns the specified vSphere DNS mapping" [ref=e259] [cursor=pointer]:
                          - /url: /api/v1/v-1-vsphere-mapping-get/
                      - listitem [ref=e260]:
                        - link "get Returns the specified vSphere DNS mappings" [ref=e261] [cursor=pointer]:
                          - /url: /api/v1/v-1-vsphere-dns-mappings-get/
                      - listitem [ref=e262]:
                        - link "post Create a vSphere DNS mapping" [ref=e263] [cursor=pointer]:
                          - /url: /api/v1/v-1-vsphere-dns-mapping-create/
                      - listitem [ref=e264]:
                        - link "del Deletes the specified vSphere DNS mapping" [ref=e265] [cursor=pointer]:
                          - /url: /api/v1/v-1-vsphere-dns-mapping-delete/
                      - listitem [ref=e266]:
                        - link "get Returns the specified vSphere DNS mapping" [ref=e267] [cursor=pointer]:
                          - /url: /api/v1/v-1-vsphere-dns-mapping-get/
                      - listitem [ref=e268]:
                        - link "put Updates the specified vSphere DNS mapping" [ref=e269] [cursor=pointer]:
                          - /url: /api/v1/v-1-vsphere-dns-mapping-update/
                      - listitem [ref=e270]:
                        - link "post Revoke access of specific token(s)" [ref=e271] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-auth-tokens-revoke/
                      - listitem [ref=e272]:
                        - link "get Get the system Spectro repository. Restricted to edge services" [ref=e273] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-config-scar-get/
                      - listitem [ref=e274]:
                        - link "get Returns the base information of specified User" [ref=e275] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-info-get/
                      - listitem [ref=e276]:
                        - link "get Deprecated. gets users kubectl session" [ref=e277] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-kubectl-session-uid/
                      - listitem [ref=e278]:
                        - link "get Retrieves a list of users metadata" [ref=e279] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-metadata/
                      - listitem [ref=e280]:
                        - link "get V1UsersMfaDevicesList" [ref=e281] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-mfa-devices-list/
                      - listitem [ref=e282]:
                        - link "del V1UsersMfaDevicesNameDelete" [ref=e283] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-mfa-devices-name-delete/
                      - listitem [ref=e284]:
                        - link "get V1UsersMfaDevicesNameGet" [ref=e285] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-mfa-devices-name-get/
                      - listitem [ref=e286]:
                        - link "post V1UsersMfaRegisterDeviceFinish" [ref=e287] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-mfa-register-device-finish/
                      - listitem [ref=e288]:
                        - link "post V1UsersMfaRegisterDeviceStart" [ref=e289] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-mfa-register-device-start/
                      - listitem [ref=e290]:
                        - link "patch User password change request using the user emailId" [ref=e291] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-password-change/
                      - listitem [ref=e292]:
                        - link "patch User password reset request using the email id" [ref=e293] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-email-password-reset/
                      - listitem [ref=e294]:
                        - link "post Retrieves a list of users summary with provided filter spec" [ref=e295] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-summary-get/
                      - listitem [ref=e296]:
                        - link "get Returns the users system feature" [ref=e297] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-system-feature/
                      - listitem [ref=e298]:
                        - link "del Delete the macros for the system user by macro name" [ref=e299] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-system-macros-delete-by-macro-name/
                      - listitem [ref=e300]:
                        - link "get List the macros of the system" [ref=e301] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-system-macros-list/
                      - listitem [ref=e302]:
                        - link "patch Update the macros for the system user by macro name" [ref=e303] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-system-macros-update-by-macro-name/
                      - listitem [ref=e304]:
                        - link "post Create or add new macros for the system user" [ref=e305] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-system-macros-create/
                      - listitem [ref=e306]:
                        - link "put Update the macros of the system" [ref=e307] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-system-macros-update/
                      - listitem [ref=e308]:
                        - link "del Deletes the specified User" [ref=e309] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-uid-delete/
                      - listitem [ref=e310]:
                        - link "get Returns the specified User" [ref=e311] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-uid-get/
                      - listitem [ref=e312]:
                        - link "patch Patches the specified User" [ref=e313] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-uid-patch/
                      - listitem [ref=e314]:
                        - link "put Update User" [ref=e315] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-uid-update/
                      - listitem [ref=e316]:
                        - link "patch User password change request using the user uid" [ref=e317] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-uid-password-change/
                      - listitem [ref=e318]:
                        - link "patch User password reset request using the user uid" [ref=e319] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-uid-password-reset/
                      - listitem [ref=e320]:
                        - link "get Returns the specified User Projects and Roles information" [ref=e321] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-project-roles/
                      - listitem [ref=e322]:
                        - link "put Updates the projects and roles for user" [ref=e323] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-project-roles-put/
                      - listitem [ref=e324]:
                        - link "get Returns the specified individual and resource roles for a user" [ref=e325] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-uid-resource-roles/
                      - listitem [ref=e326]:
                        - link "post Add resource roles for user" [ref=e327] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-uid-resource-roles-create/
                      - listitem [ref=e328]:
                        - link "del Deleted the resource roles from user" [ref=e329] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-uid-resource-roles-uid-delete/
                      - listitem [ref=e330]:
                        - link "patch Updates the resource roles for user" [ref=e331] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-resource-roles-uid-update/
                      - listitem [ref=e332]:
                        - link "get Returns the specified individual and team roles for a user" [ref=e333] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-uid-roles/
                      - listitem [ref=e334]:
                        - link "put Updates the roles for user" [ref=e335] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-uid-roles-update/
                      - listitem [ref=e336]:
                        - link "patch Users status login mode" [ref=e337] [cursor=pointer]:
                          - /url: /api/v1/v-1-users-status-login-mode/
                  - listitem [ref=e338]:
                    - generic [ref=e339]:
                      - link "Workspaces" [ref=e340] [cursor=pointer]:
                        - /url: /api/v1/workspaces/
                      - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e341] [cursor=pointer]
              - listitem [ref=e342]:
                - generic [ref=e343]:
                  - link "Edge Management API V1" [ref=e344] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e345] [cursor=pointer]
              - listitem [ref=e346]:
                - generic [ref=e347]:
                  - link "Artifact Studio API V2" [ref=e348] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e349] [cursor=pointer]
      - main [ref=e350]:
        - generic [ref=e354]:
          - article [ref=e355]:
            - navigation "Breadcrumbs" [ref=e356]:
              - list [ref=e357]:
                - listitem [ref=e358]:
                  - link "Home page" [ref=e359] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e362]:
                  - link "Palette API V1" [ref=e363] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                - listitem [ref=e364]:
                  - link "Users" [ref=e365] [cursor=pointer]:
                    - /url: /api/v1/users/
                - listitem [ref=e366]:
                  - generic [ref=e367]: Returns the specified vSphere DNS mappings
            - generic [ref=e369]:
              - generic [ref=e370]:
                - heading "Returns the specified vSphere DNS mappings" [level=1] [ref=e371]
                - generic [ref=e372]:
                  - generic [ref=e373]: GET
                  - heading "https://api.spectrocloud.com/v1/users/assets/vsphere/dnsMappings" [level=2] [ref=e374]
                - paragraph [ref=e376]: Returns the specified vSphere DNS mappings
                - heading [level=2] [ref=e377]:
                  - text: Request
                  - link "Direct link to request" [ref=e378] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e379]:
                  - heading "Query Parameters" [level=3] [ref=e381] [cursor=pointer]
                  - list [ref=e384]:
                    - generic [ref=e385]:
                      - generic [ref=e386]:
                        - strong [ref=e387]: filters
                        - generic [ref=e388]: string
                      - paragraph [ref=e389]: "Filters can be combined with AND, OR operators with field path name. Eg: metadata.name=TestServiceANDspec.cloudType=aws"
                      - paragraph [ref=e390]: Server will be restricted to certain fields based on the indexed data for each resource.
                    - generic [ref=e391]:
                      - generic [ref=e392]:
                        - strong [ref=e393]: orderBy
                        - generic [ref=e394]: string
                      - paragraph [ref=e395]: "Specify the fields with sort order. 1 indicates ascending and -1 for descending. Eg: orderBy=metadata.name=1,metadata.uid=-1"
                - generic [ref=e396]:
                  - generic [ref=e397]:
                    - heading [level=2] [ref=e398]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e399] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e401]:
                      - tab "200" [selected] [ref=e402] [cursor=pointer]
                  - tabpanel [ref=e404]:
                    - paragraph [ref=e407]: (empty)
                    - generic [ref=e408]:
                      - tablist [ref=e411]:
                        - tab "application/json" [selected] [ref=e412] [cursor=pointer]
                      - tabpanel [ref=e414]:
                        - generic [ref=e415]:
                          - tablist [ref=e417]:
                            - tab "Schema" [selected] [ref=e418] [cursor=pointer]
                            - tab "Example (auto)" [ref=e420] [cursor=pointer]
                          - tabpanel [ref=e423]:
                            - group [ref=e424]:
                              - strong [ref=e426] [cursor=pointer]: Schema
                              - list [ref=e429]:
                                - group [ref=e431]:
                                  - generic "items object[] required" [ref=e432] [cursor=pointer]:
                                    - generic [ref=e433]:
                                      - strong [ref=e434]: items
                                      - generic [ref=e435]: object[]
                                      - generic [ref=e437]: required
              - generic [ref=e438]:
                - group [ref=e439]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e441]'
                - generic [ref=e442]:
                  - tablist [ref=e443]:
                    - tab "curl" [selected] [ref=e444] [cursor=pointer]
                    - tab "python" [ref=e446] [cursor=pointer]
                    - tab "go" [ref=e448] [cursor=pointer]
                    - tab "nodejs" [ref=e450] [cursor=pointer]
                    - tab "java" [ref=e452] [cursor=pointer]
                  - tabpanel [ref=e454]:
                    - generic [ref=e455]:
                      - tablist [ref=e456]:
                        - tab "CURL" [selected] [ref=e457] [cursor=pointer]
                      - tabpanel [ref=e459]:
                        - generic [ref=e461]:
                          - code [ref=e463]:
                            - generic [ref=e464]: curl -L 'https://api.spectrocloud.com/v1/users/assets/vsphere/dnsMappings' \
                            - generic [ref=e467]: "-H 'Accept: application/json' \\"
                            - generic [ref=e470]: "-H 'ApiKey: <ApiKey>'"
                          - generic [ref=e473]:
                            - button "Toggle word wrap" [ref=e474] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e477] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e483] [cursor=pointer]
          - navigation "Docs pages" [ref=e491]:
            - link "Previous « Returns the specified vSphere DNS mapping" [ref=e492] [cursor=pointer]:
              - /url: /api/v1/v-1-vsphere-mapping-get/
              - generic [ref=e493]: Previous
              - generic [ref=e494]: « Returns the specified vSphere DNS mapping
            - link "Next Create a vSphere DNS mapping »" [ref=e495] [cursor=pointer]:
              - /url: /api/v1/v-1-vsphere-dns-mapping-create/
              - generic [ref=e496]: Next
              - generic [ref=e497]: Create a vSphere DNS mapping »
  - button [ref=e498] [cursor=pointer]:
    - generic [ref=e501]:
      - img "Project Logo" [ref=e502]
      - paragraph [ref=e503]: Ask AI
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