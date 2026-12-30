// Stand-in for @docusaurus/useIsBrowser. Tests run in a browser-like environment after hydration, so this returns
// true. To test the server-rendered output, mock this module to return false.
export default function useIsBrowser() {
  return true;
}
