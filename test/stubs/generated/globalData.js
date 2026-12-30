// Stand-in for the global data that Docusaurus plugins write to .docusaurus/ when the site builds. The docs plugin
// entry describes one docs instance at the site root with a single current version, which is enough for the
// @docusaurus/plugin-content-docs/client hooks to work. A test that needs other data mocks the hook it calls.
const globalData = {
  "docusaurus-plugin-content-docs": {
    default: {
      path: "/",
      breadcrumbs: true,
      versions: [
        {
          name: "current",
          label: "latest",
          isLast: true,
          path: "/",
          mainDocId: "index",
          docs: [{ id: "index", path: "/", sidebar: "docs" }],
          draftIds: [],
          sidebars: { docs: { link: { path: "/", label: "index" } } },
        },
      ],
    },
  },
};

export default globalData;
