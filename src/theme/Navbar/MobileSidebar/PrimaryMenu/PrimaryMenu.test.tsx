import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import NavbarMobilePrimaryMenu from "./index";

// The navbar item config, as docusaurus.config.js sets it.
type NavbarItemConfig = Record<string, unknown>;

let mockNavbarItems: NavbarItemConfig[] = [];
const mockToggle = jest.fn();

// The navbar items come from docusaurus.config.js through useThemeConfig(), so each test sets its own items.
jest.mock("@docusaurus/theme-common", () => {
  const actual = jest.requireActual<typeof import("@docusaurus/theme-common")>("@docusaurus/theme-common");
  return {
    ...actual,
    useThemeConfig: () => {
      const themeConfig = actual.useThemeConfig();
      return { ...themeConfig, navbar: { ...themeConfig.navbar, items: mockNavbarItems } };
    },
  };
});

// Selecting an item closes the mobile sidebar through its toggle, which the test observes.
jest.mock("@docusaurus/theme-common/internal", () => ({
  ...jest.requireActual<typeof import("@docusaurus/theme-common/internal")>("@docusaurus/theme-common/internal"),
  useNavbarMobileSidebar: () => ({ disabled: false, shouldRender: true, shown: true, toggle: mockToggle }),
}));

// The real version menu passes isActive, a NavLink option, to @docusaurus/Link. The shared Link stub renders it onto the
// anchor, and React warns about the unknown prop. A marker stands in for the real menu, behind the swizzled wrapper.
jest.mock("@theme-original/NavbarItem/DocsVersionDropdownNavbarItem", () => ({
  __esModule: true,
  default: function MockDocsVersionDropdownNavbarItem({ docsPluginId }: { docsPluginId: string }) {
    return <nav aria-label={`${docsPluginId} versions`} />;
  },
}));

// A subset of the navbar items in docusaurus.config.js, with the defaults that Docusaurus adds when it validates them.
const tutorialsItem = { to: "/tutorials/", label: "Tutorials", position: "left" };
const apiItem = { to: "/api/introduction", label: "API", position: "left", hideOnHomepage: true };
const releaseNotesItem = {
  type: "html",
  position: "right",
  value: '<a href="https://docs.spectrocloud.com/release-notes/">Release Notes</a>',
};
const gitHubItem = {
  href: "https://github.com/spectrocloud/librarium",
  position: "right",
  className: "header-github-link",
  "aria-label": "GitHub repository",
};
const paletteVersionsItem = {
  type: "docsVersionDropdown",
  position: "left",
  docsPluginId: "default",
  dropdownItemsBefore: [],
  dropdownItemsAfter: [],
};
// Docusaurus places an item without a position on the right.
const glossaryItem = { to: "/glossary-all/", label: "Glossary" };

const navbarItems: NavbarItemConfig[] = [
  tutorialsItem,
  apiItem,
  releaseNotesItem,
  gitHubItem,
  paletteVersionsItem,
  glossaryItem,
];

describe("NavbarMobilePrimaryMenu", () => {
  beforeEach(() => {
    mockNavbarItems = navbarItems;
    mockToggle.mockClear();
    window.history.pushState({}, "", "/clusters/");
  });

  afterEach(() => {
    window.history.pushState({}, "", "/");
  });

  it("renders every navbar item in the main mobile menu", () => {
    render(<NavbarMobilePrimaryMenu className="" />);

    const menu = screen.getByRole("list");
    expect(within(menu).getByRole("link", { name: "Tutorials" })).toHaveAttribute("href", "/tutorials/");
    expect(within(menu).getByRole("link", { name: "API" })).toHaveAttribute("href", "/api/introduction");
    expect(within(menu).getByRole("link", { name: "Release Notes" })).toBeInTheDocument();
    expect(within(menu).getByRole("link", { name: "GitHub repository" })).toBeInTheDocument();
    expect(within(menu).getByRole("navigation", { name: "default versions" })).toBeInTheDocument();
    expect(within(menu).getByRole("link", { name: "Glossary" })).toBeInTheDocument();
  });

  it("renders the items as mobile menu links", () => {
    render(<NavbarMobilePrimaryMenu className="" />);

    const firstItem = screen.getAllByRole("listitem")[0];
    expect(firstItem).toHaveClass("menu__list-item");
    expect(within(firstItem).getByRole("link", { name: "Tutorials" })).toHaveClass("menu__link");
    expect(within(firstItem).getByRole("link", { name: "Tutorials" })).not.toHaveClass("navbar__link");
  });

  it("renders only the left-hand section links when sectionLinksOnly is set", () => {
    render(<NavbarMobilePrimaryMenu className="" sectionLinksOnly />);

    const menu = screen.getByRole("list");
    expect(
      within(menu)
        .getAllByRole("link")
        .map((link) => link.textContent)
    ).toEqual(["Tutorials", "API"]);
    expect(within(menu).queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("renders no items when the navbar has no section links", () => {
    mockNavbarItems = [releaseNotesItem, gitHubItem, paletteVersionsItem, glossaryItem];
    render(<NavbarMobilePrimaryMenu className="" sectionLinksOnly />);

    expect(screen.getByRole("list")).toBeEmptyDOMElement();
  });

  it("leaves out hideOnHomepage items on the homepage", () => {
    window.history.pushState({}, "", "/");
    render(<NavbarMobilePrimaryMenu className="" sectionLinksOnly />);

    expect(screen.getByRole("link", { name: "Tutorials" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "API" })).not.toBeInTheDocument();
  });

  it("closes the mobile sidebar when an item is selected", () => {
    render(<NavbarMobilePrimaryMenu className="" />);
    expect(mockToggle).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("link", { name: "Tutorials" }));
    expect(mockToggle).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("link", { name: "GitHub repository" }));
    expect(mockToggle).toHaveBeenCalledTimes(2);
  });

  it("adds the class name to the menu list", () => {
    render(<NavbarMobilePrimaryMenu className="mobileMenu" />);

    expect(screen.getByRole("list")).toHaveClass("menu__list mobileMenu", { exact: true });
  });

  it("gives the menu list only its own class when no class name is given", () => {
    // The theme's mobile sidebar renders the primary menu without props, although the type requires a class name.
    const ThemePrimaryMenu = NavbarMobilePrimaryMenu as React.ComponentType;
    render(<ThemePrimaryMenu />);

    expect(screen.getByRole("list")).toHaveClass("menu__list", { exact: true });
  });
});
