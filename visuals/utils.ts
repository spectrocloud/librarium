import * as cheerio from "cheerio";
import * as fs from "fs";

export function extractSitemapPathnames(sitemapPath: string): string[] {
  const sitemap = fs.readFileSync(sitemapPath).toString();
  const $ = cheerio.load(sitemap, { xmlMode: true });
  const urls: string[] = [];
  $("loc").each(function handleLoc() {
    urls.push($(this).text());
  });
  return urls.map((url) => new URL(url).pathname);
}

// Requests to the Syrenis cookie consent platform, which the tests abort before loading a page.
// Syrenis loads synchronously at the top of every page's <head> and serves a different
// configuration by visitor country. After it replaced Seers (DOC 3529), every Screenshot Capture
// shard on a US-region runner timed out on every page, while the one shard that ran in Canada
// finished normally. The banner is hidden from screenshots anyway, and an aborted script is
// skipped without delaying the page, so the tests do not depend on Syrenis's regional behaviour.
export const syrenisRequestPattern = /^https:\/\/[^/]*\.syrenis\.io\//;

// Wait for hydration, requires Docusaurus v2.4.3+
// See https://github.com/facebook/docusaurus/pull/9256
// Docusaurus adds a <html data-has-hydrated="true"> once hydrated
export function WaitForDocusaurusHydration() {
  return document.documentElement.dataset.hasHydrated === "true";
}
