// Stand-in for @docusaurus/theme-common. It re-exports the real package, and replaces the hooks and components that
// read a React context the site provides at runtime, so a component renders without that context.
import { useThemeConfig } from "@docusaurus/theme-common/lib/index.js";

export * from "@docusaurus/theme-common/lib/index.js";

export function useColorMode() {
  return { colorMode: "light", setColorMode: () => {}, isDarkTheme: false };
}

export function usePrismTheme() {
  return useThemeConfig().prism.theme;
}

// Sets head tags through @docusaurus/Head, so it has nothing to render in a test.
export function PageMetadata() {
  return null;
}
