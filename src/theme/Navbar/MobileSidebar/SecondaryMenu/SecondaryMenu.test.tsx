import React from "react";
import { render, screen, within } from "@testing-library/react";
import { NavbarSecondaryMenuFiller } from "@docusaurus/theme-common";
import { NavbarProvider } from "@docusaurus/theme-common/internal";
import NavbarMobileSidebarSecondaryMenu from "./index";

let mockNavbarItems: Record<string, unknown>[] = [];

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

// A subset of the navbar items in docusaurus.config.js: three section links, one of them a drop-down menu, and two
// right-hand items.
const navbarItems = [
  { type: "dropdown", label: "Products", position: "left", items: [{ to: "/vertex/", label: "Palette VerteX" }] },
  { to: "/tutorials/", label: "Tutorials", position: "left" },
  { to: "/api/introduction", label: "API", position: "left" },
  {
    type: "html",
    position: "right",
    value: '<a href="https://docs.spectrocloud.com/release-notes/">Release Notes</a>',
  },
  { href: "https://github.com/spectrocloud/librarium", position: "right", "aria-label": "GitHub repository" },
];

// Stands in for the docs sidebar, which a docs page places in the secondary menu.
function DocsSidebar() {
  return (
    <nav aria-label="Docs sidebar">
      <a href="/clusters/">Clusters</a>
    </nav>
  );
}

// The navbar provides the secondary menu context. On a docs page, the docs layout fills the secondary menu with the
// docs sidebar.
function renderSecondaryMenu() {
  return render(
    <NavbarProvider>
      <NavbarSecondaryMenuFiller component={DocsSidebar} props={{}} />
      <NavbarMobileSidebarSecondaryMenu />
    </NavbarProvider>
  );
}

// The panel and the strip have no role. Their CSS module classes lay them out, so they are found by class name.
function getByClassName(className: string) {
  return screen.getByText((_content, element) => element?.classList.contains(className) ?? false);
}

describe("NavbarMobileSidebarSecondaryMenu", () => {
  beforeEach(() => {
    mockNavbarItems = navbarItems;
    window.history.pushState({}, "", "/clusters/");
  });

  afterEach(() => {
    window.history.pushState({}, "", "/");
  });

  it("renders the theme's secondary menu with the back button and the docs sidebar", async () => {
    renderSecondaryMenu();

    expect(await screen.findByRole("navigation", { name: "Docs sidebar" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "← Back to main menu" })).toBeInTheDocument();
  });

  it("adds a strip of section links to the secondary menu", async () => {
    renderSecondaryMenu();
    await screen.findByRole("navigation", { name: "Docs sidebar" });

    const sectionLinks = screen.getByRole("list");
    expect(sectionLinks).toHaveClass("menu__list", "mobileMenu");
    expect(within(sectionLinks).getByRole("button", { name: "Products" })).toBeInTheDocument();
    expect(
      within(sectionLinks)
        .getAllByRole("link")
        .map((link) => link.textContent)
    ).toEqual(["Tutorials", "API"]);
    expect(screen.queryByRole("link", { name: "Release Notes" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "GitHub repository" })).not.toBeInTheDocument();
  });

  it("places the section links in a strip after the docs sidebar, inside the secondary panel", async () => {
    renderSecondaryMenu();
    const docsSidebar = await screen.findByRole("navigation", { name: "Docs sidebar" });

    const panel = getByClassName("secondaryPanel");
    const strip = getByClassName("mobilePrimaryMenu");
    expect(panel).toContainElement(docsSidebar);
    expect(panel).toContainElement(strip);
    expect(strip).toContainElement(screen.getByRole("list"));
    expect(strip).not.toContainElement(docsSidebar);
    expect(docsSidebar.compareDocumentPosition(strip) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("renders an empty strip when the navbar has no section links", async () => {
    mockNavbarItems = navbarItems.filter((item) => item.position === "right");
    renderSecondaryMenu();
    await screen.findByRole("navigation", { name: "Docs sidebar" });

    expect(screen.getByRole("list")).toBeEmptyDOMElement();
  });
});
