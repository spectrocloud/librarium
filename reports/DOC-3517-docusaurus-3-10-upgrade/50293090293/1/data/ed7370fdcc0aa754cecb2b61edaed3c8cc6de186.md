# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-dashboard-edgehosts-search-schema-get/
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
                      - link "Dashboard" [expanded] [ref=e109] [cursor=pointer]:
                        - /url: /api/v1/dashboard/
                      - button "Toggle the collapsible sidebar category 'Dashboard'" [ref=e110] [cursor=pointer]
                    - list [ref=e111]:
                      - listitem [ref=e112]:
                        - link "post Retrieves a list of application deployments filter summary Supported filter fields - ['appDeploymentName', 'clusterUid', 'tags'] Supported sort fields - ['appDeploymentName', 'creationTimestamp', 'lastModifiedTimestamp']" [ref=e113] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-app-deployments/
                      - listitem [ref=e114]:
                        - link "post Retrieves a list of application profiles filter summary Supported filter fields - ['profileName', 'tags'] Supported sort fields - ['profileName', 'creationTimestamp', 'lastModifiedTimestamp']" [ref=e115] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-app-profiles/
                      - listitem [ref=e116]:
                        - link "get Retrieves a list of application profile metadata" [ref=e117] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-app-profiles-metadata/
                      - listitem [ref=e118]:
                        - link "post Retrieves a list of edgehosts summary" [ref=e119] [cursor=pointer]:
                          - /url: /api/v1/v-1-edge-hosts-metadata/
                      - listitem [ref=e120]:
                        - link "get Retrieves a list of cloud accounts metadata" [ref=e121] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-cloud-accounts-metadata/
                      - listitem [ref=e122]:
                        - link "post Retrieves a list of cluster templates filter summary Supported filter fields - ['clusterTemplateName', 'tags', 'cloudType','projectUid', 'policyUid'] Supported sort fields - ['clusterTemplateName', 'creationTimestamp', 'lastModifiedTimestamp']" [ref=e123] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-filter-summary/
                      - listitem [ref=e124]:
                        - link "post Retrieves cluster templates eligible for attach to the given cluster. Supported filter fields - ['clusterUid', 'includeInEligibleTemplates'] Supported sort fields - ['clusterTemplateName', 'creationTimestamp', 'lastModifiedTimestamp']" [ref=e125] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-cluster-templates-attach/
                      - listitem [ref=e126]:
                        - link "get Retrieves a list of all cluster template metadata." [ref=e127] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-metadata-get/
                      - listitem [ref=e128]:
                        - link "get Retrieves spectroclusters meta information for clusters launched using the specified cluster template." [ref=e129] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-uid-spectroclusters-meta-get/
                      - listitem [ref=e130]:
                        - link "post Retrieves a list of cluster summary for a given cluster group" [ref=e131] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-group-uid-host-clusters-summary/
                      - listitem [ref=e132]:
                        - link "post Retrieves a list of cluster summary for a given cluster group" [ref=e133] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-group-uid-virtual-clusters-summary/
                      - listitem [ref=e134]:
                        - link "post Retrieves a list of cluster profiles filter summary" [ref=e135] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-profiles-filter-summary/
                      - listitem [ref=e136]:
                        - link "get Retrieves a list of cluster profiles metadata" [ref=e137] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-profiles-metadata/
                      - listitem [ref=e138]:
                        - link "get Retrieves a specified cluster profile summary" [ref=e139] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-profiles-uid-summary/
                      - listitem [ref=e140]:
                        - link "post Retrieves a list of Edgehosts summary with provided search filter. Supported fields as per schema /v1/dashboard/edgehosts/search/schema" [ref=e141] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-edgehosts-search/
                      - listitem [ref=e142]:
                        - link "get Retrieves a schema for the Edgehost search filter" [ref=e143] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-edgehosts-search-schema-get/
                      - listitem [ref=e144]:
                        - link "post Retrieves a list of PCG summary with provided search filter. Supported fields as per schema /v1/dashboard/pcgs/search/schema" [ref=e145] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-pcgs-search-summary/
                      - listitem [ref=e146]:
                        - link "get Retrieves a schema for the PCG search filter" [ref=e147] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-pcg-search-schema-get/
                      - listitem [ref=e148]:
                        - link "get Retrieves a list of project summary" [ref=e149] [cursor=pointer]:
                          - /url: /api/v1/v-1-projects-summary/
                      - listitem [ref=e150]:
                        - link "post v1ProjectsFilterSummary" [ref=e151] [cursor=pointer]:
                          - /url: /api/v1/v-1-projects-filter-summary/
                      - listitem [ref=e152]:
                        - link "get Retrieves a list of projects metadata" [ref=e153] [cursor=pointer]:
                          - /url: /api/v1/v-1-projects-metadata/
                      - listitem [ref=e154]:
                        - link "post Retrieves a list of spc policies filter summary Supported filter fields - ['policyName', 'tags', 'policyType'] Supported sort fields - ['policyName', 'policyType', 'creationTimestamp', 'lastModifiedTimestamp']" [ref=e155] [cursor=pointer]:
                          - /url: /api/v1/v-1-spc-policies-filter-summary/
                      - listitem [ref=e156]:
                        - link "get Retrieves a list of all spc policies metadata." [ref=e157] [cursor=pointer]:
                          - /url: /api/v1/v-1-spc-policies-metadata-get/
                      - listitem [ref=e158]:
                        - link "post Retrieves a list of cluster summary with provided filter spec Supported filter fields - ['cpuUsage', 'memoryUsage', 'clusterName', 'tags', 'healthState', 'clusterStates', 'isDeleted', 'environments', 'metricPeriod'] Supported sort fields - ['environment', 'clusterName', 'memoryUsage', 'healthState', 'creationTimestamp', 'lastModifiedTimestamp']" [ref=e159] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-filter-summary/
                      - listitem [ref=e160]:
                        - link "post Retrieves spectro clusters cloud cost summary information" [ref=e161] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-cost-summary/
                      - listitem [ref=e162]:
                        - link "get Retrieves a list of running, non rbac configured clusters in a workspace" [ref=e163] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-filters-workspace/
                      - listitem [ref=e164]:
                        - link "get Get all clusters metadata" [ref=e165] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-meta-get/
                      - listitem [ref=e166]:
                        - link "get Retrieves a list of cluster summary metadata" [ref=e167] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-metadata-get/
                      - listitem [ref=e168]:
                        - link "post Retrieves a list of cluster summary" [ref=e169] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-metadata/
                      - listitem [ref=e170]:
                        - link "post Retrieves a list of cluster metadata with provided search filter spec Supported sort fields - ['environment', 'clusterName', 'clusterState', 'creationTimestamp', 'lastModifiedTimestamp']" [ref=e171] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-metadata-search/
                      - listitem [ref=e172]:
                        - link "get Retrieves a schema for the cluster metadata search filter" [ref=e173] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-metadata-search-schema/
                      - listitem [ref=e174]:
                        - link "get Retrieves a list of clusters with the desired repave state" [ref=e175] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-repave-list/
                      - listitem [ref=e176]:
                        - link "post Retrieves spectro clusters resource consumption" [ref=e177] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-resources-consumption/
                      - listitem [ref=e178]:
                        - link "post Retrieves spectro clusters resources cost summary information" [ref=e179] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-resources-cost-summary/
                      - listitem [ref=e180]:
                        - link "post Retrieves spectro clusters resources usage summary information" [ref=e181] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-resources-usage-summary/
                      - listitem [ref=e182]:
                        - link "post Retrieves a list of cluster summary with provided search filter spec" [ref=e183] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-search-filter-summary/
                      - listitem [ref=e184]:
                        - link "get Export and download the list of cluster summary with matching search filter and download as a file(csv)" [ref=e185] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-clusters-search-summary-export-get/
                      - listitem [ref=e186]:
                        - link "post Export the list of cluster summary with matching search filter and download as a file(csv) Supported sort fields - ['environment', 'clusterName', 'healthState', 'creationTimestamp', 'lastModifiedTimestamp']" [ref=e187] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-clusters-search-summary-export/
                      - listitem [ref=e188]:
                        - link "get Retrieves a supported input values for the cluster search filter" [ref=e189] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-search-input/
                      - listitem [ref=e190]:
                        - link "get Retrieves a schema for the cluster search filter" [ref=e191] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-search-schema/
                      - listitem [ref=e192]:
                        - link "get Retrieves a list of Virtual machine enabled clusters" [ref=e193] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-vm-enabled-clusters-list/
                      - listitem [ref=e194]:
                        - link "get Returns the specified cluster summary" [ref=e195] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-summary-uid/
                      - listitem [ref=e196]:
                        - link "get Retrieves the specified cluster cost summary" [ref=e197] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-uid-cost-summary/
                      - listitem [ref=e198]:
                        - link "get Returns the specified cluster summary overview" [ref=e199] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-summary-uid-overview/
                      - listitem [ref=e200]:
                        - link "post Retrieves specified spectro cluster resource consumption" [ref=e201] [cursor=pointer]:
                          - /url: /api/v1/v-1-spectro-clusters-uid-resources-consumption/
                      - listitem [ref=e202]:
                        - link "post Retrieves specified cluster workloads" [ref=e203] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-uid-workloads/
                      - listitem [ref=e204]:
                        - link "post Retrieves specified cluster workload clusterrolebindings" [ref=e205] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-uid-workloads-cluster-role-binding/
                      - listitem [ref=e206]:
                        - link "post Retrieves specified cluster workload cronjobs" [ref=e207] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-uid-workloads-cron-job/
                      - listitem [ref=e208]:
                        - link "post Retrieves specified cluster workload daemonsets" [ref=e209] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-uid-workloads-daemon-set/
                      - listitem [ref=e210]:
                        - link "post Retrieves specified cluster workload deployments" [ref=e211] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-uid-workloads-deployment/
                      - listitem [ref=e212]:
                        - link "post Retrieves specified cluster workload jobs" [ref=e213] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-uid-workloads-job/
                      - listitem [ref=e214]:
                        - link "post Retrieves specified cluster workload namespaces" [ref=e215] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-uid-workloads-namespace/
                      - listitem [ref=e216]:
                        - link "post Retrieves specified cluster workload pods" [ref=e217] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-uid-workloads-pod/
                      - listitem [ref=e218]:
                        - link "post Retrieves specified cluster workload rolebindings" [ref=e219] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-uid-workloads-role-binding/
                      - listitem [ref=e220]:
                        - link "post Retrieves specified cluster workload statefulsets" [ref=e221] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-spectro-clusters-uid-workloads-stateful-set/
                      - listitem [ref=e222]:
                        - link "get Retrieves a list of workspace" [ref=e223] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-workspaces-list/
                      - listitem [ref=e224]:
                        - link "post Retrieves specified workspace clusters workload clusterrolebindings" [ref=e225] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-workspaces-uid-spectro-clusters-workloads-cluster-role-binding/
                      - listitem [ref=e226]:
                        - link "post Retrieves specified workspace clusters workload cronjobs" [ref=e227] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-workspaces-uid-spectro-clusters-workloads-cron-job/
                      - listitem [ref=e228]:
                        - link "post Retrieves specified workspace clusters workload daemonsets" [ref=e229] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-workspaces-uid-spectro-clusters-workloads-daemon-set/
                      - listitem [ref=e230]:
                        - link "post Retrieves specified workspace clusters workload deployments" [ref=e231] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-workspaces-uid-spectro-clusters-workloads-deployment/
                      - listitem [ref=e232]:
                        - link "post Retrieves specified workspace clusters workload jobs" [ref=e233] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-workspaces-uid-spectro-clusters-workloads-job/
                      - listitem [ref=e234]:
                        - link "post Retrieves specified workspace clusters workload namespaces" [ref=e235] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-workspaces-uid-spectro-clusters-workloads-namespace/
                      - listitem [ref=e236]:
                        - link "post Retrieves specified workspace clusters workload pods" [ref=e237] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-workspaces-uid-spectro-clusters-workloads-pod/
                      - listitem [ref=e238]:
                        - link "post Retrieves specified workspace clusters workload rolebindings" [ref=e239] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-workspaces-uid-spectro-clusters-workloads-role-binding/
                      - listitem [ref=e240]:
                        - link "post Retrieves specified workspace clusters workload statefulsets" [ref=e241] [cursor=pointer]:
                          - /url: /api/v1/v-1-dashboard-workspaces-uid-spectro-clusters-workloads-stateful-set/
                  - listitem [ref=e242]:
                    - generic [ref=e243]:
                      - link "Datasinks" [ref=e244] [cursor=pointer]:
                        - /url: /api/v1/datasinks/
                      - button "Toggle the collapsible sidebar category 'Datasinks'" [ref=e245] [cursor=pointer]
                  - listitem [ref=e246]:
                    - generic [ref=e247]:
                      - link "Edgehosts" [ref=e248] [cursor=pointer]:
                        - /url: /api/v1/edgehosts/
                      - button "Toggle the collapsible sidebar category 'Edgehosts'" [ref=e249] [cursor=pointer]
                  - listitem [ref=e250]:
                    - generic [ref=e251]:
                      - link "Events" [ref=e252] [cursor=pointer]:
                        - /url: /api/v1/events/
                      - button "Toggle the collapsible sidebar category 'Events'" [ref=e253] [cursor=pointer]
                  - listitem [ref=e254]:
                    - generic [ref=e255]:
                      - link "Features" [ref=e256] [cursor=pointer]:
                        - /url: /api/v1/features/
                      - button "Toggle the collapsible sidebar category 'Features'" [ref=e257] [cursor=pointer]
                  - listitem [ref=e258]:
                    - generic [ref=e259]:
                      - link "Filters" [ref=e260] [cursor=pointer]:
                        - /url: /api/v1/filters/
                      - button "Toggle the collapsible sidebar category 'Filters'" [ref=e261] [cursor=pointer]
                  - listitem [ref=e262]:
                    - generic [ref=e263]:
                      - link "Grpc" [ref=e264] [cursor=pointer]:
                        - /url: /api/v1/grpc/
                      - button "Toggle the collapsible sidebar category 'Grpc'" [ref=e265] [cursor=pointer]
                  - listitem [ref=e266]:
                    - generic [ref=e267]:
                      - link "Health" [ref=e268] [cursor=pointer]:
                        - /url: /api/v1/health/
                      - button "Toggle the collapsible sidebar category 'Health'" [ref=e269] [cursor=pointer]
                  - listitem [ref=e270]:
                    - generic [ref=e271]:
                      - link "Metrics" [ref=e272] [cursor=pointer]:
                        - /url: /api/v1/metrics/
                      - button "Toggle the collapsible sidebar category 'Metrics'" [ref=e273] [cursor=pointer]
                  - listitem [ref=e274]:
                    - generic [ref=e275]:
                      - link "Notifications" [ref=e276] [cursor=pointer]:
                        - /url: /api/v1/notifications/
                      - button "Toggle the collapsible sidebar category 'Notifications'" [ref=e277] [cursor=pointer]
                  - listitem [ref=e278]:
                    - generic [ref=e279]:
                      - link "Overlords" [ref=e280] [cursor=pointer]:
                        - /url: /api/v1/overlords/
                      - button "Toggle the collapsible sidebar category 'Overlords'" [ref=e281] [cursor=pointer]
                  - listitem [ref=e282]:
                    - generic [ref=e283]:
                      - link "Packs" [ref=e284] [cursor=pointer]:
                        - /url: /api/v1/packs/
                      - button "Toggle the collapsible sidebar category 'Packs'" [ref=e285] [cursor=pointer]
                  - listitem [ref=e286]:
                    - generic [ref=e287]:
                      - link "Pcg" [ref=e288] [cursor=pointer]:
                        - /url: /api/v1/pcg/
                      - button "Toggle the collapsible sidebar category 'Pcg'" [ref=e289] [cursor=pointer]
                  - listitem [ref=e290]:
                    - generic [ref=e291]:
                      - link "Permissions" [ref=e292] [cursor=pointer]:
                        - /url: /api/v1/permissions/
                      - button "Toggle the collapsible sidebar category 'Permissions'" [ref=e293] [cursor=pointer]
                  - listitem [ref=e294]:
                    - generic [ref=e295]:
                      - link "Plans" [ref=e296] [cursor=pointer]:
                        - /url: /api/v1/plans/
                      - button "Toggle the collapsible sidebar category 'Plans'" [ref=e297] [cursor=pointer]
                  - listitem [ref=e298]:
                    - generic [ref=e299]:
                      - link "Projects" [ref=e300] [cursor=pointer]:
                        - /url: /api/v1/projects/
                      - button "Toggle the collapsible sidebar category 'Projects'" [ref=e301] [cursor=pointer]
                  - listitem [ref=e302]:
                    - generic [ref=e303]:
                      - link "Registries" [ref=e304] [cursor=pointer]:
                        - /url: /api/v1/registries/
                      - button "Toggle the collapsible sidebar category 'Registries'" [ref=e305] [cursor=pointer]
                  - listitem [ref=e306]:
                    - generic [ref=e307]:
                      - link "Roles" [ref=e308] [cursor=pointer]:
                        - /url: /api/v1/roles/
                      - button "Toggle the collapsible sidebar category 'Roles'" [ref=e309] [cursor=pointer]
                  - listitem [ref=e310]:
                    - generic [ref=e311]:
                      - link "Services" [ref=e312] [cursor=pointer]:
                        - /url: /api/v1/services/
                      - button "Toggle the collapsible sidebar category 'Services'" [ref=e313] [cursor=pointer]
                  - listitem [ref=e314]:
                    - generic [ref=e315]:
                      - link "Spc Policies" [ref=e316] [cursor=pointer]:
                        - /url: /api/v1/spc-policies/
                      - button "Toggle the collapsible sidebar category 'Spc Policies'" [ref=e317] [cursor=pointer]
                  - listitem [ref=e318]:
                    - generic [ref=e319]:
                      - link "Spectroclusters" [ref=e320] [cursor=pointer]:
                        - /url: /api/v1/spectroclusters/
                      - button "Toggle the collapsible sidebar category 'Spectroclusters'" [ref=e321] [cursor=pointer]
                  - listitem [ref=e322]:
                    - generic [ref=e323]:
                      - link "System" [ref=e324] [cursor=pointer]:
                        - /url: /api/v1/system/
                      - button "Toggle the collapsible sidebar category 'System'" [ref=e325] [cursor=pointer]
                  - listitem [ref=e326]:
                    - generic [ref=e327]:
                      - link "Teams" [ref=e328] [cursor=pointer]:
                        - /url: /api/v1/teams/
                      - button "Toggle the collapsible sidebar category 'Teams'" [ref=e329] [cursor=pointer]
                  - listitem [ref=e330]:
                    - generic [ref=e331]:
                      - link "Tenants" [ref=e332] [cursor=pointer]:
                        - /url: /api/v1/tenants/
                      - button "Toggle the collapsible sidebar category 'Tenants'" [ref=e333] [cursor=pointer]
                  - listitem [ref=e334]:
                    - generic [ref=e335]:
                      - link "Tunnel" [ref=e336] [cursor=pointer]:
                        - /url: /api/v1/tunnel/
                      - button "Toggle the collapsible sidebar category 'Tunnel'" [ref=e337] [cursor=pointer]
                  - listitem [ref=e338]:
                    - generic [ref=e339]:
                      - link "Users" [ref=e340] [cursor=pointer]:
                        - /url: /api/v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e341] [cursor=pointer]
                  - listitem [ref=e342]:
                    - generic [ref=e343]:
                      - link "Workspaces" [ref=e344] [cursor=pointer]:
                        - /url: /api/v1/workspaces/
                      - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e345] [cursor=pointer]
              - listitem [ref=e346]:
                - generic [ref=e347]:
                  - link "Edge Management API V1" [ref=e348] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e349] [cursor=pointer]
              - listitem [ref=e350]:
                - generic [ref=e351]:
                  - link "Artifact Studio API V2" [ref=e352] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e353] [cursor=pointer]
      - main [ref=e354]:
        - generic [ref=e358]:
          - article [ref=e359]:
            - navigation "Breadcrumbs" [ref=e360]:
              - list [ref=e361]:
                - listitem [ref=e362]:
                  - link "Home page" [ref=e363] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e366]:
                  - link "Palette API V1" [ref=e367] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                - listitem [ref=e368]:
                  - link "Dashboard" [ref=e369] [cursor=pointer]:
                    - /url: /api/v1/dashboard/
                - listitem [ref=e370]:
                  - generic [ref=e371]: Retrieves a schema for the Edgehost search filter
            - generic [ref=e373]:
              - generic [ref=e374]:
                - heading "Retrieves a schema for the Edgehost search filter" [level=1] [ref=e375]
                - generic [ref=e376]:
                  - generic [ref=e377]: GET
                  - heading "https://api.spectrocloud.com/v1/dashboard/edgehosts/search/schema" [level=2] [ref=e378]
                - paragraph [ref=e380]: Retrieves a schema for the Edgehost search filter
                - heading [level=2] [ref=e381]:
                  - text: Request
                  - link "Direct link to request" [ref=e382] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e383]:
                  - heading "Header Parameters" [level=3] [ref=e385] [cursor=pointer]
                  - list [ref=e388]:
                    - generic [ref=e389]:
                      - generic [ref=e390]:
                        - strong [ref=e391]: ProjectUid
                        - generic [ref=e392]: string
                      - paragraph [ref=e393]: A project UID is required for project-scoped resources and should be omitted when targeting tenant-scoped resources
                - generic [ref=e394]:
                  - generic [ref=e395]:
                    - heading [level=2] [ref=e396]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e397] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e399]:
                      - tab "200" [selected] [ref=e400] [cursor=pointer]
                  - tabpanel [ref=e402]:
                    - paragraph [ref=e405]: An array of schema items
                    - generic [ref=e406]:
                      - tablist [ref=e409]:
                        - tab "application/json" [selected] [ref=e410] [cursor=pointer]
                      - tabpanel [ref=e412]:
                        - generic [ref=e413]:
                          - tablist [ref=e415]:
                            - tab "Schema" [selected] [ref=e416] [cursor=pointer]
                            - tab "Example (auto)" [ref=e418] [cursor=pointer]
                          - tabpanel [ref=e421]:
                            - group [ref=e422]:
                              - strong [ref=e424] [cursor=pointer]: Schema
                              - list [ref=e427]:
                                - group [ref=e429]:
                                  - strong [ref=e432] [cursor=pointer]: schema
              - generic [ref=e433]:
                - group [ref=e434]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e436]'
                - generic [ref=e437]:
                  - tablist [ref=e438]:
                    - tab "curl" [selected] [ref=e439] [cursor=pointer]
                    - tab "python" [ref=e441] [cursor=pointer]
                    - tab "go" [ref=e443] [cursor=pointer]
                    - tab "nodejs" [ref=e445] [cursor=pointer]
                    - tab "java" [ref=e447] [cursor=pointer]
                  - tabpanel [ref=e449]:
                    - generic [ref=e450]:
                      - tablist [ref=e451]:
                        - tab "CURL" [selected] [ref=e452] [cursor=pointer]
                      - tabpanel [ref=e454]:
                        - generic [ref=e456]:
                          - code [ref=e458]:
                            - generic [ref=e459]: curl -L 'https://api.spectrocloud.com/v1/dashboard/edgehosts/search/schema' \
                            - generic [ref=e462]: "-H 'Accept: application/json' \\"
                            - generic [ref=e465]: "-H 'ApiKey: <ApiKey>'"
                          - generic [ref=e468]:
                            - button "Toggle word wrap" [ref=e469] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e472] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e478] [cursor=pointer]
          - navigation "Docs pages" [ref=e486]:
            - link "Previous « Retrieves a list of Edgehosts summary with provided search filter. Supported fields as per schema /v1/dashboard/edgehosts/search/schema" [ref=e487] [cursor=pointer]:
              - /url: /api/v1/v-1-dashboard-edgehosts-search/
              - generic [ref=e488]: Previous
              - generic [ref=e489]: « Retrieves a list of Edgehosts summary with provided search filter. Supported fields as per schema /v1/dashboard/edgehosts/search/schema
            - link "Next Retrieves a list of PCG summary with provided search filter. Supported fields as per schema /v1/dashboard/pcgs/search/schema »" [ref=e490] [cursor=pointer]:
              - /url: /api/v1/v-1-dashboard-pcgs-search-summary/
              - generic [ref=e491]: Next
              - generic [ref=e492]: Retrieves a list of PCG summary with provided search filter. Supported fields as per schema /v1/dashboard/pcgs/search/schema »
  - button [ref=e493] [cursor=pointer]:
    - generic [ref=e496]:
      - img "Project Logo" [ref=e497]
      - paragraph [ref=e498]: Ask AI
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