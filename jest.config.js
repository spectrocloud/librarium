const fs = require("node:fs");
const path = require("node:path");

// Jest runs tests as CommonJS, so Babel must transform any package that ships only ES modules. The list is built from
// the "type": "module" packages in package.json dependencies and the "type": "module" packages they load, so adding or
// upgrading such a dependency needs no change here.
function findPackageDir(name, fromDir) {
  for (let dir = fromDir; ; dir = path.dirname(dir)) {
    const candidate = path.join(dir, "node_modules", name);
    if (fs.existsSync(path.join(candidate, "package.json"))) {
      return candidate;
    }
    if (path.dirname(dir) === dir) {
      return undefined;
    }
  }
}

function collectEsmPackages(roots) {
  const visited = new Set();
  const esmNames = new Set();
  const visit = (name, fromDir) => {
    const dir = findPackageDir(name, fromDir);
    if (!dir || visited.has(dir)) {
      return;
    }
    visited.add(dir);
    const manifest = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
    if (manifest.type === "module") {
      esmNames.add(name);
    }
    Object.keys(manifest.dependencies || {}).forEach((dependency) => visit(dependency, dir));
  };
  roots.forEach((root) => visit(root, __dirname));
  return [...esmNames];
}

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const isTypeModule = (name) => {
  const dir = findPackageDir(name, __dirname);
  return Boolean(dir) && JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8")).type === "module";
};
const esModuleDependencies = Object.keys(require("./package.json").dependencies).filter(isTypeModule);

// Docusaurus publishes its client code (theme components, hooks, and client APIs) as untranspiled ES modules.
const transformedPackages = ["@docusaurus", ...collectEsmPackages(esModuleDependencies)];

const babelOptions = {
  babelrc: false,
  configFile: false,
  presets: [
    ["@babel/preset-env", { targets: { node: "current" } }],
    ["@babel/preset-react", { runtime: "automatic" }],
  ],
};

/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "jsdom",
  transform: {
    // ts-jest type-checks the test files only. A type error in a source file that a test imports belongs to
    // `npm run typecheck`, and must not stop the tests from running.
    "^.+\\.tsx?$": ["ts-jest", { diagnostics: { exclude: ["**/*.{ts,tsx}", "!**/*.test.{ts,tsx}"] } }],
    "^.+\\.(js|jsx|mjs)$": ["babel-jest", babelOptions],
  },
  transformIgnorePatterns: [`/node_modules/(?!(${transformedPackages.map(escapeRegExp).join("|")})/)`],
  // Resolve the Docusaurus aliases the way the Docusaurus webpack config does, so a test can import a swizzled
  // component without mocking its imports. Jest tries each path in a list in order and uses the first that exists.
  // test/stubs holds the shared stand-ins for the parts of Docusaurus that need a built site. See test/stubs/README.md.
  moduleNameMapper: {
    ".+\\.(css|styl|less|sass|scss|png|jpg|ttf|woff|woff2|svg)$": `identity-obj-proxy`,
    // A swizzled component in src/theme replaces the theme's own.
    "^@theme/(.*)$": [
      "<rootDir>/src/theme/$1",
      "<rootDir>/test/stubs/theme/$1",
      "<rootDir>/node_modules/@docusaurus/theme-classic/lib/theme/$1",
    ],
    // The component a swizzled wrapper wraps.
    "^@theme-(?:original|init)/(.*)$": [
      "<rootDir>/test/stubs/theme/$1",
      "<rootDir>/node_modules/@docusaurus/theme-classic/lib/theme/$1",
    ],
    // Package entry points that exist only in a package.json "exports" map, which moduleNameMapper does not read.
    "^@docusaurus/plugin-content-docs/client$":
      "<rootDir>/node_modules/@docusaurus/plugin-content-docs/lib/client/index.js",
    "^@docusaurus/theme-common/Details$":
      "<rootDir>/node_modules/@docusaurus/theme-common/lib/components/Details/index.js",
    // Client APIs, such as @docusaurus/Link, and the Docusaurus packages, such as @docusaurus/theme-common.
    "^@docusaurus/(.*)$": [
      "<rootDir>/test/stubs/docusaurus/$1",
      "<rootDir>/node_modules/@docusaurus/core/lib/client/exports/$1",
      "<rootDir>/node_modules/@docusaurus/$1",
    ],
    // Modules that Docusaurus writes to .docusaurus/ when it builds the site.
    "^@generated/(.*)$": "<rootDir>/test/stubs/generated/$1",
    // Modules that the npm scripts write to src/generated/ before a build. Git ignores them.
    "^@site/src/generated/(.*)$": "<rootDir>/test/stubs/site-generated/$1",
    "^@site/(?:_partials|versioned_partials/.*)$": "<rootDir>/test/stubs/site-generated/partials.js",
    "^@site/(.*)$": "<rootDir>/$1",
  },
  // The link-fix agent's tests use node:test and run in link-fix-agent.yaml. Claude Code keeps git worktrees, which
  // are full copies of the repository, in .claude/worktrees/.
  testPathIgnorePatterns: [
    `node_modules`,
    `\\.cache`,
    `<rootDir>.*/build`,
    `visuals`,
    `\\.github/link-fix-agent`,
    `<rootDir>/\\.claude/`,
  ],
  modulePathIgnorePatterns: [`<rootDir>/\\.claude/`],
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
};
