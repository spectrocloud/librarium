# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/v1/v-1-api-keys-uid-update/
- Location: visuals/screenshot.api.spec.ts:31:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  Expected an image 1280px by 1085px, received 1280px by 1156px. 25649 pixels (ratio 0.02 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - Expected an image 1280px by 1085px, received 1280px by 1156px. 25649 pixels (ratio 0.02 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - Expected an image 1280px by 1085px, received 1280px by 1156px. 25649 pixels (ratio 0.02 of all image pixels) are different.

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
                      - link "Api Keys" [expanded] [ref=e65] [cursor=pointer]:
                        - /url: /api/v1/api-keys/
                      - button "Toggle the collapsible sidebar category 'Api Keys'" [ref=e66] [cursor=pointer]
                    - list [ref=e67]:
                      - listitem [ref=e68]:
                        - link "get Retrieves a list of API keys" [ref=e69] [cursor=pointer]:
                          - /url: /api/v1/v-1-api-keys-list/
                      - listitem [ref=e70]:
                        - link "post Create an API key" [ref=e71] [cursor=pointer]:
                          - /url: /api/v1/v-1-api-keys-create/
                      - listitem [ref=e72]:
                        - link "del Deletes the specified API key" [ref=e73] [cursor=pointer]:
                          - /url: /api/v1/v-1-api-keys-uid-delete/
                      - listitem [ref=e74]:
                        - link "get Returns the specified API key" [ref=e75] [cursor=pointer]:
                          - /url: /api/v1/v-1-api-keys-uid-get/
                      - listitem [ref=e76]:
                        - link "patch Activate or de-active the specified API key" [ref=e77] [cursor=pointer]:
                          - /url: /api/v1/v-1-api-keys-uid-active-state/
                      - listitem [ref=e78]:
                        - link "put Update the specified API key" [ref=e79] [cursor=pointer]:
                          - /url: /api/v1/v-1-api-keys-uid-update/
                      - listitem [ref=e80]:
                        - link "put Revoke or re-activate the API key access" [ref=e81] [cursor=pointer]:
                          - /url: /api/v1/v-1-api-keys-uid-state/
                  - listitem [ref=e82]:
                    - generic [ref=e83]:
                      - link "App Deployments" [ref=e84] [cursor=pointer]:
                        - /url: /api/v1/app-deployments/
                      - button "Toggle the collapsible sidebar category 'App Deployments'" [ref=e85] [cursor=pointer]
                  - listitem [ref=e86]:
                    - generic [ref=e87]:
                      - link "App Profiles" [ref=e88] [cursor=pointer]:
                        - /url: /api/v1/app-profiles/
                      - button "Toggle the collapsible sidebar category 'App Profiles'" [ref=e89] [cursor=pointer]
                  - listitem [ref=e90]:
                    - generic [ref=e91]:
                      - link "Audits" [ref=e92] [cursor=pointer]:
                        - /url: /api/v1/audits/
                      - button "Toggle the collapsible sidebar category 'Audits'" [ref=e93] [cursor=pointer]
                  - listitem [ref=e94]:
                    - generic [ref=e95]:
                      - link "Auth" [ref=e96] [cursor=pointer]:
                        - /url: /api/v1/auth/
                      - button "Toggle the collapsible sidebar category 'Auth'" [ref=e97] [cursor=pointer]
                  - listitem [ref=e98]:
                    - generic [ref=e99]:
                      - link "Cloudaccounts" [ref=e100] [cursor=pointer]:
                        - /url: /api/v1/cloudaccounts/
                      - button "Toggle the collapsible sidebar category 'Cloudaccounts'" [ref=e101] [cursor=pointer]
                  - listitem [ref=e102]:
                    - generic [ref=e103]:
                      - link "Cloudconfigs" [ref=e104] [cursor=pointer]:
                        - /url: /api/v1/cloudconfigs/
                      - button "Toggle the collapsible sidebar category 'Cloudconfigs'" [ref=e105] [cursor=pointer]
                  - listitem [ref=e106]:
                    - generic [ref=e107]:
                      - link "Clouds" [ref=e108] [cursor=pointer]:
                        - /url: /api/v1/clouds/
                      - button "Toggle the collapsible sidebar category 'Clouds'" [ref=e109] [cursor=pointer]
                  - listitem [ref=e110]:
                    - generic [ref=e111]:
                      - link "Cluster Templates" [ref=e112] [cursor=pointer]:
                        - /url: /api/v1/cluster-templates/
                      - button "Toggle the collapsible sidebar category 'Cluster Templates'" [ref=e113] [cursor=pointer]
                  - listitem [ref=e114]:
                    - generic [ref=e115]:
                      - link "Clustergroups" [ref=e116] [cursor=pointer]:
                        - /url: /api/v1/clustergroups/
                      - button "Toggle the collapsible sidebar category 'Clustergroups'" [ref=e117] [cursor=pointer]
                  - listitem [ref=e118]:
                    - generic [ref=e119]:
                      - link "Clusterprofiles" [ref=e120] [cursor=pointer]:
                        - /url: /api/v1/clusterprofiles/
                      - button "Toggle the collapsible sidebar category 'Clusterprofiles'" [ref=e121] [cursor=pointer]
                  - listitem [ref=e122]:
                    - generic [ref=e123]:
                      - link "Dashboard" [ref=e124] [cursor=pointer]:
                        - /url: /api/v1/dashboard/
                      - button "Toggle the collapsible sidebar category 'Dashboard'" [ref=e125] [cursor=pointer]
                  - listitem [ref=e126]:
                    - generic [ref=e127]:
                      - link "Datasinks" [ref=e128] [cursor=pointer]:
                        - /url: /api/v1/datasinks/
                      - button "Toggle the collapsible sidebar category 'Datasinks'" [ref=e129] [cursor=pointer]
                  - listitem [ref=e130]:
                    - generic [ref=e131]:
                      - link "Edgehosts" [ref=e132] [cursor=pointer]:
                        - /url: /api/v1/edgehosts/
                      - button "Toggle the collapsible sidebar category 'Edgehosts'" [ref=e133] [cursor=pointer]
                  - listitem [ref=e134]:
                    - generic [ref=e135]:
                      - link "Events" [ref=e136] [cursor=pointer]:
                        - /url: /api/v1/events/
                      - button "Toggle the collapsible sidebar category 'Events'" [ref=e137] [cursor=pointer]
                  - listitem [ref=e138]:
                    - generic [ref=e139]:
                      - link "Features" [ref=e140] [cursor=pointer]:
                        - /url: /api/v1/features/
                      - button "Toggle the collapsible sidebar category 'Features'" [ref=e141] [cursor=pointer]
                  - listitem [ref=e142]:
                    - generic [ref=e143]:
                      - link "Filters" [ref=e144] [cursor=pointer]:
                        - /url: /api/v1/filters/
                      - button "Toggle the collapsible sidebar category 'Filters'" [ref=e145] [cursor=pointer]
                  - listitem [ref=e146]:
                    - generic [ref=e147]:
                      - link "Grpc" [ref=e148] [cursor=pointer]:
                        - /url: /api/v1/grpc/
                      - button "Toggle the collapsible sidebar category 'Grpc'" [ref=e149] [cursor=pointer]
                  - listitem [ref=e150]:
                    - generic [ref=e151]:
                      - link "Health" [ref=e152] [cursor=pointer]:
                        - /url: /api/v1/health/
                      - button "Toggle the collapsible sidebar category 'Health'" [ref=e153] [cursor=pointer]
                  - listitem [ref=e154]:
                    - generic [ref=e155]:
                      - link "Metrics" [ref=e156] [cursor=pointer]:
                        - /url: /api/v1/metrics/
                      - button "Toggle the collapsible sidebar category 'Metrics'" [ref=e157] [cursor=pointer]
                  - listitem [ref=e158]:
                    - generic [ref=e159]:
                      - link "Notifications" [ref=e160] [cursor=pointer]:
                        - /url: /api/v1/notifications/
                      - button "Toggle the collapsible sidebar category 'Notifications'" [ref=e161] [cursor=pointer]
                  - listitem [ref=e162]:
                    - generic [ref=e163]:
                      - link "Overlords" [ref=e164] [cursor=pointer]:
                        - /url: /api/v1/overlords/
                      - button "Toggle the collapsible sidebar category 'Overlords'" [ref=e165] [cursor=pointer]
                  - listitem [ref=e166]:
                    - generic [ref=e167]:
                      - link "Packs" [ref=e168] [cursor=pointer]:
                        - /url: /api/v1/packs/
                      - button "Toggle the collapsible sidebar category 'Packs'" [ref=e169] [cursor=pointer]
                  - listitem [ref=e170]:
                    - generic [ref=e171]:
                      - link "Pcg" [ref=e172] [cursor=pointer]:
                        - /url: /api/v1/pcg/
                      - button "Toggle the collapsible sidebar category 'Pcg'" [ref=e173] [cursor=pointer]
                  - listitem [ref=e174]:
                    - generic [ref=e175]:
                      - link "Permissions" [ref=e176] [cursor=pointer]:
                        - /url: /api/v1/permissions/
                      - button "Toggle the collapsible sidebar category 'Permissions'" [ref=e177] [cursor=pointer]
                  - listitem [ref=e178]:
                    - generic [ref=e179]:
                      - link "Plans" [ref=e180] [cursor=pointer]:
                        - /url: /api/v1/plans/
                      - button "Toggle the collapsible sidebar category 'Plans'" [ref=e181] [cursor=pointer]
                  - listitem [ref=e182]:
                    - generic [ref=e183]:
                      - link "Projects" [ref=e184] [cursor=pointer]:
                        - /url: /api/v1/projects/
                      - button "Toggle the collapsible sidebar category 'Projects'" [ref=e185] [cursor=pointer]
                  - listitem [ref=e186]:
                    - generic [ref=e187]:
                      - link "Registries" [ref=e188] [cursor=pointer]:
                        - /url: /api/v1/registries/
                      - button "Toggle the collapsible sidebar category 'Registries'" [ref=e189] [cursor=pointer]
                  - listitem [ref=e190]:
                    - generic [ref=e191]:
                      - link "Roles" [ref=e192] [cursor=pointer]:
                        - /url: /api/v1/roles/
                      - button "Toggle the collapsible sidebar category 'Roles'" [ref=e193] [cursor=pointer]
                  - listitem [ref=e194]:
                    - generic [ref=e195]:
                      - link "Services" [ref=e196] [cursor=pointer]:
                        - /url: /api/v1/services/
                      - button "Toggle the collapsible sidebar category 'Services'" [ref=e197] [cursor=pointer]
                  - listitem [ref=e198]:
                    - generic [ref=e199]:
                      - link "Spc Policies" [ref=e200] [cursor=pointer]:
                        - /url: /api/v1/spc-policies/
                      - button "Toggle the collapsible sidebar category 'Spc Policies'" [ref=e201] [cursor=pointer]
                  - listitem [ref=e202]:
                    - generic [ref=e203]:
                      - link "Spectroclusters" [ref=e204] [cursor=pointer]:
                        - /url: /api/v1/spectroclusters/
                      - button "Toggle the collapsible sidebar category 'Spectroclusters'" [ref=e205] [cursor=pointer]
                  - listitem [ref=e206]:
                    - generic [ref=e207]:
                      - link "System" [ref=e208] [cursor=pointer]:
                        - /url: /api/v1/system/
                      - button "Toggle the collapsible sidebar category 'System'" [ref=e209] [cursor=pointer]
                  - listitem [ref=e210]:
                    - generic [ref=e211]:
                      - link "Teams" [ref=e212] [cursor=pointer]:
                        - /url: /api/v1/teams/
                      - button "Toggle the collapsible sidebar category 'Teams'" [ref=e213] [cursor=pointer]
                  - listitem [ref=e214]:
                    - generic [ref=e215]:
                      - link "Tenants" [ref=e216] [cursor=pointer]:
                        - /url: /api/v1/tenants/
                      - button "Toggle the collapsible sidebar category 'Tenants'" [ref=e217] [cursor=pointer]
                  - listitem [ref=e218]:
                    - generic [ref=e219]:
                      - link "Tunnel" [ref=e220] [cursor=pointer]:
                        - /url: /api/v1/tunnel/
                      - button "Toggle the collapsible sidebar category 'Tunnel'" [ref=e221] [cursor=pointer]
                  - listitem [ref=e222]:
                    - generic [ref=e223]:
                      - link "Users" [ref=e224] [cursor=pointer]:
                        - /url: /api/v1/users/
                      - button "Toggle the collapsible sidebar category 'Users'" [ref=e225] [cursor=pointer]
                  - listitem [ref=e226]:
                    - generic [ref=e227]:
                      - link "Workspaces" [ref=e228] [cursor=pointer]:
                        - /url: /api/v1/workspaces/
                      - button "Toggle the collapsible sidebar category 'Workspaces'" [ref=e229] [cursor=pointer]
              - listitem [ref=e230]:
                - generic [ref=e231]:
                  - link "Edge Management API V1" [ref=e232] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e233] [cursor=pointer]
              - listitem [ref=e234]:
                - generic [ref=e235]:
                  - link "Artifact Studio API V2" [ref=e236] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e237] [cursor=pointer]
      - main [ref=e238]:
        - generic [ref=e242]:
          - article [ref=e243]:
            - navigation "Breadcrumbs" [ref=e244]:
              - list [ref=e245]:
                - listitem [ref=e246]:
                  - link "Home page" [ref=e247] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e250]:
                  - link "Palette API V1" [ref=e251] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                - listitem [ref=e252]:
                  - link "Api Keys" [ref=e253] [cursor=pointer]:
                    - /url: /api/v1/api-keys/
                - listitem [ref=e254]:
                  - generic [ref=e255]: Update the specified API key
            - generic [ref=e257]:
              - generic [ref=e258]:
                - heading "Update the specified API key" [level=1] [ref=e259]
                - generic [ref=e260]:
                  - generic [ref=e261]: PUT
                  - heading "https://api.spectrocloud.com/v1/apiKeys/:uid" [level=2] [ref=e262]
                - paragraph [ref=e264]: Update the specified API key
                - heading [level=2] [ref=e265]:
                  - text: Request
                  - link "Direct link to request" [ref=e266] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e267]:
                  - heading "Path Parameters" [level=3] [ref=e269] [cursor=pointer]
                  - list [ref=e272]:
                    - generic [ref=e273]:
                      - generic [ref=e274]:
                        - strong [ref=e275]: uid
                        - generic [ref=e276]: string
                        - generic [ref=e278]: required
                      - paragraph [ref=e279]: Specify API key uid
                - generic [ref=e280]:
                  - tablist [ref=e283]:
                    - tab "application/json" [selected] [ref=e284] [cursor=pointer]
                  - tabpanel [ref=e286]:
                    - generic [ref=e287]:
                      - tablist [ref=e289]:
                        - tab "Body" [selected] [ref=e290] [cursor=pointer]
                        - tab "Example (auto)" [ref=e292] [cursor=pointer]
                      - tabpanel [ref=e295]:
                        - group [ref=e296]:
                          - heading "Body" [level=3] [ref=e298] [cursor=pointer]
                          - list [ref=e301]:
                            - group [ref=e303]:
                              - generic "metadata object" [ref=e304] [cursor=pointer]:
                                - generic [ref=e305]:
                                  - strong [ref=e306]: metadata
                                  - generic [ref=e307]: object
                            - group [ref=e309]:
                              - strong [ref=e312] [cursor=pointer]: spec
                - generic [ref=e313]:
                  - generic [ref=e314]:
                    - heading [level=2] [ref=e315]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e316] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - tablist [ref=e318]:
                      - tab "204" [selected] [ref=e319] [cursor=pointer]
                  - tabpanel [ref=e321]:
                    - paragraph [ref=e324]: The resource was updated successfully
              - generic [ref=e325]:
                - group [ref=e326]:
                  - 'heading "Authorization: ApiKey" [level=4] [ref=e328]'
                - generic [ref=e329]:
                  - tablist [ref=e330]:
                    - tab "curl" [selected] [ref=e331] [cursor=pointer]
                    - tab "python" [ref=e333] [cursor=pointer]
                    - tab "go" [ref=e335] [cursor=pointer]
                    - tab "nodejs" [ref=e337] [cursor=pointer]
                    - tab "java" [ref=e339] [cursor=pointer]
                  - tabpanel [ref=e341]:
                    - generic [ref=e342]:
                      - tablist [ref=e343]:
                        - tab "CURL" [selected] [ref=e344] [cursor=pointer]
                      - tabpanel [ref=e346]:
                        - generic [ref=e348]:
                          - code [ref=e350]:
                            - generic [ref=e351]: curl -L -X PUT 'https://api.spectrocloud.com/v1/apiKeys/:uid' \
                            - generic [ref=e354]: "-H 'Content-Type: application/json' \\"
                            - generic [ref=e357]: "-H 'ApiKey: <ApiKey>' \\"
                            - generic [ref=e360]: "-d '{"
                            - generic [ref=e363]: "\"metadata\": {"
                            - generic [ref=e366]: "\"annotations\": {},"
                            - generic [ref=e369]: "\"creationTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e372]: "\"deletionTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e375]: "\"labels\": {},"
                            - generic [ref=e378]: "\"lastModifiedTimestamp\": \"2024-07-29T15:51:28.071Z\","
                            - generic [ref=e381]: "\"name\": \"string\","
                            - generic [ref=e384]: "\"uid\": \"string\""
                            - generic [ref=e387]: "},"
                            - generic [ref=e390]: "\"spec\": {"
                            - generic [ref=e393]: "\"expiry\": \"2024-07-29T15:51:28.071Z\""
                            - generic [ref=e396]: "}"
                            - generic [ref=e399]: "}'"
                          - generic [ref=e402]:
                            - button "Toggle word wrap" [ref=e403] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e406] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e412] [cursor=pointer]
          - navigation "Docs pages" [ref=e420]:
            - link "Previous « Activate or de-active the specified API key" [ref=e421] [cursor=pointer]:
              - /url: /api/v1/v-1-api-keys-uid-active-state/
              - generic [ref=e422]: Previous
              - generic [ref=e423]: « Activate or de-active the specified API key
            - link "Next Revoke or re-activate the API key access »" [ref=e424] [cursor=pointer]:
              - /url: /api/v1/v-1-api-keys-uid-state/
              - generic [ref=e425]: Next
              - generic [ref=e426]: Revoke or re-activate the API key access »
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