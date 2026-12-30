const fs = require("fs");
const os = require("os");
const path = require("path");
const util = require("util");
const timers = require("timers");

// jest.setup.ts assigns window.matchMedia, so this file runs in the jsdom environment, which leaves out these Node
// globals. The Docusaurus docs plugin and its dependencies use them.
global.TextDecoder = util.TextDecoder;
global.TextEncoder = util.TextEncoder;
global.setImmediate = timers.setImmediate;
global.clearImmediate = timers.clearImmediate;

const fontAwesome = require("@fortawesome/free-solid-svg-icons");
const { validateConfig } = require("@docusaurus/core/lib/server/configValidation");
const { aggregateAllContent } = require("@docusaurus/core/lib/server/plugins/pluginsUtils");
// The site loads the docs plugin through @docusaurus/preset-classic, and Docusaurus validates plugin options with
// @docusaurus/utils-validation, so neither is a direct dependency.
// eslint-disable-next-line n/no-extraneous-require
const { default: pluginContentDocs, validateOptions } = require("@docusaurus/plugin-content-docs");
// eslint-disable-next-line n/no-extraneous-require
const { normalizePluginOptions } = require("@docusaurus/utils-validation");
const { icons: iconMapperSvgIcons } = require("../src/components/IconMapper/IconMapper.tsx");
const sidebars = require("../sidebars");
const { pluginImportFontAwesomeIcons } = require("./font-awesome");

jest.mock("../sidebars", () => ({ tutorialSidebar: [] }));

const GENERATED_MODULE = path.join("src", "components", "IconMapper", "dynamicFontAwesomeImports.ts");

// The icons that IconMapper draws from the SVG files in static/assets/icons rather than from Font Awesome.
const ASSET_ICONS = [
  "about",
  "admin",
  "audits",
  "bell",
  "bundles",
  "clusters",
  "cog",
  "folder",
  "graph",
  "logout",
  "nodes",
  "overlord",
  "overview",
  "project",
  "roles",
  "teams",
  "workspaces",
  "terraform",
];

let workDir;
let originalCwd;

beforeEach(() => {
  // The plugin writes to a path relative to the working directory, so each test runs in its own temporary folder
  // rather than in the repository.
  originalCwd = process.cwd();
  workDir = fs.mkdtempSync(path.join(os.tmpdir(), "font-awesome-plugin-"));
  process.chdir(workDir);
  sidebars.tutorialSidebar = [];
});

afterEach(() => {
  process.chdir(originalCwd);
  fs.rmSync(workDir, { recursive: true, force: true });
  jest.restoreAllMocks();
});

function docWithIcon(icon) {
  return { frontMatter: { sidebar_custom_props: { icon } } };
}

function docsPluginContent(docs) {
  return { "docusaurus-plugin-content-docs": { default: { loadedVersions: [{ docs }] } } };
}

