# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screenshot.docs.spec.ts >> Docs screenshots >> pathname /paletteai-inference-launchpad/explanation/model-certification/
- Location: visuals/screenshot.docs.spec.ts:38:3

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  219 pixels (ratio 0.01 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 219 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 219 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 250ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 219 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 500ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 219 pixels (ratio 0.01 of all image pixels) are different.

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
                - link "Overview" [ref=e44] [cursor=pointer]:
                  - /url: /paletteai-inference-launchpad/
              - listitem [ref=e45]:
                - generic [ref=e46]:
                  - link "Tutorials" [ref=e47] [cursor=pointer]:
                    - /url: /paletteai-inference-launchpad/tutorials/
                  - button "Toggle the collapsible sidebar category 'Tutorials'" [ref=e48] [cursor=pointer]
              - listitem [ref=e49]:
                - generic [ref=e50]:
                  - link "How-to Guides" [ref=e51] [cursor=pointer]:
                    - /url: /paletteai-inference-launchpad/how-to-guides/
                  - button "Toggle the collapsible sidebar category 'How-to Guides'" [ref=e52] [cursor=pointer]
              - listitem [ref=e53]:
                - generic [ref=e54]:
                  - link "Explanation" [expanded] [ref=e55] [cursor=pointer]:
                    - /url: /paletteai-inference-launchpad/explanation/
                  - button "Toggle the collapsible sidebar category 'Explanation'" [ref=e56] [cursor=pointer]
                - list [ref=e57]:
                  - listitem [ref=e58]:
                    - link "Architecture Overview" [ref=e59] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/architecture/
                  - listitem [ref=e60]:
                    - link "Model Placement" [ref=e61] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/model-placement/
                  - listitem [ref=e62]:
                    - link "GPU Sharing" [ref=e63] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/gpu-sharing/
                  - listitem [ref=e64]:
                    - link "Vision Preprocessing" [ref=e65] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/vision-preprocessing/
                  - listitem [ref=e66]:
                    - link "Clients and Quotas" [ref=e67] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/clients-and-quotas/
                  - listitem [ref=e68]:
                    - link "Prompt Cache Sharing" [ref=e69] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/prompt-cache-sharing/
                  - listitem [ref=e70]:
                    - link "Usage Pricing" [ref=e71] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/usage-pricing/
                  - listitem [ref=e72]:
                    - link "Estimated Savings" [ref=e73] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/estimated-savings/
                  - listitem [ref=e74]:
                    - link "Model Certification" [ref=e75] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/model-certification/
                  - listitem [ref=e76]:
                    - link "Model Recipes" [ref=e77] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/model-recipes/
                  - listitem [ref=e78]:
                    - link "Inference Engines" [ref=e79] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/inference-engines/
                  - listitem [ref=e80]:
                    - link "Installation Architecture" [ref=e81] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/installation-architecture/
                  - listitem [ref=e82]:
                    - link "Routing Behavior" [ref=e83] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/routing-behavior/
                  - listitem [ref=e84]:
                    - link "Semantic Router Guard" [ref=e85] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/semantic-router-guard/
                  - listitem [ref=e86]:
                    - link "Mid-Task Model Switching" [ref=e87] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/mid-task-model-switching/
                  - listitem [ref=e88]:
                    - link "External Inferencing" [ref=e89] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/frontier-providers/
                  - listitem [ref=e90]:
                    - link "Knowledge Sources" [ref=e91] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/knowledge-sources/
                  - listitem [ref=e92]:
                    - link "Reasoning Depth" [ref=e93] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/thinking-directive/
                  - listitem [ref=e94]:
                    - link "Claude Code Sessions" [ref=e95] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/claude-code-sessions/
              - listitem [ref=e96]:
                - generic [ref=e97]:
                  - link "Reference" [ref=e98] [cursor=pointer]:
                    - /url: /paletteai-inference-launchpad/reference/
                  - button "Toggle the collapsible sidebar category 'Reference'" [ref=e99] [cursor=pointer]
              - listitem [ref=e100]:
                - link "Release Notes" [ref=e101] [cursor=pointer]:
                  - /url: /paletteai-inference-launchpad/release-notes/
              - listitem [ref=e102]:
                - button "Privacy Settings" [ref=e103] [cursor=pointer]
      - main [ref=e104]:
        - generic [ref=e106]:
          - generic [ref=e108]:
            - article [ref=e109]:
              - navigation "Breadcrumbs" [ref=e110]:
                - list [ref=e111]:
                  - listitem [ref=e112]:
                    - link "Home page" [ref=e113] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e116]:
                    - link "Explanation" [ref=e117] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/explanation/
                  - listitem [ref=e118]:
                    - generic [ref=e119]: Model Certification
              - generic [ref=e120]:
                - heading "Model Certification" [level=1] [ref=e122]
                - paragraph [ref=e123]:
                  - text: This page explains what model certification means and how a model becomes certified. For the models certified on specific hardware, refer to
                  - link "Certified Models by Hardware" [ref=e124] [cursor=pointer]:
                    - /url: /paletteai-inference-launchpad/reference/certified-models-by-hardware/
                  - text: .
                - heading [level=2] [ref=e125]:
                  - text: Certification Overview
                  - link "Direct link to Certification Overview" [ref=e126] [cursor=pointer]:
                    - /url: "#certification-overview"
                    - text: "#"
                - paragraph [ref=e127]: A certified model is a large language model (LLM) that Spectro Cloud has validated to run correctly on the listed GPU configuration for PaletteAI Inference Launchpad. This validation is based on Spectro Cloud's own testing rather than public benchmarks, and it can extend across equivalent GPU configurations. When you deploy a certified model on a configuration where it is certified, you can be confident it loads and serves requests without hardware surprises.
                - heading [level=2] [ref=e128]:
                  - text: Model Use Cases
                  - link "Direct link to Model Use Cases" [ref=e129] [cursor=pointer]:
                    - /url: "#model-use-cases"
                    - text: "#"
                - paragraph [ref=e130]: Spectro Cloud chooses the certified models with coding assistants as the primary use case. If your primary need is a coding assistant, start with the certified models.
                - paragraph [ref=e131]:
                  - text: Other models may serve other use cases better, so if your primary need is not a coding assistant,
                  - link "contact Spectro Cloud" [ref=e132] [cursor=pointer]:
                    - /url: https://www.spectrocloud.com/contact
                  - text: to discuss the right models for your use case.
                - generic [ref=e133]:
                  - generic [ref=e134]: info
                  - paragraph [ref=e139]:
                    - text: The certified list is not exclusive. You can bring your own model as long as it fits within the GPU resources available on your appliance. Refer to
                    - link "Bring Your Own Model" [ref=e140] [cursor=pointer]:
                      - /url: /paletteai-inference-launchpad/how-to-guides/bring-your-own-model/
                    - text: . If you want Spectro Cloud to certify a model for your hardware,
                    - link "contact Spectro Cloud" [ref=e141] [cursor=pointer]:
                      - /url: https://www.spectrocloud.com/contact
                    - text: .
                - paragraph [ref=e142]:
                  - text: For how to add a certified model to a running appliance, refer to
                  - link "Upload a Model" [ref=e143] [cursor=pointer]:
                    - /url: /paletteai-inference-launchpad/how-to-guides/upload-a-model/
                  - text: and
                  - link "Deploy a Model" [ref=e144] [cursor=pointer]:
                    - /url: /paletteai-inference-launchpad/how-to-guides/deploy-a-model/
                  - text: . To bring a model that is not certified, refer to
                  - link "Bring Your Own Model" [ref=e145] [cursor=pointer]:
                    - /url: /paletteai-inference-launchpad/how-to-guides/bring-your-own-model/
                  - text: . To let a certified text-only model answer questions about images, refer to
                  - link "Enable Vision Preprocessing" [ref=e146] [cursor=pointer]:
                    - /url: /paletteai-inference-launchpad/how-to-guides/enable-vision-preprocessing/
                  - text: .
                - heading [level=2] [ref=e147]:
                  - text: Certification Compared with Bringing Your Own Model
                  - link "Direct link to Certification Compared with Bringing Your Own Model" [ref=e148] [cursor=pointer]:
                    - /url: "#certification-compared-with-bringing-your-own-model"
                    - text: "#"
                - paragraph [ref=e149]: Both paths place a model on the same appliance and serve it with the same inference engines. What differs is who writes the serving recipe and who establishes that the model works on the hardware.
                - table [ref=e150]:
                  - rowgroup [ref=e151]:
                    - row [ref=e152]:
                      - columnheader "Aspect" [ref=e153]:
                        - strong [ref=e154]: Aspect
                      - columnheader "Certified model" [ref=e155]:
                        - strong [ref=e156]: Certified model
                      - columnheader "Your own model" [ref=e157]:
                        - strong [ref=e158]: Your own model
                  - rowgroup [ref=e159]:
                    - row [ref=e160]:
                      - cell [ref=e161]:
                        - strong [ref=e162]: Metadata file
                      - cell "Spectro Cloud authors it and ships it inside the model recipe that you download from Artifact Studio." [ref=e163]
                      - cell "You author it." [ref=e164]
                    - row [ref=e165]:
                      - cell [ref=e166]:
                        - strong [ref=e167]: Hardware fit
                      - cell [ref=e168]:
                        - text: Validated on the GPU configurations listed in
                        - link "Certified Models by Hardware" [ref=e169] [cursor=pointer]:
                          - /url: /paletteai-inference-launchpad/reference/certified-models-by-hardware/
                        - text: .
                      - cell "You state what the model needs, and you confirm it fits your GPUs." [ref=e170]
                    - row [ref=e171]:
                      - cell [ref=e172]:
                        - strong [ref=e173]: Serving configuration
                      - cell "Tuned per GPU configuration by Spectro Cloud." [ref=e174]
                      - cell "You choose the inference engine, the tensor-parallel width, and the context length." [ref=e175]
                    - row [ref=e176]:
                      - cell [ref=e177]:
                        - strong [ref=e178]: Validation
                      - cell "Spectro Cloud tests that the model loads and serves on the listed configurations." [ref=e179]
                      - cell "You test the model on your hardware." [ref=e180]
                - paragraph [ref=e181]: Bringing your own model does not change how the appliance handles the model once it is serving. The gateway routes requests, meters tokens, and enforces quotas the same way it does for a certified model.
                - heading [level=2] [ref=e182]:
                  - text: How Certification Differs from Model as a Service
                  - link "Direct link to How Certification Differs from Model as a Service" [ref=e183] [cursor=pointer]:
                    - /url: "#how-certification-differs-from-model-as-a-service"
                    - text: "#"
                - paragraph [ref=e184]:
                  - text: PaletteAI Inference Launchpad is not a Model as a Service. Rather than offering the widest possible catalog of models on demand, Spectro Cloud certifies a focused set of models for on-premises inference on your own hardware. For multi-tenant AI factory use cases,
                  - link "PaletteAI" [ref=e185] [cursor=pointer]:
                    - /url: https://docs.palette-ai.com
                  - text: is the better fit. For a full comparison of the two products, refer to
                  - link "What is PaletteAI Inference Launchpad?" [ref=e186] [cursor=pointer]:
                    - /url: /paletteai-inference-launchpad/
                  - text: .
              - generic [ref=e187]:
                - generic [ref=e189]:
                  - text: "Tags:"
                  - list [ref=e190]:
                    - listitem [ref=e191]:
                      - link "paletteai-inference-launchpad" [ref=e192] [cursor=pointer]:
                        - /url: /paletteai-inference-launchpad/tags/paletteai-inference-launchpad/
                    - listitem [ref=e193]:
                      - link "explanation" [ref=e194] [cursor=pointer]:
                        - /url: /paletteai-inference-launchpad/tags/explanation/
                    - listitem [ref=e195]:
                      - link "models" [ref=e196] [cursor=pointer]:
                        - /url: /paletteai-inference-launchpad/tags/models/
                - link "Edit this page" [ref=e199] [cursor=pointer]:
                  - /url: https://github.com/spectrocloud/librarium/blob/master/docs/products/paletteai-inference-launchpad/explanation/model-certification.md
            - navigation "Docs pages" [ref=e204]:
              - link "Previous « Estimated Savings" [ref=e205] [cursor=pointer]:
                - /url: /paletteai-inference-launchpad/explanation/estimated-savings/
                - generic [ref=e206]: Previous
                - generic [ref=e207]: « Estimated Savings
              - link "Next Model Recipes »" [ref=e208] [cursor=pointer]:
                - /url: /paletteai-inference-launchpad/explanation/model-recipes/
                - generic [ref=e209]: Next
                - generic [ref=e210]: Model Recipes »
          - list [ref=e213]:
            - listitem [ref=e214]:
              - link "Certification Overview" [ref=e215] [cursor=pointer]:
                - /url: "#certification-overview"
            - listitem [ref=e216]:
              - link "Model Use Cases" [ref=e217] [cursor=pointer]:
                - /url: "#model-use-cases"
            - listitem [ref=e218]:
              - link "Certification Compared with Bringing Your Own Model" [ref=e219] [cursor=pointer]:
                - /url: "#certification-compared-with-bringing-your-own-model"
            - listitem [ref=e220]:
              - link "How Certification Differs from Model as a Service" [ref=e221] [cursor=pointer]:
                - /url: "#how-certification-differs-from-model-as-a-service"
  - button [ref=e222] [cursor=pointer]:
    - generic [ref=e225]:
      - img "Project Logo" [ref=e226]
      - paragraph [ref=e227]: Ask AI
