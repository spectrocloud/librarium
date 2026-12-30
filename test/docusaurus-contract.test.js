// Fails when a Docusaurus upgrade removes or renames something the swizzled components or the shared test stubs
// depend on. A swizzle of a component that no longer exists is never used, and a stub that exports a name the real
// module no longer has would let a test pass against an API that is gone.
const fs = require("node:fs");
const path = require("node:path");

const rootDir = path.resolve(__dirname, "..");
const nodeModules = path.join(rootDir, "node_modules");

function moduleExists(modulePath) {
  return [".js", "/index.js"].some((suffix) => fs.existsSync(modulePath + suffix));
}

describe("swizzled components", () => {
  // The theme each component in src/theme replaces. Components that src/theme adds, rather than replaces, are not
  // listed. These include Admonition/Type/Deprecated, and CodeBlock/CopyButton and CodeBlock/WordWrapButton: Docusaurus
  // 3.8 moved its own copies to CodeBlock/Buttons, so only src/theme/CodeBlock/Content/String uses these.
  const themes = {
    classic: path.join(nodeModules, "@docusaurus/theme-classic/lib/theme"),
    core: path.join(nodeModules, "@docusaurus/core/lib/client/theme-fallback"),
    openapi: path.join(nodeModules, "docusaurus-theme-openapi-docs/lib/theme"),
  };
  const swizzled = {
    Admonition: "classic",
    "Admonition/Types": "classic",
    CodeBlock: "classic",
    "CodeBlock/Container": "classic",
    "CodeBlock/Content/Element": "classic",
    "CodeBlock/Content/String": "classic",
    "CodeBlock/Line": "classic",
    DocCard: "classic",
    "DocSidebarItem/Category": "classic",
    "DocSidebarItem/Link": "classic",
    MDXComponents: "classic",
    "Navbar/MobileSidebar/PrimaryMenu": "classic",
    "Navbar/MobileSidebar/SecondaryMenu": "classic",
    NavbarItem: "classic",
    "NavbarItem/DocsVersionDropdownNavbarItem": "classic",
    NotFound: "classic",
    Root: "core",
    SchemaItem: "openapi",
  };

  it.each(Object.keys(swizzled))("%s is still in src/theme", (component) => {
    const local = path.join(rootDir, "src/theme", component);
    const found = [".js", ".ts", ".tsx", "/index.js", "/index.ts", "/index.tsx"].some((suffix) =>
      fs.existsSync(local + suffix)
    );
    expect(found).toBe(true);
  });

  it.each(Object.entries(swizzled))("%s still exists in the %s theme", (component, theme) => {
    expect(moduleExists(path.join(themes[theme], component))).toBe(true);
  });
});

describe("test stubs", () => {
  // Each stub and the real module it stands in for.
  const stubs = {
    "docusaurus/Head": "@docusaurus/core/lib/client/exports/Head",
    "docusaurus/Link": "@docusaurus/core/lib/client/exports/Link",
    "docusaurus/router": "@docusaurus/core/lib/client/exports/router",
    "docusaurus/useIsBrowser": "@docusaurus/core/lib/client/exports/useIsBrowser",
    "docusaurus/theme-common": "@docusaurus/theme-common/lib/index",
    "docusaurus/theme-common/internal": "@docusaurus/theme-common/lib/internal",
    "theme/IdealImage": "@docusaurus/plugin-ideal-image/lib/theme/IdealImage/index",
    "theme/Layout": "@docusaurus/theme-classic/lib/theme/Layout/index",
  };

  it("covers every stub file", () => {
    const stubFiles = ["docusaurus", "theme"].flatMap((dir) =>
      fs
        .readdirSync(path.join(__dirname, "stubs", dir), { recursive: true })
        .filter((file) => file.endsWith(".js"))
        .map((file) => `${dir}/${file.replace(/\\/g, "/").replace(/\.js$/, "")}`)
    );
    expect(stubFiles.sort()).toEqual(Object.keys(stubs).sort());
  });

  it.each(Object.entries(stubs))("%s exports only names that %s exports", (stub, real) => {
    const realPath = path.join(nodeModules, real);
    expect(moduleExists(realPath)).toBe(true);
    // Layout and IdealImage need a built site to load, so only their default export is compared.
    const realExports = stub.startsWith("theme/") ? ["default"] : Object.keys(require(realPath));
    const stubExports = Object.keys(require(path.join(__dirname, "stubs", stub)));
    expect(realExports).toEqual(expect.arrayContaining(stubExports));
  });

  it.each(
    fs
      .readdirSync(path.join(__dirname, "stubs/generated"))
      .filter((file) => file.endsWith(".js"))
      .map((file) => file.replace(/\.js$/, ""))
  )("@generated/%s is a module Docusaurus generates", (name) => {
    const declarations = fs.readFileSync(
      path.join(nodeModules, "@docusaurus/module-type-aliases/src/index.d.ts"),
      "utf8"
    );
    expect(declarations).toContain(`declare module '@generated/${name}'`);
  });
});
