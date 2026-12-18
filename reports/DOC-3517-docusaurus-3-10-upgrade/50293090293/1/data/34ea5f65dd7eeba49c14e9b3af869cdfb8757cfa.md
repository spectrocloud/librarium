# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-tenants-is-cleaned-up/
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
                      - link "Tenants" [expanded] [ref=e201] [cursor=pointer]:
                        - /url: /api/v1/tenants/
                      - button "Toggle the collapsible sidebar category 'Tenants'" [ref=e202] [cursor=pointer]
                    - list [ref=e203]:
                      - listitem [ref=e204]:
                        - link "get Retrieves a list of tenants" [ref=e205] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-list/
                      - listitem [ref=e206]:
                        - link "post Creates a tenant" [ref=e207] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-create/
                      - listitem [ref=e208]:
                        - link "post Validates the AWS Marketplace token and redirects the browser to the UI setup page" [ref=e209] [cursor=pointer]:
                          - /url: /api/v1/v-1-marketplace-aws-setup/
                      - listitem [ref=e210]:
                        - link "post Registers a marketplace user by resolving the registration token, verifying entitlements, and provisioning a tenant" [ref=e211] [cursor=pointer]:
                          - /url: /api/v1/v-1-marketplace-register/
                      - listitem [ref=e212]:
                        - link "post Self signing up" [ref=e213] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-self-sign-up/
                      - listitem [ref=e214]:
                        - link "post Activates the self signed tenant using the password token" [ref=e215] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-self-sign-up-activate/
                      - listitem [ref=e216]:
                        - link "post Validate tenant" [ref=e217] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-validate/
                      - listitem [ref=e218]:
                        - link "del Deletes the specified tenant" [ref=e219] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-delete/
                      - listitem [ref=e220]:
                        - link "get Returns the specified tenant" [ref=e221] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-get/
                      - listitem [ref=e222]:
                        - link "patch activates the specified tenant" [ref=e223] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-uid-activate/
                      - listitem [ref=e224]:
                        - link "patch Update tenant address" [ref=e225] [cursor=pointer]:
                          - /url: /api/v1/v-1-patch-tenant-address/
                      - listitem [ref=e226]:
                        - link "get lists the certificates for the tenant" [ref=e227] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-u-id-assets-certs-list/
                      - listitem [ref=e228]:
                        - link "post create the tenant certificate" [ref=e229] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-assets-certs-create/
                      - listitem [ref=e230]:
                        - link "del deletes the tenant certificate" [ref=e231] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-assets-certs-uid-delete/
                      - listitem [ref=e232]:
                        - link "get Returns the ca certificate for the tenant" [ref=e233] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-assets-certs-uid-get/
                      - listitem [ref=e234]:
                        - link "put updates the tenant certificate" [ref=e235] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-assets-certs-uid-update/
                      - listitem [ref=e236]:
                        - link "del deletes the tenant data sink config" [ref=e237] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-assets-data-sinks-delete/
                      - listitem [ref=e238]:
                        - link "get Returns data sink config of tenant" [ref=e239] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-assets-data-sinks-get/
                      - listitem [ref=e240]:
                        - link "post create data sink config" [ref=e241] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-assets-data-sinks-create/
                      - listitem [ref=e242]:
                        - link "put updates the tenant data sink config" [ref=e243] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-assets-data-sinks-update/
                      - listitem [ref=e244]:
                        - link "get Get tenant auth token settings" [ref=e245] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-auth-token-settings-get/
                      - listitem [ref=e246]:
                        - link "put Update tenant auth token settings" [ref=e247] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-auth-token-settings-update/
                      - listitem [ref=e248]:
                        - link "del Clean up tenant resources" [ref=e249] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-clean-up/
                      - listitem [ref=e250]:
                        - link "put Updates the tenant contract settings" [ref=e251] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-uid-contract-update/
                      - listitem [ref=e252]:
                        - link "patch Tenant to accept the contract agreement" [ref=e253] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-uid-contract-accept/
                      - listitem [ref=e254]:
                        - link "del Deletes the aws credit account for tenants" [ref=e255] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-credit-account-delete/
                      - listitem [ref=e256]:
                        - link "get Get the credit accounts for the tenants with free tier access" [ref=e257] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-credit-account-get/
                      - listitem [ref=e258]:
                        - link "post Creates the Splunk HEC data sink for the specified tenant" [ref=e259] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-datasinks-splunk-create/
                      - listitem [ref=e260]:
                        - link "post Validates the Splunk HEC data sink connection for the specified tenant" [ref=e261] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-datasinks-splunk-validate/
                      - listitem [ref=e262]:
                        - link "del Deletes the Splunk HEC data sink for the specified tenant" [ref=e263] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-datasinks-splunk-delete/
                      - listitem [ref=e264]:
                        - link "get Returns the Splunk HEC data sink for the specified tenant" [ref=e265] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-datasinks-splunk-get/
                      - listitem [ref=e266]:
                        - link "put Updates the Splunk HEC data sink for the specified tenant" [ref=e267] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-datasinks-splunk-update/
                      - listitem [ref=e268]:
                        - link "get Returns a summary of all data sinks configured for the specified tenant" [ref=e269] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-datasinks-summary-get/
                      - listitem [ref=e270]:
                        - link "get retrieves the domains for tenant" [ref=e271] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-domains-get/
                      - listitem [ref=e272]:
                        - link "post creates or updates domains for tenant" [ref=e273] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-domains-update/
                      - listitem [ref=e274]:
                        - link "patch Update tenant emailId" [ref=e275] [cursor=pointer]:
                          - /url: /api/v1/v-1-patch-tenant-email-id/
                      - listitem [ref=e276]:
                        - link "get Get tenant level freemium configuration" [ref=e277] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-freemium-get/
                      - listitem [ref=e278]:
                        - link "put Update tenant freemium configuration" [ref=e279] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-freemium-update/
                      - listitem [ref=e280]:
                        - link "get Get tenant freemium usage" [ref=e281] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-freemium-usage-get/
                      - listitem [ref=e282]:
                        - link "get Returns the Palette IDP config for the tenant" [ref=e283] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-idp-palette-config-get/
                      - listitem [ref=e284]:
                        - link "get Returns a specified invoice" [ref=e285] [cursor=pointer]:
                          - /url: /api/v1/v-1-invoices-uid-get/
                      - listitem [ref=e286]:
                        - link "get Downloads the specified invoice report" [ref=e287] [cursor=pointer]:
                          - /url: /api/v1/v-1-invoice-uid-report-invoice-pdf/
                      - listitem [ref=e288]:
                        - link "get Downloads the specified monthly invoice report" [ref=e289] [cursor=pointer]:
                          - /url: /api/v1/v-1-invoice-uid-report-pdf/
                      - listitem [ref=e290]:
                        - link "get Downloads the specified tenant usage" [ref=e291] [cursor=pointer]:
                          - /url: /api/v1/v-1-invoice-uid-report-usage-pdf/
                      - listitem [ref=e292]:
                        - link "get Get cleaned up tenant resources" [ref=e293] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-is-cleaned-up/
                      - listitem [ref=e294]:
                        - link "get Get tenant login banner settings" [ref=e295] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-login-banner-get/
                      - listitem [ref=e296]:
                        - link "put Update tenant login banner settings" [ref=e297] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-login-banner-update/
                      - listitem [ref=e298]:
                        - link "del Delete the macros for the specified tenant by given macro name" [ref=e299] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-uid-macros-delete-by-macro-name/
                      - listitem [ref=e300]:
                        - link "get List the macros of the specified tenant" [ref=e301] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-uid-macros-list/
                      - listitem [ref=e302]:
                        - link "patch Update the macros for the specified tenant by given macro name" [ref=e303] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-uid-macros-update-by-macro-name/
                      - listitem [ref=e304]:
                        - link "post Create or add new macros for the specified tenant" [ref=e305] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-uid-macros-create/
                      - listitem [ref=e306]:
                        - link "put Update the macros of the specified tenant" [ref=e307] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-uid-macros-update/
                      - listitem [ref=e308]:
                        - link "get Returns the oidc Spec for tenant" [ref=e309] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-oidc-config-get/
                      - listitem [ref=e310]:
                        - link "post Associates the oidc Spec for the tenant" [ref=e311] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-oidc-config-update/
                      - listitem [ref=e312]:
                        - link "get Get tenant passkey enforcement settings" [ref=e313] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-passkey-settings-get/
                      - listitem [ref=e314]:
                        - link "put Update tenant passkey enforcement settings" [ref=e315] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-passkey-settings-update/
                      - listitem [ref=e316]:
                        - link "get retrieves the password policy for tenant" [ref=e317] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-password-policy-get/
                      - listitem [ref=e318]:
                        - link "post creates or updates a password policy for tenant" [ref=e319] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-password-policy-update/
                      - listitem [ref=e320]:
                        - link "get Returns the current tenant's plan" [ref=e321] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-uid-plan-get/
                      - listitem [ref=e322]:
                        - link "get Returns the tenant's monthly planUsage grouped by projects" [ref=e323] [cursor=pointer]:
                          - /url: /api/v1/v-1-plans-usage-monthly-get/
                      - listitem [ref=e324]:
                        - link "get Get is cluster group enabled for a specific tenant" [ref=e325] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-pref-cluster-group-get/
                      - listitem [ref=e326]:
                        - link "put Enable or Disable cluster group for a specific tenant" [ref=e327] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-pref-cluster-group-update/
                      - listitem [ref=e328]:
                        - link "get Get tenant cluster RBAC settings" [ref=e329] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-cluster-rbac-settings-get/
                      - listitem [ref=e330]:
                        - link "put Update tenant cluster RBAC settings" [ref=e331] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-cluster-rbac-settings-update/
                      - listitem [ref=e332]:
                        - link "get Get tenant cluster settings" [ref=e333] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-cluster-settings-get/
                      - listitem [ref=e334]:
                        - link "put Update tenant clusters nodes auto remediation setting" [ref=e335] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-clusters-nodes-auto-remediation-setting-update/
                      - listitem [ref=e336]:
                        - link "get Get developer credit enabled for a specific tenant" [ref=e337] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-developer-credit-get/
                      - listitem [ref=e338]:
                        - link "put update developer credit for a specific tenant" [ref=e339] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-developer-credit-update/
                      - listitem [ref=e340]:
                        - link "get Get tenant fips settings" [ref=e341] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-fips-settings-get/
                      - listitem [ref=e342]:
                        - link "put Update tenant fips setting" [ref=e343] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-fips-settings-update/
                      - listitem [ref=e344]:
                        - link "get Get tenant OIDC callback URLs" [ref=e345] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-oidc-callback-urls-get/
                      - listitem [ref=e346]:
                        - link "put Update tenant OIDC callback URLs" [ref=e347] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-oidc-callback-urls-update/
                      - listitem [ref=e348]:
                        - link "get Get all rate config for public and private cloud" [ref=e349] [cursor=pointer]:
                          - /url: /api/v1/v-1-rate-config-get/
                      - listitem [ref=e350]:
                        - link "put updates the rate config for public and private cloud" [ref=e351] [cursor=pointer]:
                          - /url: /api/v1/v-1-rate-config-update/
                      - listitem [ref=e352]:
                        - link "get Get tenant level resource limits configuration" [ref=e353] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-resource-limits-get/
                      - listitem [ref=e354]:
                        - link "patch Update tenant resource limits configuration" [ref=e355] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-resource-limits-update/
                      - listitem [ref=e356]:
                        - link "get Returns the specified service provider metadata and Saml Spec for tenant" [ref=e357] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-saml-config-spec-get/
                      - listitem [ref=e358]:
                        - link "post Associates the specified federation metadata for the tenant" [ref=e359] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-saml-config-update/
                      - listitem [ref=e360]:
                        - link "get get sso logins for the tenants" [ref=e361] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-sso-auth-providers-get/
                      - listitem [ref=e362]:
                        - link "post enable sso logins for the tenants" [ref=e363] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-uid-sso-auth-providers-update/
                      - listitem [ref=e364]:
                        - link "get Returns the details of a specific AWS marketplace subscription" [ref=e365] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-subscriptions-aws-get/
                      - listitem [ref=e366]:
                        - link "get Returns the metadata of marketplace subscriptions for the tenant" [ref=e367] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenant-subscriptions-metadata-list/
                      - listitem [ref=e368]:
                        - link "get Returns the tenant's cpu corehours usages grouped by projects" [ref=e369] [cursor=pointer]:
                          - /url: /api/v1/v-1-usage-cpu-core-hours/
                      - listitem [ref=e370]:
                        - link "get Returns the user object of the specified tenant" [ref=e371] [cursor=pointer]:
                          - /url: /api/v1/v-1-tenants-user-get/
                  - listitem [ref=e372]:
                    - generic [ref=e373]:
                      - link "Tunnel" [ref=e374] [cursor=pointer]:
                        - /url: /api/v1/tunnel/
                      - button "Toggle the collapsible sidebar category 'Tunnel'" [ref=e375] [cursor=pointer]
                  - listitem [ref=e376]:
                    - generic [ref=e377]:
                      - link "Users" [ref=e378] [cursor=pointer]:
                        - /url: /api/v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e379] [cursor=pointer]
                  - listitem [ref=e380]:
                    - generic [ref=e381]:
                      - link "Workspaces" [ref=e382] [cursor=pointer]:
                        - /url: /api/v1/workspaces/
                      - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e383] [cursor=pointer]
              - listitem [ref=e384]:
                - generic [ref=e385]:
                  - link "Edge Management API V1" [ref=e386] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e387] [cursor=pointer]
              - listitem [ref=e388]:
                - generic [ref=e389]:
                  - link "Artifact Studio API V2" [ref=e390] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e391] [cursor=pointer]
      - main [ref=e392]:
        - generic [ref=e396]:
          - article [ref=e397]:
            - navigation "Breadcrumbs" [ref=e398]:
              - list [ref=e399]:
                - listitem [ref=e400]:
                  - link "Home page" [ref=e401] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e404]:
                  - link "Palette API V1" [ref=e405] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                - listitem [ref=e406]:
                  - link "Tenants" [ref=e407] [cursor=pointer]:
                    - /url: /api/v1/tenants/
                - listitem [ref=e408]:
                  - generic [ref=e409]: Get cleaned up tenant resources
            - generic [ref=e411]:
              - generic [ref=e412]:
                - heading "Get cleaned up tenant resources" [level=1] [ref=e413]
                - generic [ref=e414]:
                  - generic [ref=e415]: GET
                  - heading "https://api.spectrocloud.com/v1/tenants/:tenantUid/isCleanedUp" [level=2] [ref=e416]
                - paragraph [ref=e418]: Get cleaned up tenant resources
                - heading [level=2] [ref=e419]:
                  - text: Request
                  - link "Direct link to request" [ref=e420] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e421]:
                  - heading "Path Parameters" [level=3] [ref=e423] [cursor=pointer]
                  - list [ref=e426]:
                    - generic [ref=e428]:
                      - strong [ref=e429]: tenantUid
                      - generic [ref=e430]: string
                      - generic [ref=e432]: required
                - generic [ref=e433]:
                  - generic [ref=e434]:
                    - heading [level=2] [ref=e435]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e436] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e438]:
                      - tab "200" [selected] [ref=e439] [cursor=pointer]
                  - tabpanel [ref=e441]:
                    - paragraph [ref=e444]: OK
                    - generic [ref=e445]:
                      - tablist [ref=e448]:
                        - tab "application/json" [selected] [ref=e449] [cursor=pointer]
                      - tabpanel [ref=e451]:
                        - generic [ref=e452]:
                          - tablist [ref=e454]:
                            - tab "Schema" [selected] [ref=e455] [cursor=pointer]
                            - tab "Example (auto)" [ref=e457] [cursor=pointer]
                          - tabpanel [ref=e460]:
                            - group [ref=e461]:
                              - strong [ref=e463] [cursor=pointer]: Schema
                              - list [ref=e466]:
                                - group [ref=e468]:
                                  - generic "activeResources object" [ref=e469] [cursor=pointer]:
                                    - generic [ref=e470]:
                                      - strong [ref=e471]: activeResources
                                      - generic [ref=e472]: object
                                - group [ref=e474]:
                                  - generic "tenantStatus object" [ref=e475] [cursor=pointer]:
                                    - generic [ref=e476]:
                                      - strong [ref=e477]: tenantStatus
                                      - generic [ref=e478]: object
              - generic [ref=e479]:
                - group [ref=e480]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e482]'
                - generic [ref=e483]:
                  - tablist [ref=e484]:
                    - tab "curl" [selected] [ref=e485] [cursor=pointer]
                    - tab "python" [ref=e487] [cursor=pointer]
                    - tab "go" [ref=e489] [cursor=pointer]
                    - tab "nodejs" [ref=e491] [cursor=pointer]
                    - tab "java" [ref=e493] [cursor=pointer]
                  - tabpanel [ref=e495]:
                    - generic [ref=e496]:
                      - tablist [ref=e497]:
                        - tab "CURL" [selected] [ref=e498] [cursor=pointer]
                      - tabpanel [ref=e500]:
                        - generic [ref=e502]:
                          - code [ref=e504]:
                            - generic [ref=e505]: curl -L 'https://api.spectrocloud.com/v1/tenants/:tenantUid/isCleanedUp' \
                            - generic [ref=e508]: "-H 'Accept: application/json' \\"
                            - generic [ref=e511]: "-H 'ApiKey: <ApiKey>'"
                          - generic [ref=e514]:
                            - button "Toggle word wrap" [ref=e515] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e518] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e524] [cursor=pointer]
          - navigation "Docs pages" [ref=e532]:
            - link "Previous « Downloads the specified tenant usage" [ref=e533] [cursor=pointer]:
              - /url: /api/v1/v-1-invoice-uid-report-usage-pdf/
              - generic [ref=e534]: Previous
              - generic [ref=e535]: « Downloads the specified tenant usage
            - link "Next Get tenant login banner settings »" [ref=e536] [cursor=pointer]:
              - /url: /api/v1/v-1-tenant-uid-login-banner-get/
              - generic [ref=e537]: Next
              - generic [ref=e538]: Get tenant login banner settings »
  - button [ref=e539] [cursor=pointer]:
    - generic [ref=e542]:
      - img "Project Logo" [ref=e543]
      - paragraph [ref=e544]: Ask AI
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