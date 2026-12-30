# Test Stubs for Docusaurus

Jest cannot load parts of Docusaurus that need a built site, such as the router, the site config that Docusaurus
generates in `.docusaurus/`, and React contexts that only the running site provides. `jest.config.js` maps the
Docusaurus aliases so that a test can load a swizzled component, or any component, without mocking those parts itself.
The following table shows where each alias resolves.

| **Alias**                                       | **Resolves to, in order**                                                                               |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `@theme/X`                                      | The swizzled component in `src/theme/X`, then `test/stubs/theme/X`, then the Docusaurus theme component |
| `@theme-original/X`, `@theme-init/X`            | `test/stubs/theme/X`, then the Docusaurus theme component                                               |
| `@docusaurus/X`                                 | `test/stubs/docusaurus/X`, then the Docusaurus client API or package                                    |
| `@generated/X`                                  | `test/stubs/generated/X`                                                                                |
| `@site/src/generated/X`                         | `test/stubs/site-generated/X`                                                                           |
| `@site/_partials`, `@site/versioned_partials/X` | `test/stubs/site-generated/partials.js`                                                                 |
| `@site/X`                                       | `X` at the repository root                                                                              |

Most aliases resolve to the real Docusaurus code, so a test exercises the same theme components, hooks, and helpers as
the site. The stubs replace only these:

- `docusaurus/Link`, `docusaurus/router`, and `docusaurus/Head`, which need React Router or react-helmet-async. `router`
  reads the URL of the test page, so a test sets the current page with `window.history.pushState({}, "", "/path/")`.

- `docusaurus/useIsBrowser`, which returns `true`, as on the site after hydration.

- The hooks in `docusaurus/theme-common` and `docusaurus/theme-common/internal` that read a site-wide React context,
  such as `useColorMode`.

- `theme/Layout` and `theme/IdealImage`, which need the full site or a webpack loader.

- `generated/*`, the files Docusaurus writes to `.docusaurus/`. `generated/docusaurus.config.js` mirrors the values in
  `docusaurus.config.js` that components read through `useThemeConfig()`.

- `site-generated/packCveImports.js` and `site-generated/partials.js`, which stand in for the files that
  `npm run pack-cves` and `npm run generate-partials` write before a build. Git ignores those files, and the partials
  depend on MDX files that Jest cannot load.

To change what a stub returns in one test file, mock that module in the test and keep the rest of it, as in the
following example.

```js
jest.mock("@docusaurus/useIsBrowser", () => () => false);

jest.mock("@docusaurus/theme-common", () => ({
  ...jest.requireActual("@docusaurus/theme-common"),
  useColorMode: () => ({ colorMode: "dark", setColorMode: () => {}, isDarkTheme: true }),
}));
```

`test/docusaurus-contract.test.js` fails when a Docusaurus upgrade removes a component that `src/theme` swizzles, a name
that a stub exports, or a module that a `generated/` stub stands in for. Update the swizzled component or the stub when
the test fails after an upgrade. The test also fails when a stub in `docusaurus/` or `theme/` is missing from its
`stubs` list, so add each new stub to that list.
