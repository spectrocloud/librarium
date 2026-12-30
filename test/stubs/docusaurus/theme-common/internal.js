// Stand-in for @docusaurus/theme-common/internal. It re-exports the real module, and replaces the hooks that read a
// React context the site provides at runtime.
export * from "@docusaurus/theme-common/lib/internal.js";

export function useNavbarMobileSidebar() {
  return { disabled: false, shouldRender: true, shown: false, toggle: () => {} };
}
