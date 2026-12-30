import "@testing-library/jest-dom";

// jsdom does not implement matchMedia, which Docusaurus (for example, the Collapsible animation) and Ant Design call.
// It is assigned, rather than defined, so a test can still replace it.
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
