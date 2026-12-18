# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-cluster-templates-uid-policies-update/
- Location: visuals/screenshot.api.spec.ts:31:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  Expected an image 1280px by 1179px, received 1280px by 1249px. 24972 pixels (ratio 0.02 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - Expected an image 1280px by 1179px, received 1280px by 1249px. 24972 pixels (ratio 0.02 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - Expected an image 1280px by 1179px, received 1280px by 1249px. 24972 pixels (ratio 0.02 of all image pixels) are different.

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
                      - link "Cluster Templates" [expanded] [ref=e97] [cursor=pointer]:
                        - /url: /api/v1/cluster-templates/
                      - button "Toggle the collapsible sidebar category 'Cluster Templates'" [ref=e98] [cursor=pointer]
                    - list [ref=e99]:
                      - listitem [ref=e100]:
                        - link "post Create a new cluster template" [ref=e101] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-create/
                      - listitem [ref=e102]:
                        - link "patch Update the specified cluster's template variables" [ref=e103] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-uid-spectro-clusters-uid-variables-patch/
                      - listitem [ref=e104]:
                        - link "get Retrieves a list of cluster template tags" [ref=e105] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-tags-get/
                      - listitem [ref=e106]:
                        - link "get Validates the cluster template name" [ref=e107] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-validate-name/
                      - listitem [ref=e108]:
                        - link "del Delete a cluster template by uid" [ref=e109] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-uid-delete/
                      - listitem [ref=e110]:
                        - link "get Returns the specified cluster template" [ref=e111] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-uid-get/
                      - listitem [ref=e112]:
                        - link "patch Update the specified cluster template metadata" [ref=e113] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-uid-metadata-update/
                      - listitem [ref=e114]:
                        - link "patch Update the specified cluster template policies" [ref=e115] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-uid-policies-update/
                      - listitem [ref=e116]:
                        - link "put Update the specified cluster template profiles" [ref=e117] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-uid-profiles-update/
                      - listitem [ref=e118]:
                        - link "patch Update variables for profiles in a cluster template" [ref=e119] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-uid-profiles-variables-patch/
                      - listitem [ref=e120]:
                        - link "get Retrieve variables for a specific profile in a cluster template" [ref=e121] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-uid-profiles-profile-uid-variables-get/
                      - listitem [ref=e122]:
                        - link "get Returns the cluster reconcile document for a specific cluster launched from a template" [ref=e123] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-templates-uid-cluster-reconcile-cluster-uid-get/
                  - listitem [ref=e124]:
                    - generic [ref=e125]:
                      - link "Clustergroups" [ref=e126] [cursor=pointer]:
                        - /url: /api/v1/clustergroups/
                      - button "Toggle the collapsible sidebar category 'Clustergroups'" [ref=e127] [cursor=pointer]
                  - listitem [ref=e128]:
                    - generic [ref=e129]:
                      - link "Clusterprofiles" [ref=e130] [cursor=pointer]:
                        - /url: /api/v1/clusterprofiles/
                      - button "Toggle the collapsible sidebar category 'Clusterprofiles'" [ref=e131] [cursor=pointer]
                  - listitem [ref=e132]:
                    - generic [ref=e133]:
                      - link "Dashboard" [ref=e134] [cursor=pointer]:
                        - /url: /api/v1/dashboard/
                      - button "Toggle the collapsible sidebar category 'Dashboard'" [ref=e135] [cursor=pointer]
                  - listitem [ref=e136]:
                    - generic [ref=e137]:
                      - link "Datasinks" [ref=e138] [cursor=pointer]:
                        - /url: /api/v1/datasinks/
                      - button "Toggle the collapsible sidebar category 'Datasinks'" [ref=e139] [cursor=pointer]
                  - listitem [ref=e140]:
                    - generic [ref=e141]:
                      - link "Edgehosts" [ref=e142] [cursor=pointer]:
                        - /url: /api/v1/edgehosts/
                      - button "Toggle the collapsible sidebar category 'Edgehosts'" [ref=e143] [cursor=pointer]
                  - listitem [ref=e144]:
                    - generic [ref=e145]:
                      - link "Events" [ref=e146] [cursor=pointer]:
                        - /url: /api/v1/events/
                      - button "Toggle the collapsible sidebar category 'Events'" [ref=e147] [cursor=pointer]
                  - listitem [ref=e148]:
                    - generic [ref=e149]:
                      - link "Features" [ref=e150] [cursor=pointer]:
                        - /url: /api/v1/features/
                      - button "Toggle the collapsible sidebar category 'Features'" [ref=e151] [cursor=pointer]
                  - listitem [ref=e152]:
                    - generic [ref=e153]:
                      - link "Filters" [ref=e154] [cursor=pointer]:
                        - /url: /api/v1/filters/
                      - button "Toggle the collapsible sidebar category 'Filters'" [ref=e155] [cursor=pointer]
                  - listitem [ref=e156]:
                    - generic [ref=e157]:
                      - link "Grpc" [ref=e158] [cursor=pointer]:
                        - /url: /api/v1/grpc/
                      - button "Toggle the collapsible sidebar category 'Grpc'" [ref=e159] [cursor=pointer]
                  - listitem [ref=e160]:
                    - generic [ref=e161]:
                      - link "Health" [ref=e162] [cursor=pointer]:
                        - /url: /api/v1/health/
                      - button "Toggle the collapsible sidebar category 'Health'" [ref=e163] [cursor=pointer]
                  - listitem [ref=e164]:
                    - generic [ref=e165]:
                      - link "Metrics" [ref=e166] [cursor=pointer]:
                        - /url: /api/v1/metrics/
                      - button "Toggle the collapsible sidebar category 'Metrics'" [ref=e167] [cursor=pointer]
                  - listitem [ref=e168]:
                    - generic [ref=e169]:
                      - link "Notifications" [ref=e170] [cursor=pointer]:
                        - /url: /api/v1/notifications/
                      - button "Toggle the collapsible sidebar category 'Notifications'" [ref=e171] [cursor=pointer]
                  - listitem [ref=e172]:
                    - generic [ref=e173]:
                      - link "Overlords" [ref=e174] [cursor=pointer]:
                        - /url: /api/v1/overlords/
                      - button "Toggle the collapsible sidebar category 'Overlords'" [ref=e175] [cursor=pointer]
                  - listitem [ref=e176]:
                    - generic [ref=e177]:
                      - link "Packs" [ref=e178] [cursor=pointer]:
                        - /url: /api/v1/packs/
                      - button "Toggle the collapsible sidebar category 'Packs'" [ref=e179] [cursor=pointer]
                  - listitem [ref=e180]:
                    - generic [ref=e181]:
                      - link "Pcg" [ref=e182] [cursor=pointer]:
                        - /url: /api/v1/pcg/
                      - button "Toggle the collapsible sidebar category 'Pcg'" [ref=e183] [cursor=pointer]
                  - listitem [ref=e184]:
                    - generic [ref=e185]:
                      - link "Permissions" [ref=e186] [cursor=pointer]:
                        - /url: /api/v1/permissions/
                      - button "Toggle the collapsible sidebar category 'Permissions'" [ref=e187] [cursor=pointer]
                  - listitem [ref=e188]:
                    - generic [ref=e189]:
                      - link "Plans" [ref=e190] [cursor=pointer]:
                        - /url: /api/v1/plans/
                      - button "Toggle the collapsible sidebar category 'Plans'" [ref=e191] [cursor=pointer]
                  - listitem [ref=e192]:
                    - generic [ref=e193]:
                      - link "Projects" [ref=e194] [cursor=pointer]:
                        - /url: /api/v1/projects/
                      - button "Toggle the collapsible sidebar category 'Projects'" [ref=e195] [cursor=pointer]
                  - listitem [ref=e196]:
                    - generic [ref=e197]:
                      - link "Registries" [ref=e198] [cursor=pointer]:
                        - /url: /api/v1/registries/
                      - button "Toggle the collapsible sidebar category 'Registries'" [ref=e199] [cursor=pointer]
                  - listitem [ref=e200]:
                    - generic [ref=e201]:
                      - link "Roles" [ref=e202] [cursor=pointer]:
                        - /url: /api/v1/roles/
                      - button "Toggle the collapsible sidebar category 'Roles'" [ref=e203] [cursor=pointer]
                  - listitem [ref=e204]:
                    - generic [ref=e205]:
                      - link "Services" [ref=e206] [cursor=pointer]:
                        - /url: /api/v1/services/
                      - button "Toggle the collapsible sidebar category 'Services'" [ref=e207] [cursor=pointer]
                  - listitem [ref=e208]:
                    - generic [ref=e209]:
                      - link "Spc Policies" [ref=e210] [cursor=pointer]:
                        - /url: /api/v1/spc-policies/
                      - button "Toggle the collapsible sidebar category 'Spc Policies'" [ref=e211] [cursor=pointer]
                  - listitem [ref=e212]:
                    - generic [ref=e213]:
                      - link "Spectroclusters" [ref=e214] [cursor=pointer]:
                        - /url: /api/v1/spectroclusters/
                      - button "Toggle the collapsible sidebar category 'Spectroclusters'" [ref=e215] [cursor=pointer]
                  - listitem [ref=e216]:
                    - generic [ref=e217]:
                      - link "System" [ref=e218] [cursor=pointer]:
                        - /url: /api/v1/system/
                      - button "Toggle the collapsible sidebar category 'System'" [ref=e219] [cursor=pointer]
                  - listitem [ref=e220]:
                    - generic [ref=e221]:
                      - link "Teams" [ref=e222] [cursor=pointer]:
                        - /url: /api/v1/teams/
                      - button "Toggle the collapsible sidebar category 'Teams'" [ref=e223] [cursor=pointer]
                  - listitem [ref=e224]:
                    - generic [ref=e225]:
                      - link "Tenants" [ref=e226] [cursor=pointer]:
                        - /url: /api/v1/tenants/
                      - button "Toggle the collapsible sidebar category 'Tenants'" [ref=e227] [cursor=pointer]
                  - listitem [ref=e228]:
                    - generic [ref=e229]:
                      - link "Tunnel" [ref=e230] [cursor=pointer]:
                        - /url: /api/v1/tunnel/
                      - button "Toggle the collapsible sidebar category 'Tunnel'" [ref=e231] [cursor=pointer]
                  - listitem [ref=e232]:
                    - generic [ref=e233]:
                      - link "Users" [ref=e234] [cursor=pointer]:
                        - /url: /api/v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e235] [cursor=pointer]
                  - listitem [ref=e236]:
                    - generic [ref=e237]:
                      - link "Workspaces" [ref=e238] [cursor=pointer]:
                        - /url: /api/v1/workspaces/
                      - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e239] [cursor=pointer]
              - listitem [ref=e240]:
                - generic [ref=e241]:
                  - link "Edge Management API V1" [ref=e242] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e243] [cursor=pointer]
              - listitem [ref=e244]:
                - generic [ref=e245]:
                  - link "Artifact Studio API V2" [ref=e246] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e247] [cursor=pointer]
      - main [ref=e248]:
        - generic [ref=e252]:
          - article [ref=e253]:
            - navigation "Breadcrumbs" [ref=e254]:
              - list [ref=e255]:
                - listitem [ref=e256]:
                  - link "Home page" [ref=e257] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e260]:
                  - link "Palette API V1" [ref=e261] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                - listitem [ref=e262]:
                  - link "Cluster Templates" [ref=e263] [cursor=pointer]:
                    - /url: /api/v1/cluster-templates/
                - listitem [ref=e264]:
                  - generic [ref=e265]: Update the specified cluster template policies
            - generic [ref=e267]:
              - generic [ref=e268]:
                - heading "Update the specified cluster template policies" [level=1] [ref=e269]
                - generic [ref=e270]:
                  - generic [ref=e271]: PATCH
                  - heading "https://api.spectrocloud.com/v1/clusterTemplates/:uid/policies" [level=2] [ref=e272]
                - paragraph [ref=e274]: Update the specified cluster template policies
                - heading [level=2] [ref=e275]:
                  - text: Request
                  - link "Direct link to request" [ref=e276] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e277]:
                  - heading "Path Parameters" [level=3] [ref=e279] [cursor=pointer]
                  - list [ref=e282]:
                    - generic [ref=e283]:
                      - generic [ref=e284]:
                        - strong [ref=e285]: uid
                        - generic [ref=e286]: string
                        - generic [ref=e288]: required
                      - paragraph [ref=e289]: Cluster template uid
                - group [ref=e290]:
                  - heading "Header Parameters" [level=3] [ref=e292] [cursor=pointer]
                  - list [ref=e295]:
                    - generic [ref=e296]:
                      - generic [ref=e297]:
                        - strong [ref=e298]: ProjectUid
                        - generic [ref=e299]: string
                      - paragraph [ref=e300]: A project UID is required for project-scoped resources and should be omitted when targeting tenant-scoped resources
                - generic [ref=e301]:
                  - tablist [ref=e304]:
                    - tab "application/json" [selected] [ref=e305] [cursor=pointer]
                  - tabpanel [ref=e307]:
                    - generic [ref=e308]:
                      - tablist [ref=e310]:
                        - tab "Body" [selected] [ref=e311] [cursor=pointer]
                        - tab "Example (auto)" [ref=e313] [cursor=pointer]
                      - tabpanel [ref=e316]:
                        - group [ref=e317]:
                          - heading "Body" [level=3] [ref=e319] [cursor=pointer]
                          - list [ref=e322]:
                            - group [ref=e324]:
                              - generic "policies object[] required" [ref=e325] [cursor=pointer]:
                                - generic [ref=e326]:
                                  - strong [ref=e327]: policies
                                  - generic [ref=e328]: object[]
                                  - generic [ref=e330]: required
                - generic [ref=e331]:
                  - generic [ref=e332]:
                    - heading [level=2] [ref=e333]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e334] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e336]:
                      - tab "204" [selected] [ref=e337] [cursor=pointer]
                  - tabpanel [ref=e339]:
                    - paragraph [ref=e342]: The resource was updated successfully
              - generic [ref=e343]:
                - group [ref=e344]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e346]'
                - generic [ref=e347]:
                  - tablist [ref=e348]:
                    - tab "curl" [selected] [ref=e349] [cursor=pointer]
                    - tab "python" [ref=e351] [cursor=pointer]
                    - tab "go" [ref=e353] [cursor=pointer]
                    - tab "nodejs" [ref=e355] [cursor=pointer]
                    - tab "java" [ref=e357] [cursor=pointer]
                  - tabpanel [ref=e359]:
                    - generic [ref=e360]:
                      - tablist [ref=e361]:
                        - tab "CURL" [selected] [ref=e362] [cursor=pointer]
                      - tabpanel [ref=e364]:
                        - generic [ref=e366]:
                          - code [ref=e368]:
                            - generic [ref=e369]: curl -L -X PATCH 'https://api.spectrocloud.com/v1/clusterTemplates/:uid/policies' \
                            - generic [ref=e372]: "-H 'Content-Type: application/json' \\"
                            - generic [ref=e375]: "-H 'ApiKey: <ApiKey>' \\"
                            - generic [ref=e378]: "-d '{"
                            - generic [ref=e381]: "\"policies\": ["
                            - generic [ref=e384]: "{"
                            - generic [ref=e387]: "\"kind\": \"string\","
                            - generic [ref=e390]: "\"uid\": \"string\""
                            - generic [ref=e393]: "}"
                            - generic [ref=e396]: "]"
                            - generic [ref=e399]: "}'"
                          - generic [ref=e402]:
                            - button "Toggle word wrap" [ref=e403] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e406] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e412] [cursor=pointer]
          - navigation "Docs pages" [ref=e420]:
            - link "Previous « Update the specified cluster template metadata" [ref=e421] [cursor=pointer]:
              - /url: /api/v1/v-1-cluster-templates-uid-metadata-update/
              - generic [ref=e422]: Previous
              - generic [ref=e423]: « Update the specified cluster template metadata
            - link "Next Update the specified cluster template profiles »" [ref=e424] [cursor=pointer]:
              - /url: /api/v1/v-1-cluster-templates-uid-profiles-update/
              - generic [ref=e425]: Next
              - generic [ref=e426]: Update the specified cluster template profiles »
  - button [ref=e427] [cursor=pointer]:
    - generic [ref=e430]:
      - img "Project Logo" [ref=e431]
      - paragraph [ref=e432]: Ask AI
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