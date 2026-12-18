# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.api.spec.ts >> API docs screenshots >> pathname /api/artifact-studio-v2/get-profile-bundle/
- Location: visuals/screenshot.api.spec.ts:31:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  14131 pixels (ratio 0.01 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 14131 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 14131 pixels (ratio 0.01 of all image pixels) are different.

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
                  - link "Palette API V1" [ref=e54] [cursor=pointer]:
                    - /url: /api/category/palette-api-v1/
                  - button "Toggle the collapsible sidebar category 'Palette API V1'" [ref=e55] [cursor=pointer]
              - listitem [ref=e56]:
                - generic [ref=e57]:
                  - link "Edge Management API V1" [ref=e58] [cursor=pointer]:
                    - /url: /api/category/edge-management-api-v1/
                  - button "Toggle the collapsible sidebar category 'Edge Management API V1'" [ref=e59] [cursor=pointer]
              - listitem [ref=e60]:
                - generic [ref=e61]:
                  - link "Artifact Studio API V2" [expanded] [ref=e62] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                  - button "Toggle the collapsible sidebar category 'Artifact Studio API V2'" [ref=e63] [cursor=pointer]
                - list [ref=e64]:
                  - listitem [ref=e65]:
                    - link "Download Examples" [ref=e66] [cursor=pointer]:
                      - /url: /api/artifact-studio-v2/download-examples/
                  - listitem [ref=e67]:
                    - link "Introduction" [ref=e68] [cursor=pointer]:
                      - /url: /api/artifact-studio-v2/artifact-studio-api/
                  - listitem [ref=e69]:
                    - generic [ref=e70]:
                      - link "Catalog" [ref=e71] [cursor=pointer]:
                        - /url: /api/artifact-studio-v2/catalog/
                      - button "Toggle the collapsible sidebar category 'Catalog'" [ref=e72] [cursor=pointer]
                  - listitem [ref=e73]:
                    - generic [ref=e74]:
                      - link "Downloads" [ref=e75] [cursor=pointer]:
                        - /url: /api/artifact-studio-v2/downloads/
                      - button "Toggle the collapsible sidebar category 'Downloads'" [ref=e76] [cursor=pointer]
                  - listitem [ref=e77]:
                    - generic [ref=e78]:
                      - link "Profile bundles" [expanded] [ref=e79] [cursor=pointer]:
                        - /url: /api/artifact-studio-v2/profile-bundles/
                      - button "Toggle the collapsible sidebar category 'Profile bundles'" [ref=e80] [cursor=pointer]
                    - list [ref=e81]:
                      - listitem [ref=e82]:
                        - link "get List profile bundles" [ref=e83] [cursor=pointer]:
                          - /url: /api/artifact-studio-v2/list-profile-bundles/
                      - listitem [ref=e84]:
                        - link "post Create a profile bundle" [ref=e85] [cursor=pointer]:
                          - /url: /api/artifact-studio-v2/create-profile-bundle/
                      - listitem [ref=e86]:
                        - link "del Delete a profile bundle" [ref=e87] [cursor=pointer]:
                          - /url: /api/artifact-studio-v2/delete-profile-bundle/
                      - listitem [ref=e88]:
                        - link "get Get a profile bundle" [ref=e89] [cursor=pointer]:
                          - /url: /api/artifact-studio-v2/get-profile-bundle/
                      - listitem [ref=e90]:
                        - link "patch Update a profile bundle" [ref=e91] [cursor=pointer]:
                          - /url: /api/artifact-studio-v2/update-profile-bundle/
                  - listitem [ref=e92]:
                    - generic [ref=e93]:
                      - link "Current user" [ref=e94] [cursor=pointer]:
                        - /url: /api/artifact-studio-v2/current-user/
                      - button "Toggle the collapsible sidebar category 'Current user'" [ref=e95] [cursor=pointer]
      - main [ref=e96]:
        - generic [ref=e100]:
          - article [ref=e101]:
            - navigation "Breadcrumbs" [ref=e102]:
              - list [ref=e103]:
                - listitem [ref=e104]:
                  - link "Home page" [ref=e105] [cursor=pointer]:
                    - /url: /
                - listitem [ref=e108]:
                  - link "Artifact Studio API V2" [ref=e109] [cursor=pointer]:
                    - /url: /api/category/artifact-studio-api-v2/
                - listitem [ref=e110]:
                  - link "Profile bundles" [ref=e111] [cursor=pointer]:
                    - /url: /api/artifact-studio-v2/profile-bundles/
                - listitem [ref=e112]:
                  - generic [ref=e113]: Get a profile bundle
            - generic [ref=e115]:
              - generic [ref=e116]:
                - heading "Get a profile bundle" [level=1] [ref=e117]
                - generic [ref=e118]:
                  - generic [ref=e119]: GET
                  - heading "https://artifact-studio.spectrocloud.com/v2/profile-bundles/:id" [level=2] [ref=e120]
                - paragraph [ref=e122]: Returns one of your profile bundles by id. Requires a token; an API access key acts as the user who owns it (for an organization key, the user who created it).
                - heading [level=2] [ref=e123]:
                  - text: Request
                  - link "Direct link to request" [ref=e124] [cursor=pointer]:
                    - /url: "#request"
                    - text: "#"
                - group [ref=e125]:
                  - heading "Path Parameters" [level=3] [ref=e127] [cursor=pointer]
                  - list [ref=e130]:
                    - generic [ref=e131]:
                      - generic [ref=e132]:
                        - strong [ref=e133]: id
                        - generic [ref=e134]: string
                        - generic [ref=e136]: required
                      - paragraph [ref=e137]: Profile bundle id (the id field returned when the bundle is created or listed)
                - generic [ref=e138]:
                  - generic [ref=e139]:
                    - heading [level=2] [ref=e140]:
                      - text: Responses
                      - link "Direct link to Responses" [ref=e141] [cursor=pointer]:
                        - /url: "#responses"
                        - text: "#"
                    - generic [ref=e142]:
                      - button [ref=e143]
                      - tablist [ref=e144]:
                        - tab "200" [selected] [ref=e145] [cursor=pointer]
                        - tab "400" [ref=e146] [cursor=pointer]
                        - tab "401" [ref=e147] [cursor=pointer]
                        - tab "404" [ref=e148] [cursor=pointer]
                        - tab "500" [ref=e149] [cursor=pointer]
                      - button [ref=e150]
                  - tabpanel [ref=e152]:
                    - paragraph [ref=e155]: Profile bundle
                    - group [ref=e156]:
                      - strong [ref=e158] [cursor=pointer]: Response Headers
                    - generic [ref=e159]:
                      - tablist [ref=e162]:
                        - tab "application/json" [selected] [ref=e163] [cursor=pointer]
                      - tabpanel [ref=e165]:
                        - generic [ref=e166]:
                          - tablist [ref=e168]:
                            - tab "Schema" [selected] [ref=e169] [cursor=pointer]
                            - tab "Example (auto)" [ref=e171] [cursor=pointer]
                          - tabpanel [ref=e174]:
                            - group [ref=e175]:
                              - strong [ref=e177] [cursor=pointer]: Schema
                              - list [ref=e180]:
                                - generic [ref=e183]:
                                  - strong [ref=e184]: created_at
                                  - generic [ref=e185]: string
                                - generic [ref=e188]:
                                  - strong [ref=e189]: id
                                  - generic [ref=e190]: string
                                - generic [ref=e193]:
                                  - strong [ref=e194]: name
                                  - generic [ref=e195]: string
                                - generic [ref=e197]:
                                  - generic [ref=e198]:
                                    - strong [ref=e199]: org_id
                                    - generic [ref=e200]: string
                                  - paragraph [ref=e202]: OrgID is the caller's active org at create time (optional when the user has none).
                                - generic [ref=e205]:
                                  - strong [ref=e206]: pack_count
                                  - generic [ref=e207]: integer
                                - generic [ref=e210]:
                                  - strong [ref=e211]: pack_size
                                  - generic [ref=e212]: integer
                                - group [ref=e214]:
                                  - generic "payload object" [ref=e215] [cursor=pointer]:
                                    - generic [ref=e216]:
                                      - strong [ref=e217]: payload
                                      - generic [ref=e218]: object
                                - generic [ref=e221]:
                                  - strong [ref=e222]: status
                                  - generic [ref=e223]: string
                                - generic [ref=e226]:
                                  - strong [ref=e227]: updated_at
                                  - generic [ref=e228]: string
                                - generic [ref=e231]:
                                  - strong [ref=e232]: user_id
                                  - generic [ref=e233]: string
              - generic [ref=e234]:
                - group [ref=e235]:
                  - 'heading "Authorization: http" [level=4] [ref=e237]'
                - generic [ref=e238]:
                  - tablist [ref=e239]:
                    - tab "curl" [selected] [ref=e240] [cursor=pointer]
                    - tab "python" [ref=e242] [cursor=pointer]
                    - tab "go" [ref=e244] [cursor=pointer]
                    - tab "nodejs" [ref=e246] [cursor=pointer]
                    - tab "java" [ref=e248] [cursor=pointer]
                  - tabpanel [ref=e250]:
                    - generic [ref=e251]:
                      - tablist [ref=e252]:
                        - tab "CURL" [selected] [ref=e253] [cursor=pointer]
                      - tabpanel [ref=e255]:
                        - generic [ref=e257]:
                          - code [ref=e259]:
                            - generic [ref=e260]: curl -L 'https://artifact-studio.spectrocloud.com/v2/profile-bundles/:id' \
                            - generic [ref=e263]: "-H 'Accept: application/json' \\"
                            - generic [ref=e266]: "-H 'Authorization: Bearer <token>'"
                          - generic [ref=e269]:
                            - button "Toggle word wrap" [ref=e270] [cursor=pointer]
                            - button "Copy code to clipboard" [ref=e273] [cursor=pointer]
                            - button "Expand code to fullscreen" [ref=e279] [cursor=pointer]
          - navigation "Docs pages" [ref=e287]:
            - link "Previous « Delete a profile bundle" [ref=e288] [cursor=pointer]:
              - /url: /api/artifact-studio-v2/delete-profile-bundle/
              - generic [ref=e289]: Previous
              - generic [ref=e290]: « Delete a profile bundle
            - link "Next Update a profile bundle »" [ref=e291] [cursor=pointer]:
              - /url: /api/artifact-studio-v2/update-profile-bundle/
              - generic [ref=e292]: Next
              - generic [ref=e293]: Update a profile bundle »
  - button [ref=e294] [cursor=pointer]:
    - generic [ref=e297]:
      - img "Project Logo" [ref=e298]
      - paragraph [ref=e299]: Ask AI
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