```

# Test source

```ts
  1  | import * as fs from "fs";
  2  | import { test, expect } from "@playwright/test";
  3  | import { extractSitemapPathnames, syrenisRequestPattern, WaitForDocusaurusHydration } from "./utils";
  4  | import excludeList from "./exclude.json";
  5  | 
  6  | const siteUrl = "http://127.0.0.1:3000";
  7  | const sitemapPath = "build/sitemap.xml";
  8  | const stylesheetPath = "visuals/screenshot.css";
  9  | const stylesheet = fs.readFileSync(stylesheetPath).toString();
  10 | 
  11 | test.describe.configure({ mode: "parallel" });
  12 | 
  13 | function isVersionedDocsPathname(pathname: string, excludeList: string[]): boolean {
  14 |   if (
  15 |     excludeList.some((excludedPath) => {
  16 |       if (excludedPath.endsWith("/*")) {
  17 |         // Let's remove the trailing "/*" to match sub-paths
  18 |         const basePath = excludedPath.slice(0, -2);
  19 |         // Exclude sub-paths only, not the index page
  20 |         return pathname.startsWith(basePath) && pathname !== `${basePath}/`;
  21 |       }
  22 |       // This is an exact match
  23 |       return pathname === excludedPath;
  24 |     })
  25 |   ) {
  26 |     return false;
  27 |   }
  28 | 
  29 |   // Additional exclusion criteria
  30 |   if (pathname.startsWith("/api/") || pathname.match(/\/\d+\.\d+\.x\//)) {
  31 |     return false;
  32 |   }
  33 | 
  34 |   return true;
  35 | }
  36 | 
  37 | function screenshotPathname(pathname: string) {
  38 |   test(`pathname ${pathname}`, async ({ page }) => {
  39 |     console.log(`Taking screenshot of ${pathname}`);
  40 |     const url = siteUrl + pathname;
  41 |     await page.route(syrenisRequestPattern, (route) => route.abort());
  42 |     await page.goto(url);
  43 |     await page.waitForFunction(WaitForDocusaurusHydration);
  44 |     await page.waitForLoadState("domcontentloaded");
  45 |     await page.addStyleTag({ content: stylesheet });
  46 |     await page.waitForTimeout(1000); // Waits for 1000 milliseconds
> 47 |     await expect(page).toHaveScreenshot({ fullPage: true, timeout: 10000 });
     |                        ^ Error: expect(page).toHaveScreenshot(expected) failed
  48 |   });
  49 | }
  50 | 
  51 | test.describe("Docs screenshots", () => {
  52 |   const pathnames = extractSitemapPathnames(sitemapPath).filter((pathname) =>
  53 |     isVersionedDocsPathname(pathname, excludeList)
  54 |   );
  55 | 
  56 |   pathnames.forEach(screenshotPathname);
  57 | });
  58 | 
```