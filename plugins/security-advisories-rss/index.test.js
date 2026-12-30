const fs = require("fs");
const os = require("os");
const path = require("path");
const xml2js = require("xml2js");
// Docusaurus builds heading IDs with this slugger. It comes with @docusaurus/core, so it is not a direct dependency.
// eslint-disable-next-line n/no-extraneous-require
const { createSlugger } = require("@docusaurus/utils");
const securityAdvisoriesRssPlugin = require("./index");

const SITE_URL = "https://docs.spectrocloud.com";
const PAGE_URL = `${SITE_URL}/security-bulletins/security-advisories/`;
const DEFAULT_SOURCE = "docs/docs-content/security-bulletins/security-advisories/security-advisories.md";
const DEFAULT_FEED_FILE = "security-advisories.xml";
// Local midnight, so the date-only strings on the page, which JavaScript reads as local midnight, can fall exactly on
// the edge of the date window.
const BUILD_TIME = new Date(2026, 11, 30);

let tempDirs = [];
let consoleLog;

beforeEach(() => {
  jest.useFakeTimers({ now: BUILD_TIME });
  // The plugin reports every feed it writes.
  consoleLog = jest.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
  tempDirs.forEach((dir) => fs.rmSync(dir, { recursive: true, force: true }));
  tempDirs = [];
});

function makeTempDir() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "security-advisories-rss-"));
  tempDirs.push(dir);
  return dir;
}

function advisory(title, metadata, body = "### Summary\n\nDetails of the vulnerability.") {
  return [`## ${title}`, "", ...metadata, "", body, ""].join("\n");
}

function released(date) {
  return [`- **Release Date**: ${date}`, "- **Severity**: High"];
}

function text(element) {
  if (element === undefined) {
    return undefined;
  }
  return typeof element[0] === "string" ? element[0] : element[0]._;
}

async function parseFeed(xml) {
  const { rss } = await xml2js.parseStringPromise(xml);
  const [channel] = rss.channel;
  return {
    title: text(channel.title),
    link: text(channel.link),
    description: text(channel.description),
    language: text(channel.language),
    copyright: text(channel.copyright),
    generator: text(channel.generator),
    lastBuildDate: text(channel.lastBuildDate),
    items: (channel.item ?? []).map((item) => ({
      title: text(item.title),
      link: text(item.link),
      guid: text(item.guid),
      guidIsPermaLink: item.guid[0].$.isPermaLink,
      pubDate: text(item.pubDate),
      content: text(item["content:encoded"]),
    })),
  };
}

async function runPostBuild({ siteConfig = { url: SITE_URL, baseUrl: "/" }, options = {} } = {}) {
  const outDir = makeTempDir();
  const plugin = securityAdvisoriesRssPlugin({ siteConfig }, options);
  await plugin.postBuild({ outDir });
  return outDir;
}

async function buildFeed(markdown, { siteConfig, options = {} } = {}) {
  const docsRoot = makeTempDir();
  fs.writeFileSync(path.join(docsRoot, "advisories.md"), markdown);
  const outDir = await runPostBuild({
    siteConfig,
    options: { docsRoot, advisorySourceFile: "advisories.md", ...options },
  });
  const xml = fs.readFileSync(path.join(outDir, options.feedFileName ?? DEFAULT_FEED_FILE), "utf8");
  return parseFeed(xml);
}

function pubDateOf(dateText) {
  return new Date(dateText).toUTCString();
}

