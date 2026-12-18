# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-spc-policies-maintenance-uid-get/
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
                      - link "Spc Policies" [expanded] [ref=e185] [cursor=pointer]:
                        - /url: /api/v1/spc-policies/
                      - button "Toggle the collapsible sidebar category 'Spc Policies'" [ref=e186] [cursor=pointer]
                    - list [ref=e187]:
                      - listitem [ref=e188]:
                        - link "post Create a new maintenance policy" [ref=e189] [cursor=pointer]:
                          - /url: /api/v1/v-1-spc-policies-maintenance-create/
                      - listitem [ref=e190]:
                        - link "get Returns the specified maintenance policy" [ref=e191] [cursor=pointer]:
                          - /url: /api/v1/v-1-spc-policies-maintenance-uid-get/
                      - listitem [ref=e192]:
                        - link "put Updates the specified maintenance policy" [ref=e193] [cursor=pointer]:
                          - /url: /api/v1/v-1-spc-policies-maintenance-uid-update/
                      - listitem [ref=e194]:
                        - link "get Retrieves a list of spc policy tags" [ref=e195] [cursor=pointer]:
                          - /url: /api/v1/v-1-spc-policies-tags-get/
                      - listitem [ref=e196]:
                        - link "get Validates the spc policy name" [ref=e197] [cursor=pointer]:
                          - /url: /api/v1/v-1-spc-policies-validate-name/
                      - listitem [ref=e198]:
                        - link "del Delete a policy by uid" [ref=e199] [cursor=pointer]:
                          - /url: /api/v1/v-1-spc-policies-uid-delete/
                  - listitem [ref=e200]:
                    - generic [ref=e201]:
                      - link "Spectroclusters" [ref=e202] [cursor=pointer]:
                        - /url: /api/v1/spectroclusters/
                      - button "Toggle the collapsible sidebar category 'Spectroclusters'" [ref=e203] [cursor=pointer]
                  - listitem [ref=e204]:
                    - generic [ref=e205]:
                      - link "System" [ref=e206] [cursor=pointer]:
                        - /url: /api/v1/system/
                      - button "Toggle the collapsible sidebar category 'System'" [ref=e207] [cursor=pointer]
                  - listitem [ref=e208]:
                    - generic [ref=e209]:
                      - link "Teams" [ref=e210] [cursor=pointer]:
                        - /url: /api/v1/teams/
                      - button "Toggle the collapsible sidebar category 'Teams'" [ref=e211] [cursor=pointer]
                  - listitem [ref=e212]:
                    - generic [ref=e213]:
                      - link "Tenants" [ref=e214] [cursor=pointer]:
                        - /url: /api/v1/tenants/
                      - button "Toggle the collapsible sidebar category 'Tenants'" [ref=e215] [cursor=pointer]
                  - listitem [ref=e216]:
                    - generic [ref=e217]:
                      - link "Tunnel" [ref=e218] [cursor=pointer]:
                        - /url: /api/v1/tunnel/
                      - button "Toggle the collapsible sidebar category 'Tunnel'" [ref=e219] [cursor=pointer]
                  - listitem [ref=e220]:
                    - generic [ref=e221]:
                      - link "Users" [ref=e222] [cursor=pointer]:
                        - /url: /api/v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e223] [cursor=pointer]
                  - listitem [ref=e224]:
                    - generic [ref=e225]:
                      - link "Workspaces" [ref=e226] [cursor=pointer]:
                        - /url: /api/v1/workspaces/
                      - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e227] [cursor=pointer]
              - listitem [ref=e228]:
                - generic [ref=e229]:
                  - link "Edge Management API V1" [ref=e230] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e231] [cursor=pointer]
              - listitem [ref=e232]:
                - generic [ref=e233]:
                  - link "Artifact Studio API V2" [ref=e234] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e235] [cursor=pointer]
      - main [ref=e236]:
        - generic [ref=e240]:
          - article [ref=e241]:
            - navigation "Breadcrumbs" [ref=e242]:
              - list [ref=e243]:
                - listitem [ref=e244]:
                  - link "Home page" [ref=e245] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e248]:
                  - link "Palette API V1" [ref=e249] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                - listitem [ref=e250]:
                  - link "Spc Policies" [ref=e251] [cursor=pointer]:
                    - /url: /api/v1/spc-policies/
                - listitem [ref=e252]:
                  - generic [ref=e253]: Returns the specified maintenance policy
            - generic [ref=e255]:
              - generic [ref=e256]:
                - heading "Returns the specified maintenance policy" [level=1] [ref=e257]
                - generic [ref=e258]:
                  - generic [ref=e259]: GET
                  - heading "https://api.spectrocloud.com/v1/spcPolicies/maintenance/:uid" [level=2] [ref=e260]
                - paragraph [ref=e262]: Returns the specified maintenance policy
                - heading [level=2] [ref=e263]:
                  - text: Request
                  - link "Direct link to request" [ref=e264] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e265]:
                  - heading "Path Parameters" [level=3] [ref=e267] [cursor=pointer]
                  - list [ref=e270]:
                    - generic [ref=e271]:
                      - generic [ref=e272]:
                        - strong [ref=e273]: uid
                        - generic [ref=e274]: string
                        - generic [ref=e276]: required
                      - paragraph [ref=e277]: Policy uid
                - group [ref=e278]:
                  - heading "Header Parameters" [level=3] [ref=e280] [cursor=pointer]
                  - list [ref=e283]:
                    - generic [ref=e284]:
                      - generic [ref=e285]:
                        - strong [ref=e286]: ProjectUid
                        - generic [ref=e287]: string
                      - paragraph [ref=e288]: A project UID is required for project-scoped resources and should be omitted when targeting tenant-scoped resources
                - generic [ref=e289]:
                  - generic [ref=e290]:
                    - heading [level=2] [ref=e291]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e292] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e294]:
                      - tab "200" [selected] [ref=e295] [cursor=pointer]
                  - tabpanel [ref=e297]:
                    - paragraph [ref=e300]: OK
                    - generic [ref=e301]:
                      - tablist [ref=e304]:
                        - tab "application/json" [selected] [ref=e305] [cursor=pointer]
                      - tabpanel [ref=e307]:
                        - generic [ref=e308]:
                          - tablist [ref=e310]:
                            - tab "Schema" [selected] [ref=e311] [cursor=pointer]
                            - tab "Example (auto)" [ref=e313] [cursor=pointer]
                          - tabpanel [ref=e316]:
                            - group [ref=e317]:
                              - strong [ref=e319] [cursor=pointer]: Schema
                              - list [ref=e322]:
                                - group [ref=e324]:
                                  - generic "metadata object" [ref=e325] [cursor=pointer]:
                                    - generic [ref=e326]:
                                      - strong [ref=e327]: metadata
                                      - generic [ref=e328]: object
                                - group [ref=e330]:
                                  - generic "spec object" [ref=e331] [cursor=pointer]:
                                    - generic [ref=e332]:
                                      - strong [ref=e333]: spec
                                      - generic [ref=e334]: object
              - generic [ref=e335]:
                - group [ref=e336]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e338]'
                - generic [ref=e339]:
                  - tablist [ref=e340]:
                    - tab "curl" [selected] [ref=e341] [cursor=pointer]
                    - tab "python" [ref=e343] [cursor=pointer]
                    - tab "go" [ref=e345] [cursor=pointer]
                    - tab "nodejs" [ref=e347] [cursor=pointer]
                    - tab "java" [ref=e349] [cursor=pointer]
                  - tabpanel [ref=e351]:
                    - generic [ref=e352]:
                      - tablist [ref=e353]:
                        - tab "CURL" [selected] [ref=e354] [cursor=pointer]
                      - tabpanel [ref=e356]:
                        - generic [ref=e358]:
                          - code [ref=e360]:
                            - generic [ref=e361]: curl -L 'https://api.spectrocloud.com/v1/spcPolicies/maintenance/:uid' \
                            - generic [ref=e364]: "-H 'Accept: application/json' \\"
                            - generic [ref=e367]: "-H 'ApiKey: <ApiKey>'"
                          - generic [ref=e370]:
                            - button "Toggle word wrap" [ref=e371] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e374] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e380] [cursor=pointer]
          - navigation "Docs pages" [ref=e388]:
            - link "Previous « Create a new maintenance policy" [ref=e389] [cursor=pointer]:
              - /url: /api/v1/v-1-spc-policies-maintenance-create/
              - generic [ref=e390]: Previous
              - generic [ref=e391]: « Create a new maintenance policy
            - link "Next Updates the specified maintenance policy »" [ref=e392] [cursor=pointer]:
              - /url: /api/v1/v-1-spc-policies-maintenance-uid-update/
              - generic [ref=e393]: Next
              - generic [ref=e394]: Updates the specified maintenance policy »
  - button [ref=e395] [cursor=pointer]:
    - generic [ref=e398]:
      - img "Project Logo" [ref=e399]
      - paragraph [ref=e400]: Ask AI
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