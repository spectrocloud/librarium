import React from "react";
import { render, screen } from "@testing-library/react";
import { Context as DocusaurusContext } from "@docusaurus/core/lib/client/docusaurusContext";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import DocsVersionDropdownNavbarItem from "@theme/NavbarItem/DocsVersionDropdownNavbarItem";

// The real version menu passes isActive, a NavLink option, to @docusaurus/Link. The shared Link stub renders it onto the
// anchor, and React warns about the unknown prop. A marker stands in for the real menu and shows the props it received.
jest.mock("@theme-original/NavbarItem/DocsVersionDropdownNavbarItem", () => ({
  __esModule: true,
  default: function MockDocsVersionDropdownNavbarItem({ docsPluginId, mobile, className, dropdownItemsAfter = [] }) {
    return (
      <nav aria-label={`${docsPluginId} versions`} data-mobile={mobile ? "true" : "false"} className={className}>
        {dropdownItemsAfter.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    );
  },
}));

function docsPlugin(path) {
  return {
    path,
    breadcrumbs: true,
    versions: [
      {
        name: "current",
        label: "latest",
        isLast: true,
        path,
        mainDocId: "introduction",
        docs: [{ id: "introduction", path, sidebar: "docs" }],
        draftIds: [],
        sidebars: {},
      },
    ],
  };
}

// The two docs plugins from docusaurus.config.js that have a version drop-down menu: the Palette docs at the site
// root, and the API docs under /api.
const sitePlugins = { default: docsPlugin("/"), api: docsPlugin("/api") };

// Supplies the docs plugins' global data, which useActivePluginAndVersion() matches against the current page.
function WithDocsPlugins({ docsPlugins, children }) {
  const context = useDocusaurusContext();
  const globalData = { ...context.globalData, "docusaurus-plugin-content-docs": docsPlugins };
  return <DocusaurusContext.Provider value={{ ...context, globalData }}>{children}</DocusaurusContext.Provider>;
}

function renderDropdown(props, docsPlugins = sitePlugins) {
  return render(
    <WithDocsPlugins docsPlugins={docsPlugins}>
      <DocsVersionDropdownNavbarItem {...props} />
    </WithDocsPlugins>
  );
}

describe("DocsVersionDropdownNavbarItem", () => {
  afterEach(() => {
    window.history.pushState({}, "", "/");
  });

  it("renders the API version menu on an API page", () => {
    window.history.pushState({}, "", "/api/introduction/");
    renderDropdown({ docsPluginId: "api" });

    expect(screen.getByRole("navigation", { name: "api versions" })).toBeInTheDocument();
  });

  it("leaves out the Palette docs version menu on an API page", () => {
    window.history.pushState({}, "", "/api/introduction/");
    renderDropdown({ docsPluginId: "default" });

    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("renders the Palette docs version menu on a Palette docs page", () => {
    window.history.pushState({}, "", "/clusters/");
    renderDropdown({ docsPluginId: "default" });

    expect(screen.getByRole("navigation", { name: "default versions" })).toBeInTheDocument();
  });

  it("leaves out the API version menu on a Palette docs page", () => {
    window.history.pushState({}, "", "/clusters/");
    renderDropdown({ docsPluginId: "api" });

    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("renders nothing on a page that no docs plugin serves", () => {
    window.history.pushState({}, "", "/blog/");
    renderDropdown({ docsPluginId: "api" }, { api: docsPlugin("/api") });

    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("renders the desktop version menu for a desktop navbar item", () => {
    window.history.pushState({}, "", "/api/introduction/");
    renderDropdown({ docsPluginId: "api" });

    expect(screen.getByRole("navigation", { name: "api versions" })).toHaveAttribute("data-mobile", "false");
  });

  it("passes every item prop to the theme version menu", () => {
    window.history.pushState({}, "", "/api/introduction/");
    renderDropdown({
      docsPluginId: "api",
      mobile: true,
      className: "api-version-menu",
      dropdownItemsAfter: [{ href: "https://docs.spectrocloud.com/", label: "Archived versions" }],
    });

    const menu = screen.getByRole("navigation", { name: "api versions" });
    expect(menu).toHaveAttribute("data-mobile", "true");
    expect(menu).toHaveClass("api-version-menu");
    expect(screen.getByRole("link", { name: "Archived versions" })).toHaveAttribute(
      "href",
      "https://docs.spectrocloud.com/"
    );
  });
});
