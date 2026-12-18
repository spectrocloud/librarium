# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-cluster-groups-validate-name/
- Location: visuals/screenshot.api.spec.ts:31:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  13297 pixels (ratio 0.02 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 13297 pixels (ratio 0.02 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 13297 pixels (ratio 0.02 of all image pixels) are different.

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
                      - link "Clustergroups" [expanded] [ref=e101] [cursor=pointer]:
                        - /url: /api/v1/clustergroups/
                      - button "Toggle the collapsible sidebar category 'Clustergroups'" [ref=e102] [cursor=pointer]
                    - list [ref=e103]:
                      - listitem [ref=e104]:
                        - link "post Create cluster groups" [ref=e105] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-create/
                      - listitem [ref=e106]:
                        - link "get Get cluster group developer credit usage by scope" [ref=e107] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-developer-credit-usage-get/
                      - listitem [ref=e108]:
                        - link "get Retrieves a list of cluster groups host cluster summary" [ref=e109] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-host-cluster-summary/
                      - listitem [ref=e110]:
                        - link "get Retrieves a list of cluster groups host cluster metadata" [ref=e111] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-host-cluster-metadata/
                      - listitem [ref=e112]:
                        - link "get Validates the cluster groups name" [ref=e113] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-validate-name/
                      - listitem [ref=e114]:
                        - link "del Deletes the specified cluster group" [ref=e115] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-uid-delete/
                      - listitem [ref=e116]:
                        - link "get Returns the specified cluster groups" [ref=e117] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-uid-get/
                      - listitem [ref=e118]:
                        - link "put Updates cluster reference and host cluster config" [ref=e119] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-uid-host-cluster-update/
                      - listitem [ref=e120]:
                        - link "put Updates the specified cluster groups meta" [ref=e121] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-uid-meta-update/
                      - listitem [ref=e122]:
                        - link "get Returns the specified clustergroup's profile packs resolved values" [ref=e123] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-uid-packs-resolved-values-get/
                      - listitem [ref=e124]:
                        - link "get Returns the associated profiles of a specified cluster group" [ref=e125] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-uid-profiles-get/
                      - listitem [ref=e126]:
                        - link "put Updates the specified cluster groups profiles" [ref=e127] [cursor=pointer]:
                          - /url: /api/v1/v-1-cluster-groups-uid-profiles-update/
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
                  - link "Clustergroups" [ref=e263] [cursor=pointer]:
                    - /url: /api/v1/clustergroups/
                - listitem [ref=e264]:
                  - generic [ref=e265]: Validates the cluster groups name
            - generic [ref=e267]:
              - generic [ref=e268]:
                - heading "Validates the cluster groups name" [level=1] [ref=e269]
                - generic [ref=e270]:
                  - generic [ref=e271]: GET
                  - heading "https://api.spectrocloud.com/v1/clustergroups/validate/name" [level=2] [ref=e272]
                - paragraph [ref=e274]: Validates the cluster groups name
                - heading [level=2] [ref=e275]:
                  - text: Request
                  - link "Direct link to request" [ref=e276] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e277]:
                  - heading "Query Parameters" [level=3] [ref=e279] [cursor=pointer]
                  - list [ref=e282]:
                    - generic [ref=e284]:
                      - strong [ref=e285]: name
                      - generic [ref=e286]: string
                      - generic [ref=e288]: required
                - group [ref=e289]:
                  - heading "Header Parameters" [level=3] [ref=e291] [cursor=pointer]
                  - list [ref=e294]:
                    - generic [ref=e295]:
                      - generic [ref=e296]:
                        - strong [ref=e297]: ProjectUid
                        - generic [ref=e298]: string
                      - paragraph [ref=e299]: A project UID is required for project-scoped resources and should be omitted when targeting tenant-scoped resources
                - generic [ref=e300]:
                  - generic [ref=e301]:
                    - heading [level=2] [ref=e302]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e303] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e305]:
                      - tab "204" [selected] [ref=e306] [cursor=pointer]
                  - tabpanel [ref=e308]:
                    - paragraph [ref=e311]: Ok response without content
                    - group [ref=e312]:
                      - strong [ref=e314] [cursor=pointer]: Response Headers
              - generic [ref=e315]:
                - group [ref=e316]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e318]'
                - generic [ref=e319]:
                  - tablist [ref=e320]:
                    - tab "curl" [selected] [ref=e321] [cursor=pointer]
                    - tab "python" [ref=e323] [cursor=pointer]
                    - tab "go" [ref=e325] [cursor=pointer]
                    - tab "nodejs" [ref=e327] [cursor=pointer]
                    - tab "java" [ref=e329] [cursor=pointer]
                  - tabpanel [ref=e331]:
                    - generic [ref=e332]:
                      - tablist [ref=e333]:
                        - tab "CURL" [selected] [ref=e334] [cursor=pointer]
                      - tabpanel [ref=e336]:
                        - generic [ref=e338]:
                          - code [ref=e340]:
                            - generic [ref=e341]: curl -L 'https://api.spectrocloud.com/v1/clustergroups/validate/name' \
                            - generic [ref=e344]: "-H 'ApiKey: <ApiKey>'"
                          - generic [ref=e347]:
                            - button "Toggle word wrap" [ref=e348] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e351] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e357] [cursor=pointer]
          - navigation "Docs pages" [ref=e365]:
            - link "Previous « Retrieves a list of cluster groups host cluster metadata" [ref=e366] [cursor=pointer]:
              - /url: /api/v1/v-1-cluster-groups-host-cluster-metadata/
              - generic [ref=e367]: Previous
              - generic [ref=e368]: « Retrieves a list of cluster groups host cluster metadata
            - link "Next Deletes the specified cluster group »" [ref=e369] [cursor=pointer]:
              - /url: /api/v1/v-1-cluster-groups-uid-delete/
              - generic [ref=e370]: Next
              - generic [ref=e371]: Deletes the specified cluster group »
  - button [ref=e372] [cursor=pointer]:
    - generic [ref=e375]:
      - img "Project Logo" [ref=e376]
      - paragraph [ref=e377]: Ask AI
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