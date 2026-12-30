// Stand-in for the site config that Docusaurus writes to .docusaurus/ from docusaurus.config.js. It holds only the
// values that the code under test reads, such as useThemeConfig() in the swizzled components. Keep these values in
// step with docusaurus.config.js.
import { themes } from "prism-react-renderer";

const siteConfig = {
  title: "Palette",
  tagline: "Palette",
  url: "https://docs.spectrocloud.com",
  baseUrl: "/",
  trailingSlash: true,
  future: { experimental_router: "browser" },
  customFields: {},
  themeConfig: {
    colorMode: { defaultMode: "light", disableSwitch: false, respectPrefersColorScheme: false },
    docs: {
      sidebar: { hideable: false, autoCollapseCategories: true },
    },
    navbar: { items: [] },
    prism: {
      defaultLanguage: "json",
      theme: themes.oceanicNext,
      darkTheme: themes.dracula,
      additionalLanguages: [],
      magicComments: [
        {
          className: "theme-code-block-highlighted-line",
          line: "highlight-next-line",
          block: { start: "highlight-start", end: "highlight-end" },
        },
      ],
    },
  },
};

export default siteConfig;