async function waitUntil(condition, description) {
  const deadline = Date.now() + 5000;
  while (!condition()) {
    if (Date.now() > deadline) {
      throw new Error(`Timed out waiting until ${description}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

function generatedModulePath() {
  return path.join(workDir, GENERATED_MODULE);
}

async function readGeneratedModule() {
  const file = generatedModulePath();
  // allContentLoaded() returns before the file is written, so wait for the complete module.
  await waitUntil(
    () => fs.existsSync(file) && fs.readFileSync(file, "utf8").endsWith("\n};"),
    `${GENERATED_MODULE} is written`
  );
  return fs.readFileSync(file, "utf8");
}

// Runs the generated module against the real Font Awesome package and returns its fontAwesomeIcons export, along
// with the names it imports.
function evaluateGeneratedModule(source) {
  const importPattern = /^import \{([^}]+)\} from '@fortawesome\/free-solid-svg-icons';$/;
  const importedNames = [];
  const body = source
    .split("\n")
    .filter((line) => {
      if (!line.startsWith("import ")) {
        return true;
      }
      const match = line.match(importPattern);
      if (!match) {
        throw new Error(`Unexpected import in the generated module: ${line}`);
      }
      importedNames.push(...match[1].split(",").map((name) => name.trim()));
      return false;
    })
    .join("\n")
    .replace("export const fontAwesomeIcons =", "return");
  // Strict mode rejects a repeated parameter name, as an ES module rejects a repeated import, so a module that
  // imports the same icon twice fails here as it would fail the site build.
  const fontAwesomeIcons = new Function(...importedNames, `"use strict";\n${body}`)(
    ...importedNames.map((name) => fontAwesome[name])
  );
  return { importedNames, fontAwesomeIcons };
}

// Every name the Font Awesome solid icons answer to: each icon's own name and its aliases, such as "cog" for "gear".
function fontAwesomeIconNames() {
  const names = new Set();
  Object.values(fontAwesome)
    .filter((definition) => definition?.prefix === "fas" && Array.isArray(definition.icon))
    .forEach(({ iconName, icon }) => {
      names.add(iconName);
      // The third entry of icon lists the aliases, mixed with the Unicode code points the icon also answers to.
      icon[2].filter((alias) => typeof alias === "string").forEach((alias) => names.add(alias));
    });
  return [...names];
}

async function runPlugin(allContent) {
  const plugin = await pluginImportFontAwesomeIcons();
  await plugin.allContentLoaded({ allContent, actions: {} });
  const source = await readGeneratedModule();
  return { source, ...evaluateGeneratedModule(source) };
}

function generateFromDocs(docs) {
  return runPlugin(docsPluginContent(docs));
}

describe("pluginImportFontAwesomeIcons", () => {
  it("creates a Docusaurus plugin named import-font-awesome-icons that runs once all content is loaded", async () => {
    const plugin = await pluginImportFontAwesomeIcons();

    expect(plugin.name).toBe("import-font-awesome-icons");
    expect(plugin.allContentLoaded).toEqual(expect.any(Function));
  });

  describe("icons from the docs", () => {
    it("imports the Font Awesome icon each doc sets in sidebar_custom_props", async () => {
      const { fontAwesomeIcons } = await generateFromDocs([docWithIcon("server"), docWithIcon("cloud-arrow-down")]);

      expect(Object.keys(fontAwesomeIcons)).toEqual(["server", "cloud-arrow-down", "microchip"]);
      expect(fontAwesomeIcons.server).toBe(fontAwesome.faServer);
      expect(fontAwesomeIcons["cloud-arrow-down"]).toBe(fontAwesome.faCloudArrowDown);
    });

    it("skips docs that set no sidebar icon", async () => {
      const { fontAwesomeIcons } = await generateFromDocs([
        { frontMatter: {} },
        { frontMatter: { sidebar_custom_props: {} } },
        docWithIcon(""),
      ]);

      expect(Object.keys(fontAwesomeIcons)).toEqual(["microchip"]);
    });

    it("leaves out the icons that IconMapper draws from a static SVG", async () => {
      const { fontAwesomeIcons } = await generateFromDocs([...ASSET_ICONS.map(docWithIcon), docWithIcon("server")]);

      expect(Object.keys(fontAwesomeIcons)).toEqual(["server", "microchip"]);
    });

    it.each(ASSET_ICONS)("has an SVG in IconMapper for the %s icon it leaves out", (icon) => {
      expect(iconMapperSvgIcons).toHaveProperty([icon]);
    });

    it("leaves out no Font Awesome icon that IconMapper lacks an SVG for", async () => {
      // An icon left out of the module renders through IconMapper's SVGs only, so leaving out a Font Awesome icon
      // that has no SVG there would make it render nothing.
      const names = fontAwesomeIconNames();

      const { fontAwesomeIcons } = await generateFromDocs(names.map(docWithIcon));

      const leftOut = names.filter((name) => !Object.hasOwn(fontAwesomeIcons, name));
      expect(leftOut.filter((name) => !Object.hasOwn(iconMapperSvgIcons, name))).toEqual([]);
      expect(leftOut).toEqual(expect.arrayContaining(["bell", "cog", "folder"]));
    });

    it("imports the Font Awesome icon whatever the case of its name in the front matter", async () => {
      const { importedNames, fontAwesomeIcons } = await generateFromDocs([
        docWithIcon("Server"),
        docWithIcon("CLOUD-ARROW-DOWN"),
      ]);

      expect(importedNames).toEqual(["faServer", "faCloudArrowDown", "faMicrochip"]);
      // IconMapper looks the icon up by the name as the doc wrote it.
      expect(fontAwesomeIcons).toEqual({
        Server: fontAwesome.faServer,
        "CLOUD-ARROW-DOWN": fontAwesome.faCloudArrowDown,
        microchip: fontAwesome.faMicrochip,
      });
    });
  });

  describe("icons from the tutorial sidebar", () => {
    it("imports the icon set in customProps on each top-level sidebar item", async () => {
      sidebars.tutorialSidebar = [
        {
          type: "category",
          label: "Clusters",
          customProps: { icon: "road" },
          items: [{ type: "category", label: "Edge", items: [{ type: "doc", id: "clusters/edge" }] }],
        },
        { type: "link", label: "Downloads", href: "/downloads/", customProps: { icon: "warehouse" } },
      ];

      const { fontAwesomeIcons } = await generateFromDocs([]);

      expect(Object.keys(fontAwesomeIcons)).toEqual(["road", "warehouse", "microchip"]);
      expect(fontAwesomeIcons.road).toBe(fontAwesome.faRoad);
    });

    it("skips sidebar items without an icon and items with an SVG icon", async () => {
      sidebars.tutorialSidebar = [
        { type: "autogenerated", dirName: "tutorials" },
        { type: "html", value: "<hr/>", customProps: {} },
        { type: "doc", id: "tutorials/terraform", customProps: { icon: "terraform" } },
      ];

      const { fontAwesomeIcons } = await generateFromDocs([]);

      expect(Object.keys(fontAwesomeIcons)).toEqual(["microchip"]);
    });

    it("still generates the module when sidebars.js has no tutorial sidebar", async () => {
      sidebars.tutorialSidebar = undefined;

      const { fontAwesomeIcons } = await generateFromDocs([docWithIcon("server")]);

      expect(Object.keys(fontAwesomeIcons)).toEqual(["server", "microchip"]);
    });
  });

  describe("generated module", () => {
    it("always imports microchip, which no doc sets but the site uses", async () => {
      const { fontAwesomeIcons } = await generateFromDocs([]);

      expect(fontAwesomeIcons).toEqual({ microchip: fontAwesome.faMicrochip });
    });

    it("imports each icon once when several docs and sidebar items use it", async () => {
      sidebars.tutorialSidebar = [{ type: "doc", id: "a", customProps: { icon: "server" } }];

      const { importedNames, fontAwesomeIcons } = await generateFromDocs([
        docWithIcon("server"),
        docWithIcon("server"),
        docWithIcon("microchip"),
      ]);

      expect(importedNames).toEqual(["faServer", "faMicrochip"]);
      expect(Object.keys(fontAwesomeIcons)).toEqual(["server", "microchip"]);
    });

    it.each([
      ["server", "faServer"],
      ["cloud-arrow-down", "faCloudArrowDown"],
      ["person-walking-luggage", "faPersonWalkingLuggage"],
      ["dice-d20", "faDiceD20"],
    ])("imports the %s icon as %s", async (icon, exportName) => {
      const { importedNames, fontAwesomeIcons } = await generateFromDocs([docWithIcon(icon)]);

      expect(importedNames).toEqual([exportName, "faMicrochip"]);
      expect(fontAwesomeIcons[icon]).toBe(fontAwesome[exportName]);
    });

    it("maps each icon name the docs use to its Font Awesome definition", async () => {
      // A sample of the kebab-case icon names in the docs front matter.
      const icons = [
        "cloud-arrow-down",
        "flag-checkered",
        "layer-group",
        "network-wired",
        "object-ungroup",
        "screwdriver-wrench",
        "tower-observation",
        "eye-slash",
      ];

      const { fontAwesomeIcons } = await generateFromDocs(icons.map(docWithIcon));

      icons.forEach((icon) => {
        expect(fontAwesomeIcons[icon]).toEqual(expect.objectContaining({ prefix: "fas", iconName: icon }));
      });
    });

    it("writes the module to src/components/IconMapper under the working directory", async () => {
      await generateFromDocs([docWithIcon("server")]);

      expect(fs.readFileSync(generatedModulePath(), "utf8")).toBe(
        [
          "import { faServer } from '@fortawesome/free-solid-svg-icons';",
          "import { faMicrochip } from '@fortawesome/free-solid-svg-icons';",
          "",
          "export const fontAwesomeIcons = {",
          '  "server": faServer,',
          '  "microchip": faMicrochip',
          "};",
        ].join("\n")
      );
    });

    it("replaces the module an earlier build wrote", async () => {
      fs.mkdirSync(path.dirname(generatedModulePath()), { recursive: true });
      fs.writeFileSync(generatedModulePath(), "// written by an earlier build\n");

      const { fontAwesomeIcons } = await generateFromDocs([docWithIcon("road")]);

      expect(Object.keys(fontAwesomeIcons)).toEqual(["road", "microchip"]);
    });

    it("logs an error when it cannot write the module", async () => {
      // A folder in place of the module makes the write fail.
      fs.mkdirSync(generatedModulePath(), { recursive: true });
      const consoleError = jest.spyOn(console, "error").mockImplementation(() => {});

      const plugin = await pluginImportFontAwesomeIcons();
      await plugin.allContentLoaded({ allContent: docsPluginContent([]), actions: {} });
      await waitUntil(() => consoleError.mock.calls.length > 0, "the write error is logged");

      expect(consoleError).toHaveBeenCalledWith(
        "An error occurred while writing the file:",
        expect.objectContaining({ code: "EISDIR" })
      );
    });
  });

  describe("in a Docusaurus build", () => {
    // Loads a small docs folder with the real Docusaurus docs plugin and hands its content to the plugin the way
    // Docusaurus does, so a Docusaurus upgrade that changes the shape of the docs content fails here.
    async function loadDocsContent(siteDir) {
      const siteConfig = validateConfig(
        { title: "Docs", url: "https://docs.spectrocloud.com", baseUrl: "/" },
        path.join(siteDir, "docusaurus.config.js")
      );
      const context = {
        siteDir,
        siteConfig,
        baseUrl: siteConfig.baseUrl,
        generatedFilesDir: path.join(siteDir, ".docusaurus"),
        i18n: {
          currentLocale: "en",
          defaultLocale: "en",
          locales: ["en"],
          path: "i18n",
          localeConfigs: { en: { path: "en" } },
        },
        localizationDir: path.join(siteDir, "i18n", "en"),
      };
      const options = validateOptions({
        validate: normalizePluginOptions,
        options: { path: "docs", routeBasePath: "/", sidebarPath: false },
      });
      const docsPlugin = await pluginContentDocs(context, options);
      const content = await docsPlugin.loadContent();
      return aggregateAllContent([{ name: docsPlugin.name, options, content }]);
    }

    function writeDoc(siteDir, relativePath, frontMatter) {
      const file = path.join(siteDir, "docs", relativePath);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, `---\n${frontMatter}\n---\n\n# Title\n`);
    }

    it("imports the icons from the front matter of the docs Docusaurus loads", async () => {
      const siteDir = path.join(workDir, "site");
      writeDoc(siteDir, "clusters/clusters.md", 'sidebar_custom_props:\n  icon: "server"');
      writeDoc(siteDir, "clusters/edge/edge.md", 'sidebar_custom_props:\n  icon: "tower-observation"');
      writeDoc(siteDir, "audit-logs.md", 'sidebar_custom_props:\n  icon: "admin"');
      writeDoc(siteDir, "glossary.md", 'title: "Glossary"');

      const { fontAwesomeIcons } = await runPlugin(await loadDocsContent(siteDir));

      expect(Object.keys(fontAwesomeIcons).sort()).toEqual(["microchip", "server", "tower-observation"]);
      expect(fontAwesomeIcons["tower-observation"]).toBe(fontAwesome.faTowerObservation);
    });
  });
});
