import "@testing-library/jest-dom";

// jsdom does not implement matchMedia, which Docusaurus (for example, the Collapsible animation) and Ant Design call.
// It is assigned, rather than defined, so a test can still replace it. Test files that run in the Node environment,
// such as the plugin tests, have no window, so they skip it.
if (typeof window !== "undefined") {
  window.matchMedia = (query: string): MediaQueryList => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}