describe("securityAdvisoriesRssPlugin", () => {
  it("creates a Docusaurus plugin named security-advisories-rss-plugin that runs after the build", () => {
    const plugin = securityAdvisoriesRssPlugin({ siteConfig: { url: SITE_URL } }, {});

    expect(plugin.name).toBe("security-advisories-rss-plugin");
    expect(plugin.postBuild).toEqual(expect.any(Function));
  });

  describe("feed file", () => {
    it("writes security-advisories.xml to the build output folder and reports the item count", async () => {
      const docsRoot = makeTempDir();
      fs.writeFileSync(
        path.join(docsRoot, "advisories.md"),
        advisory("Security Advisory 001 - First", released("December 1, 2026")) +
          advisory("Security Advisory 002 - Second", released("December 2, 2026"))
      );

      const outDir = await runPostBuild({ options: { docsRoot, advisorySourceFile: "advisories.md" } });

      const feedPath = path.join(outDir, DEFAULT_FEED_FILE);
      expect(fs.readdirSync(outDir)).toEqual([DEFAULT_FEED_FILE]);
      expect(fs.readFileSync(feedPath, "utf8")).toMatch(
        /^<\?xml version="1.0" encoding="utf-8"\?>\n<rss version="2.0"/
      );
      expect(consoleLog).toHaveBeenCalledWith(`[security-advisories-rss-plugin] wrote 2 items to ${feedPath}`);
    });

    it("names the file after the feedFileName option", async () => {
      const docsRoot = makeTempDir();
      fs.writeFileSync(
        path.join(docsRoot, "advisories.md"),
        advisory("Security Advisory 001 - First", released("December 1, 2026"))
      );

      const outDir = await runPostBuild({
        options: { docsRoot, advisorySourceFile: "advisories.md", feedFileName: "advisories-feed.xml" },
      });

      expect(fs.readdirSync(outDir)).toEqual(["advisories-feed.xml"]);
      const feed = await parseFeed(fs.readFileSync(path.join(outDir, "advisories-feed.xml"), "utf8"));
      expect(feed.items.map((item) => item.title)).toEqual(["Security Advisory 001 - First"]);
    });

    it("reads the Security Advisories page from the working directory by default", async () => {
      const siteDir = makeTempDir();
      const source = path.join(siteDir, DEFAULT_SOURCE);
      fs.mkdirSync(path.dirname(source), { recursive: true });
      fs.writeFileSync(source, advisory("Security Advisory 007 - Default Page", released("December 7, 2026")));
      const originalCwd = process.cwd();
      process.chdir(siteDir);

      let outDir;
      try {
        outDir = await runPostBuild();
      } finally {
        process.chdir(originalCwd);
      }

      const feed = await parseFeed(fs.readFileSync(path.join(outDir, DEFAULT_FEED_FILE), "utf8"));
      expect(feed.items.map((item) => item.title)).toEqual(["Security Advisory 007 - Default Page"]);
    });

    it("reads the Security Advisories page under docsRoot", async () => {
      const docsRoot = makeTempDir();
      const source = path.join(docsRoot, DEFAULT_SOURCE);
      fs.mkdirSync(path.dirname(source), { recursive: true });
      fs.writeFileSync(source, advisory("Security Advisory 008 - Under docsRoot", released("December 8, 2026")));

      const outDir = await runPostBuild({ options: { docsRoot } });

      const feed = await parseFeed(fs.readFileSync(path.join(outDir, DEFAULT_FEED_FILE), "utf8"));
      expect(feed.items.map((item) => item.title)).toEqual(["Security Advisory 008 - Under docsRoot"]);
    });

    it("fails the build, naming the missing file, when the source page does not exist", async () => {
      const docsRoot = makeTempDir();
      const outDir = makeTempDir();
      const plugin = securityAdvisoriesRssPlugin(
        { siteConfig: { url: SITE_URL, baseUrl: "/" } },
        { docsRoot, advisorySourceFile: "missing.md" }
      );

      await expect(plugin.postBuild({ outDir })).rejects.toThrow(
        `[security-advisories-rss-plugin] Source file not found: ${path.join(docsRoot, "missing.md")}`
      );
      expect(fs.readdirSync(outDir)).toEqual([]);
    });
  });

  describe("feed metadata", () => {
    it("describes the Security Advisories page by default", async () => {
      const feed = await buildFeed(advisory("Security Advisory 001 - First", released("December 1, 2026")));

      expect(feed).toEqual(
        expect.objectContaining({
          title: "Spectro Cloud Security Advisories",
          link: PAGE_URL,
          description: "RSS feed for Spectro Cloud security advisories (last 6 months).",
          language: "en",
          copyright: "Copyright 2026 Spectro Cloud",
          generator: "Docusaurus security advisories RSS plugin",
        })
      );
    });

    it("uses the title, description, copyright, and page path from the options", async () => {
      const feed = await buildFeed(advisory("Security Advisory 001 - First", released("December 1, 2026")), {
        options: {
          feedTitle: "Advisories",
          feedDescription: "Every advisory.",
          copyright: "Copyright Example",
          pagePath: "/security/advisories/",
        },
      });

      expect(feed).toEqual(
        expect.objectContaining({
          title: "Advisories",
          description: "Every advisory.",
          copyright: "Copyright Example",
          link: `${SITE_URL}/security/advisories/`,
        })
      );
      expect(feed.items[0].link).toBe(`${SITE_URL}/security/advisories/#security-advisory-001---first`);
    });

    it("puts the site's baseUrl in front of the page path", async () => {
      const feed = await buildFeed(advisory("Security Advisory 001 - First", released("December 1, 2026")), {
        siteConfig: { url: SITE_URL, baseUrl: "/docs/" },
      });

      expect(feed.link).toBe(`${SITE_URL}/docs/security-bulletins/security-advisories/`);
      expect(feed.items[0].link).toBe(
        `${SITE_URL}/docs/security-bulletins/security-advisories/#security-advisory-001---first`
      );
    });

    it("treats a site without a baseUrl as served from the root", async () => {
      const feed = await buildFeed(advisory("Security Advisory 001 - First", released("December 1, 2026")), {
        siteConfig: { url: SITE_URL },
      });

      expect(feed.link).toBe(PAGE_URL);
    });

    it("dates the feed by its newest advisory", async () => {
      const feed = await buildFeed(
        advisory("Security Advisory 001 - Older", released("November 2, 2026")) +
          advisory("Security Advisory 002 - Newer", released("December 3, 2026"))
      );

      expect(feed.lastBuildDate).toBe(pubDateOf("December 3, 2026"));
    });

    it("dates the feed by the build time when no advisory is recent enough", async () => {
      const feed = await buildFeed(advisory("Security Advisory 001 - Old", released("January 5, 2025")));

      expect(feed.items).toEqual([]);
      expect(feed.lastBuildDate).toBe(BUILD_TIME.toUTCString());
    });
  });

  describe("advisory items", () => {
    const TITLE = "Security Advisory 024 - eMudhra Certificate Authority Compromise (TLS Trust Store Exposure)";

    it("publishes each Security Advisory heading with its title, link, guid, and date", async () => {
      const feed = await buildFeed(
        advisory(TITLE, [
          "- **Release Date**: October 21, 2026",
          "- **Last Updated**: November 23, 2026",
          "- **Severity**: High",
        ])
      );

      const link = `${PAGE_URL}#security-advisory-024---emudhra-certificate-authority-compromise-tls-trust-store-exposure`;
      expect(feed.items).toEqual([
        expect.objectContaining({
          title: TITLE,
          link,
          guid: link,
          guidIsPermaLink: "false",
          pubDate: pubDateOf("November 23, 2026"),
        }),
      ]);
    });

    it("lists the newest advisory first", async () => {
      const feed = await buildFeed(
        advisory("Security Advisory 001 - October", released("October 1, 2026")) +
          advisory("Security Advisory 003 - December", released("December 1, 2026")) +
          advisory("Security Advisory 002 - November", released("November 1, 2026"))
      );

      expect(feed.items.map((item) => item.title)).toEqual([
        "Security Advisory 003 - December",
        "Security Advisory 002 - November",
        "Security Advisory 001 - October",
      ]);
    });

    it("links each item to the anchor Docusaurus gives its heading", async () => {
      const titles = [
        TITLE,
        "Security Advisory 013 - Privilege Escalation in Palette 4.6.2 and Earlier",
        "Security Advisory 014 - Path Traversal in /v1/upload: Arbitrary File Write",
        "Security Advisory 015 - Spectro Cloud's Agent_Config Exposure & Leak",
        'Security Advisory 016 - "Quoted" Name, With Comma; [Brackets] and *Stars*',
      ];

      const feed = await buildFeed(titles.map((title) => advisory(title, released("December 1, 2026"))).join("\n"));

      const slugger = createSlugger();
      expect(feed.items.map((item) => item.link)).toEqual(titles.map((title) => `${PAGE_URL}#${slugger.slug(title)}`));
    });

    it("dates an advisory by Last Updated, then Last Update, then Release Date", async () => {
      const feed = await buildFeed(
        advisory("Security Advisory 001 - All Three", [
          "- **Release Date**: October 1, 2026",
          "- **Last Update**: October 2, 2026",
          "- **Last Updated**: October 3, 2026",
        ]) +
          advisory("Security Advisory 002 - Last Update", [
            "- **Release Date**: September 1, 2026",
            "- **Last Update**: September 2, 2026",
          ]) +
          advisory("Security Advisory 003 - Release Date Only", ["- **Release Date**: August 1, 2026"])
      );

      expect(feed.items.map((item) => [item.title, item.pubDate])).toEqual([
        ["Security Advisory 001 - All Three", pubDateOf("October 3, 2026")],
        ["Security Advisory 002 - Last Update", pubDateOf("September 2, 2026")],
        ["Security Advisory 003 - Release Date Only", pubDateOf("August 1, 2026")],
      ]);
    });

    it.each([
      ["is not a date", "- **Last Updated**: To be announced"],
      ["is empty", "- **Last Updated**:"],
    ])("falls back to the Release Date when Last Updated %s", async (_case, lastUpdatedLine) => {
      const feed = await buildFeed(
        advisory("Security Advisory 001 - Pending Update", ["- **Release Date**: November 10, 2026", lastUpdatedLine])
      );

      expect(feed.items[0].pubDate).toBe(pubDateOf("November 10, 2026"));
    });

    it("reads date labels in any case and with a space before the colon", async () => {
      const feed = await buildFeed(
        advisory("Security Advisory 001 - Lowercase", ["- **release date**: November 10, 2026"]) +
          advisory("Security Advisory 002 - Spaced", ["- **Release Date** : November 11, 2026"])
      );

      expect(feed.items.map((item) => [item.title, item.pubDate])).toEqual([
        ["Security Advisory 002 - Spaced", pubDateOf("November 11, 2026")],
        ["Security Advisory 001 - Lowercase", pubDateOf("November 10, 2026")],
      ]);
    });

    it.each([
      ["the default window", {}],
      // The date window alone would compare a missing date as January 1, 1970, so only a window that starts before
      // then shows that an advisory is left out for having no date rather than for being too old.
      ["a window that starts before 1970", { monthsBack: 1200 }],
    ])("leaves out advisories without a date it can read, with %s", async (_window, options) => {
      const feed = await buildFeed(
        advisory("Security Advisory 001 - No Date", ["- **Severity**: High"]) +
          advisory("Security Advisory 002 - Unreadable Date", ["- **Release Date**: Soon"]) +
          advisory("Security Advisory 003 - Dated", released("December 1, 2026")),
        { options }
      );

      expect(feed.items.map((item) => item.title)).toEqual(["Security Advisory 003 - Dated"]);
    });

    it("uses every line of an advisory that has no subheading as its metadata", async () => {
      const feed = await buildFeed(
        advisory(
          "Security Advisory 001 - No Subheading",
          ["- **Release Date**: December 1, 2026", "- **Severity**: Low"],
          ""
        ) + advisory("Security Advisory 002 - Next", released("December 2, 2026"))
      );

      expect(feed.items.map((item) => [item.title, item.content])).toEqual([
        [
          "Security Advisory 002 - Next",
          "<p><strong>Security Advisory 002 - Next</strong></p>\n<p>Release Date: December 2, 2026<br/>\nSeverity: High</p>",
        ],
        [
          "Security Advisory 001 - No Subheading",
          "<p><strong>Security Advisory 001 - No Subheading</strong></p>\n<p>Release Date: December 1, 2026<br/>\nSeverity: Low</p>",
        ],
      ]);
    });

    it("reads a page saved with Windows line endings", async () => {
      const title = "Security Advisory 001 - Windows Line Endings";

      const feed = await buildFeed(advisory(title, released("December 1, 2026")).replace(/\n/g, "\r\n"));

      expect(feed.items).toEqual([
        expect.objectContaining({
          title,
          link: `${PAGE_URL}#security-advisory-001---windows-line-endings`,
          pubDate: pubDateOf("December 1, 2026"),
          content: `<p><strong>${title}</strong></p>\n<p>Release Date: December 1, 2026<br/>\nSeverity: High</p>`,
        }),
      ]);
    });

    it("reads the date only from the lines before the advisory's first subheading", async () => {
      const feed = await buildFeed(
        advisory(
          "Security Advisory 001 - Date in Body",
          [],
          "### Summary\n\n- **Release Date**: December 1, 2026\n\n### Remediation\n\nUpgrade."
        ) +
          "## Security Advisory 002 - Empty Heading\n\n\n" +
          advisory("Security Advisory 003 - Dated", released("December 2, 2026"))
      );

      expect(feed.items.map((item) => item.title)).toEqual(["Security Advisory 003 - Dated"]);
    });

    it("publishes only level-two headings that start with Security Advisory", async () => {
      const markdown = [
        "Release Date: December 1, 2026",
        "",
        "## Archived Advisories",
        "",
        "- **Release Date**: December 1, 2026",
        "",
        "### Security Advisory 900 - Level Three",
        "",
        "- **Release Date**: December 1, 2026",
        "",
        advisory("Security Advisory 001 - Published", released("December 1, 2026")),
      ].join("\n");

      const feed = await buildFeed(markdown);

      expect(feed.items.map((item) => item.title)).toEqual(["Security Advisory 001 - Published"]);
    });
  });

  describe("date window", () => {
    it("keeps advisories from the last six months by default", async () => {
      const feed = await buildFeed(
        advisory("Security Advisory 001 - Six Months Ago", released("June 30, 2026")) +
          advisory("Security Advisory 002 - Six Months and a Day Ago", released("June 29, 2026"))
      );

      expect(feed.items.map((item) => item.title)).toEqual(["Security Advisory 001 - Six Months Ago"]);
    });

    it("keeps advisories from the number of months in monthsBack", async () => {
      const feed = await buildFeed(
        advisory("Security Advisory 001 - One Month Ago", released("November 30, 2026")) +
          advisory("Security Advisory 002 - One Month and a Day Ago", released("November 29, 2026")),
        { options: { monthsBack: 1 } }
      );

      expect(feed.items.map((item) => item.title)).toEqual(["Security Advisory 001 - One Month Ago"]);
    });

    it("keeps only advisories dated on the build day when monthsBack is 0", async () => {
      const feed = await buildFeed(
        advisory("Security Advisory 001 - Today", released("December 30, 2026")) +
          advisory("Security Advisory 002 - Yesterday", released("December 29, 2026")),
        { options: { monthsBack: 0 } }
      );

      expect(feed.items.map((item) => item.title)).toEqual(["Security Advisory 001 - Today"]);
    });
  });

  describe("item content", () => {
    it("shows the title in bold and each metadata line on its own line", async () => {
      const feed = await buildFeed(
        advisory("Security Advisory 024 - Trust Store Exposure", [
          "- **Release Date**: October 21, 2026",
          "* **Last Updated**: November 23, 2026",
          "+ **Severity** : High",
          "  - **CVSS Score**: 7.4 (CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N)",
          "",
          "**CVEs**: CVE-2026-111943",
        ])
      );

      expect(feed.items[0].content).toBe(
        [
          "<p><strong>Security Advisory 024 - Trust Store Exposure</strong></p>",
          "<p>Release Date: October 21, 2026<br/>",
          "Last Updated: November 23, 2026<br/>",
          "Severity: High<br/>",
          "CVSS Score: 7.4 (CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N)<br/>",
          "CVEs: CVE-2026-111943</p>",
        ].join("\n")
      );
    });

    it("escapes HTML characters in the title and metadata", async () => {
      const title = `Security Advisory 030 - Injection in <Viewer> & "Editor" 'Panel'`;

      const feed = await buildFeed(
        advisory(title, ["- **Release Date**: December 1, 2026", "- **Affected**: <4.7 & 'legacy' \"agents\""])
      );

      expect(feed.items[0].title).toBe(title);
      expect(feed.items[0].content).toBe(
        [
          "<p><strong>Security Advisory 030 - Injection in &lt;Viewer&gt; &amp; &quot;Editor&quot; &#39;Panel&#39;</strong></p>",
          "<p>Release Date: December 1, 2026<br/>",
          "Affected: &lt;4.7 &amp; &#39;legacy&#39; &quot;agents&quot;</p>",
        ].join("\n")
      );
    });
  });

  describe("with the Security Advisories page", () => {
    it("publishes every advisory on the page, linked to its heading", async () => {
      const repoRoot = path.resolve(__dirname, "..", "..");
      const markdown = fs.readFileSync(path.join(repoRoot, DEFAULT_SOURCE), "utf8");
      const headings = [...markdown.matchAll(/^## (Security Advisory .+)$/gm)].map((match) => match[1].trim());

      // A window of a hundred years, so that every advisory on the page is in it.
      const outDir = await runPostBuild({ options: { docsRoot: repoRoot, monthsBack: 1200 } });
      const feed = await parseFeed(fs.readFileSync(path.join(outDir, DEFAULT_FEED_FILE), "utf8"));

      expect(headings.length).toBeGreaterThan(0);
      const slugger = createSlugger();
      const expected = headings.map((title) => ({ title, link: `${PAGE_URL}#${slugger.slug(title)}` }));
      const published = feed.items.map(({ title, link }) => ({ title, link }));
      expect(published).toEqual(expect.arrayContaining(expected));
      expect(published).toHaveLength(expected.length);
    });
  });
});
