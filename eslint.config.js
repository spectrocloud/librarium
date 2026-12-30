const path = require("node:path");
const js = require("@eslint/js");
const { includeIgnoreFile, fixupPluginRules } = require("@eslint/compat");
const globals = require("globals");
const tseslint = require("typescript-eslint");
const reactPlugin = require("eslint-plugin-react");
const jsxA11yPlugin = require("eslint-plugin-jsx-a11y");
const { importX } = require("eslint-plugin-import-x");
const promisePlugin = require("eslint-plugin-promise");
const nPlugin = require("eslint-plugin-n");
const prettierConfig = require("eslint-config-prettier");
const jestPlugin = require("eslint-plugin-jest");
const testingLibraryPlugin = require("eslint-plugin-testing-library");

const typeScriptFiles = ["**/*.{ts,tsx}"];
const testFiles = ["**/*.test.{js,jsx,ts,tsx}"];
const importCheckedFiles = ["src/**/*.{js,jsx,ts,tsx}", "plugins/**/*.js", "utils/**/*.{js,ts}"];

module.exports = [
  // Skip everything Git ignores (build output, generated API docs, local tooling),
  // so a local run lints the same files as CI.
  includeIgnoreFile(path.resolve(__dirname, ".gitignore")),

  // Ignore patterns (replaces .eslintignore)
  {
    ignores: [
      "build/**",
      "node_modules/**",
      "src/deprecated/**",
      ".docusaurus/**",
      "sidebar.js",
      "docusaurus.config.js",
      "*.config.js",
      // Lint the same file types as before the flat config migration
      // (.js, .jsx, .ts, .tsx). ESLint would otherwise pick up .mjs and .cjs.
      "**/*.{mjs,cjs}",
      // Vendor snippet, copied from FullStory as is.
      "static/scripts/fullstory.js",
    ],
  },

  // Base recommended JS rules for all files
  js.configs.recommended,

  // Promise best practices for all files
  promisePlugin.configs["flat/recommended"],
  {
    rules: {
      // The last then() in a chain often only sets state, so it has nothing to return.
      "promise/always-return": ["error", { ignoreLastCallback: true }],
    },
  },

  // Base language options and globals for all files
  {
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.es2020,
        ...globals.node,
        ...globals.jest,
      },
    },
    rules: {
      "no-unused-vars": "warn",
    },
  },

  // Import validation scoped to source files only
  {
    ...importX.flatConfigs.recommended,
    files: importCheckedFiles,
    settings: {
      ...importX.flatConfigs.recommended.settings,
      // Docusaurus ships its client code as .js files that contain JSX, which
      // the import plugin cannot parse, so it cannot list their exports.
      "import-x/ignore": ["node_modules/@docusaurus/"],
    },
  },

  // These import rules flag styles this codebase uses on purpose, such as one
  // icon per import line and the default imports of clsx and axios.
  {
    files: importCheckedFiles,
    rules: {
      "import-x/no-duplicates": "off",
      "import-x/no-named-as-default": "off",
      "import-x/no-named-as-default-member": "off",
    },
  },

  // TypeScript already checks that named imports exist, and the import plugin
  // cannot see type-only exports, so import-x/named reports false positives.
  {
    files: ["src/**/*.{ts,tsx}", "utils/**/*.ts"],
    rules: {
      "import-x/named": "off",
    },
  },

  // React and accessibility rules scoped to source files.
  // eslint-plugin-react 7.37.5 calls rule APIs that ESLint 10 removed, so
  // fixupPluginRules() restores them. Remove the wrapper, and the plugin's
  // "overrides" entry in package.json, once it releases ESLint 10 support.
  {
    files: ["src/**/*.{js,jsx,ts,tsx}", "test/**/*.{js,jsx}"],
    ...reactPlugin.configs.flat.recommended,
    plugins: {
      react: fixupPluginRules(reactPlugin),
    },
    settings: {
      react: { version: "detect" },
    },
    rules: {
      ...reactPlugin.configs.flat.recommended.rules,
      "react/prop-types": "off",
      // CSS modules (.module.css) and Docusaurus module aliases cannot be
      // resolved statically — disable rather than require a complex webpack config.
      "import-x/no-unresolved": "off",
    },
  },
  // eslint-plugin-jsx-a11y 6.10.2 runs on ESLint 10 as is, but declares support
  // only up to ESLint 9, so package.json overrides its peer range.
  {
    files: ["src/**/*.{js,jsx,ts,tsx}"],
    ...jsxA11yPlugin.flatConfigs.recommended,
  },

  // TypeScript files — type-checked linting
  ...tseslint.configs.recommendedTypeChecked.map((config) => ({ ...config, files: typeScriptFiles })),
  {
    files: typeScriptFiles,
    languageOptions: {
      parserOptions: {
        ecmaFeatures: { jsx: true },
        project: "./tsconfig.eslint.json",
        tsconfigRootDir: __dirname,
      },
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all",
          argsIgnorePattern: "^_",
          caughtErrors: "all",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
    },
  },

  // Node.js rules scoped to Docusaurus plugins and utility scripts.
  // Plugin and rules are pulled from flat/recommended; sourceType is left
  // unset here so the base config's "module" sourceType applies — the files
  // in plugins/ and utils/ mix CJS require() and ESM import syntax.
  {
    files: ["plugins/**/*.js", "utils/**/*.js"],
    plugins: {
      n: nPlugin,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: nPlugin.configs["flat/recommended"].languageOptions.globals,
    },
    settings: {
      // Plugins require TypeScript sources, such as src/constants/packs.ts,
      // which Docusaurus loads at build time.
      n: { tryExtensions: [".js", ".json", ".node", ".ts"] },
    },
    rules: {
      ...nPlugin.configs["flat/recommended"].rules,
      "n/no-unpublished-require": "off",
      // The Makefile reads these scripts' exit codes (5 and 7) to fall back
      // to cached data, so process.exit() is part of the build contract.
      "n/no-process-exit": "off",
    },
  },

  // Jest rules for every test file, and Testing Library rules for the tests
  // that render React components.
  { ...jestPlugin.configs["flat/recommended"], files: testFiles },
  { ...testingLibraryPlugin.configs["flat/react"], files: ["src/**/*.test.{js,jsx,ts,tsx}"] },

  // Prettier formatting overrides — must be last to disable conflicting rules
  prettierConfig,
];
