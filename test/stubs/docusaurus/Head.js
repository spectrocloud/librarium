// Stand-in for @docusaurus/Head. The real Head writes to the document head through react-helmet-async, which needs a
// provider. Tests do not check head tags, so this renders nothing.
export default function Head() {
  return null;
}
