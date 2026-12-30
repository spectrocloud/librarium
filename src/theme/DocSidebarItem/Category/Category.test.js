import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { useThemeConfig } from "@docusaurus/theme-common";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { DocSidebarItemsExpandedStateProvider } from "@docusaurus/plugin-content-docs/client";
import DocSidebarItems from "@theme/DocSidebarItems";
import DocSidebarItemCategory from "@theme/DocSidebarItem/Category";

// The site config turns autoCollapseCategories on. This lets one test turn it off and keeps the real config otherwise.
jest.mock("@docusaurus/theme-common", () => {
  const actual = jest.requireActual("@docusaurus/theme-common");
  return { ...actual, useThemeConfig: jest.fn(actual.useThemeConfig) };
});

// Lets a test render the sidebar as the server does, before React hydrates the page.
jest.mock("@docusaurus/useIsBrowser", () => ({ __esModule: true, default: jest.fn() }));

const { useThemeConfig: actualUseThemeConfig } = jest.requireActual("@docusaurus/theme-common");

beforeEach(() => {
  useThemeConfig.mockImplementation(actualUseThemeConfig);
  useIsBrowser.mockReturnValue(true);
});

const createCluster = { type: "link", label: "Create a Cluster", href: "/clusters/create/" };
const importCluster = { type: "link", label: "Import a Cluster", href: "/clusters/import/" };
const profileTypes = { type: "link", label: "Profile Types", href: "/profiles/types/" };

function category(overrides = {}) {
  return {
    type: "category",
    label: "Clusters",
    collapsible: true,
    collapsed: true,
    items: [createCluster],
    ...overrides,
  };
}

const profilesCategory = (overrides = {}) =>
  category({ label: "Cluster Profiles", items: [profileTypes], ...overrides });

// Renders the items through the real theme DocSidebarItems, which provides the expanded state that sibling categories
// share and renders each item with the swizzled DocSidebarItem components. navigateTo rerenders the sidebar for a new
// active page, as the site does when the reader follows a link.
function renderSidebar(items, options = {}) {
  const sidebar = ({ activePath = "/getting-started/", onItemClick } = {}) => (
    <ul>
      <DocSidebarItems items={items} activePath={activePath} level={1} onItemClick={onItemClick} />
    </ul>
  );
  const { rerender } = render(sidebar(options));
  return { navigateTo: (activePath) => rerender(sidebar({ ...options, activePath })) };
}

// Categories nest, so the list items of every parent category contain the label too. The category's own list item is
// the innermost one.
function getListItemOf(element) {
  return screen
    .getAllByRole("listitem")
    .filter((item) => item.contains(element))
    .at(-1);
}

// The icon wrapper is a div with no role or text of its own, so the test finds it by its CSS module class.
function getIconWrapper(element) {
  return within(element).getByText((_, node) => node?.classList.contains("categoryItem") ?? false);
}

// The row that holds the category label (and the caret) is a div with no role. Infima and the site's sidebar styles
// target it by its menu__list-item-collapsible class, so the test finds it the same way. Use it only on a category
// whose pages are all links: an expanded nested category has a row of its own.
function getLabelRow(listItem) {
  return within(listItem).getByText((_, node) => node?.classList.contains("menu__list-item-collapsible") ?? false);
}

// Clicks the element and returns whether the browser would follow the link, that is, whether no handler canceled the
// click. jsdom cannot load another page and logs an error when a clicked link would, so the helper cancels the click
// itself once the sidebar has handled it.
function click(element) {
  let followed = false;
  const cancelNavigation = (event) => {
    followed = !event.defaultPrevented;
    event.preventDefault();
  };
  window.addEventListener("click", cancelNavigation);
  fireEvent.click(element);
  window.removeEventListener("click", cancelNavigation);
  return followed;
}

const caretName = (label) => `Toggle the collapsible sidebar category '${label}'`;

describe("DocSidebarItem/Category", () => {
  describe("label and link", () => {
    it("links a category that has its own page to that page", () => {
      renderSidebar([category({ href: "/clusters/" })]);

      const link = screen.getByRole("link", { name: "Clusters" });
      expect(link).toHaveAttribute("href", "/clusters/");
      expect(link).toHaveClass("menu__link", "menu__link--sublist");
      expect(link).not.toHaveClass("menu__link--sublist-caret");
    });

    it("links a collapsible category without its own page to # and styles the label as the caret", () => {
      renderSidebar([category()]);

      const link = screen.getByRole("link", { name: "Clusters" });
      expect(link).toHaveAttribute("href", "#");
      expect(link).toHaveClass("menu__link", "menu__link--sublist", "menu__link--sublist-caret");
    });

    it("keeps the category's own page as the link in the server-rendered sidebar", () => {
      useIsBrowser.mockReturnValue(false);

      renderSidebar([category({ href: "/clusters/" })]);

      expect(screen.getByRole("link", { name: "Clusters" })).toHaveAttribute("href", "/clusters/");
    });

    it("adds the level class and the item's own class name to the category list item", () => {
      renderSidebar([category({ className: "sidebar-tutorials", collapsed: false })]);

      const listItem = getListItemOf(screen.getByRole("link", { name: "Clusters" }));
      expect(listItem).toHaveClass(
        "theme-doc-sidebar-item-category",
        "theme-doc-sidebar-item-category-level-1",
        "menu__list-item",
        "sidebar-tutorials"
      );
    });

    it("renders its pages one level deeper", () => {
      renderSidebar([
        category({
          collapsed: false,
          items: [createCluster, category({ label: "Cluster Management", collapsed: false, items: [importCluster] })],
        }),
      ]);

      expect(getListItemOf(screen.getByRole("link", { name: "Create a Cluster" }))).toHaveClass(
        "theme-doc-sidebar-item-link-level-2"
      );
      expect(getListItemOf(screen.getByRole("link", { name: "Cluster Management" }))).toHaveClass(
        "theme-doc-sidebar-item-category-level-2"
      );
      expect(getListItemOf(screen.getByRole("link", { name: "Import a Cluster" }))).toHaveClass(
        "theme-doc-sidebar-item-link-level-3"
      );
    });

    it("passes extra props, such as the tab index from a collapsed parent, to the category link", () => {
      render(
        <ul>
          <DocSidebarItemsExpandedStateProvider>
            <DocSidebarItemCategory
              item={category({ href: "/clusters/" })}
              activePath="/getting-started/"
              level={2}
              index={0}
              tabIndex={-1}
            />
          </DocSidebarItemsExpandedStateProvider>
        </ul>
      );

      expect(screen.getByRole("link", { name: "Clusters" })).toHaveAttribute("tabindex", "-1");
    });
  });

  describe("collapsing and expanding", () => {
    it("starts collapsed, without rendering its pages, when the sidebar item is collapsed", () => {
      renderSidebar([category()]);

      const link = screen.getByRole("link", { name: "Clusters" });
      expect(link).toHaveAttribute("aria-expanded", "false");
      expect(getListItemOf(link)).toHaveClass("menu__list-item--collapsed");
      expect(screen.queryByRole("link", { name: "Create a Cluster" })).not.toBeInTheDocument();
    });

    it("starts expanded, with its pages shown in a menu list, when the sidebar item is not collapsed", () => {
      renderSidebar([category({ collapsed: false })]);

      const link = screen.getByRole("link", { name: "Clusters" });
      expect(link).toHaveAttribute("aria-expanded", "true");
      expect(getListItemOf(link)).not.toHaveClass("menu__list-item--collapsed");
      const pages = within(getListItemOf(link)).getByRole("list");
      expect(pages).toHaveClass("menu__list");
      expect(within(pages).getByRole("link", { name: "Create a Cluster" })).toBeInTheDocument();
    });

    it("toggles a category without its own page when the label is clicked, without navigating", async () => {
      renderSidebar([category()]);
      const link = screen.getByRole("link", { name: "Clusters" });

      // The label only links to #, so the category cancels the click rather than let the page jump to the top.
      expect(click(link)).toBe(false);
      expect(link).toHaveAttribute("aria-expanded", "true");
      expect(getListItemOf(link)).not.toHaveClass("menu__list-item--collapsed");
      expect(await screen.findByRole("link", { name: "Create a Cluster" })).toBeInTheDocument();

      expect(click(link)).toBe(false);
      expect(link).toHaveAttribute("aria-expanded", "false");
      expect(getListItemOf(link)).toHaveClass("menu__list-item--collapsed");
    });

    it("expands a category with its own page when the label is clicked, and lets the link navigate", () => {
      renderSidebar([category({ href: "/clusters/" })]);
      const link = screen.getByRole("link", { name: "Clusters" });

      expect(click(link)).toBe(true);
      expect(link).toHaveAttribute("aria-expanded", "true");

      // Following the link again keeps the category open rather than toggling it.
      click(link);
      expect(link).toHaveAttribute("aria-expanded", "true");
      expect(getListItemOf(link)).not.toHaveClass("menu__list-item--collapsed");
    });

    it("toggles a category with its own page from a separate caret button named after the category", () => {
      const onItemClick = jest.fn();
      renderSidebar([category({ href: "/clusters/" })], { onItemClick });
      const link = screen.getByRole("link", { name: "Clusters" });
      const caret = screen.getByRole("button", { name: caretName("Clusters") });
      // Infima draws the caret arrow from the menu__caret class, and the site's CSS restyles it.
      expect(caret).toHaveClass("clean-btn", "menu__caret");

      click(caret);
      expect(link).toHaveAttribute("aria-expanded", "true");
      expect(getListItemOf(link)).not.toHaveClass("menu__list-item--collapsed");

      click(caret);
      expect(link).toHaveAttribute("aria-expanded", "false");
      expect(getListItemOf(link)).toHaveClass("menu__list-item--collapsed");

      // The caret only opens and closes the category. It is not a sidebar navigation.
      expect(onItemClick).not.toHaveBeenCalled();
    });

    it("has no caret button when the label itself toggles the category", () => {
      renderSidebar([category()]);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("takes its pages out of the tab order while it is collapsed", () => {
      renderSidebar([category({ collapsed: false })]);
      const page = screen.getByRole("link", { name: "Create a Cluster" });
      expect(page).toHaveAttribute("tabindex", "0");

      click(screen.getByRole("link", { name: "Clusters" }));

      expect(page).toHaveAttribute("tabindex", "-1");
    });
  });

  describe("active category", () => {
    it("starts expanded and marked active, with the active page marked inside it, when it contains the active page", () => {
      renderSidebar([category({ href: "/clusters/", items: [createCluster, importCluster] })], {
        activePath: "/clusters/create/",
      });

      const link = screen.getByRole("link", { name: "Clusters" });
      expect(link).toHaveAttribute("aria-expanded", "true");
      expect(link).toHaveClass("menu__link--active");
      expect(link).not.toHaveAttribute("aria-current");
      // Only the row of the category whose own page is open is highlighted, not the row of every category above it.
      expect(getLabelRow(getListItemOf(link))).not.toHaveClass("menu__list-item-collapsible--active");

      const activePage = screen.getByRole("link", { name: "Create a Cluster" });
      expect(activePage).toHaveAttribute("aria-current", "page");
      expect(activePage).toHaveClass("menu__link--active");
      expect(screen.getByRole("link", { name: "Import a Cluster" })).not.toHaveAttribute("aria-current");
    });

    it("marks the category link as the current page, and highlights its row, when its own page is the active path", () => {
      renderSidebar([category({ href: "/clusters/" })], { activePath: "/clusters/" });

      const link = screen.getByRole("link", { name: "Clusters" });
      expect(link).toHaveAttribute("aria-current", "page");
      expect(link).toHaveClass("menu__link--active");
      expect(link).toHaveAttribute("aria-expanded", "true");
      expect(getLabelRow(getListItemOf(link))).toHaveClass("menu__list-item-collapsible--active");
    });

    it("is neither active nor the current page when the active path is elsewhere", () => {
      renderSidebar([category({ href: "/clusters/" })]);

      const link = screen.getByRole("link", { name: "Clusters" });
      expect(link).not.toHaveClass("menu__link--active");
      expect(link).not.toHaveAttribute("aria-current");
      expect(getLabelRow(getListItemOf(link))).not.toHaveClass("menu__list-item-collapsible--active");
    });

    it("expands when the reader navigates to one of its pages", async () => {
      const { navigateTo } = renderSidebar([category()]);
      const link = screen.getByRole("link", { name: "Clusters" });
      expect(link).toHaveAttribute("aria-expanded", "false");

      navigateTo("/clusters/create/");

      expect(link).toHaveAttribute("aria-expanded", "true");
      expect(link).toHaveClass("menu__link--active");
      expect(await screen.findByRole("link", { name: "Create a Cluster" })).toBeInTheDocument();
    });

    it("lets the reader collapse a category that contains the active page", () => {
      renderSidebar([category()], { activePath: "/clusters/create/" });
      const link = screen.getByRole("link", { name: "Clusters" });

      click(link);

      expect(link).toHaveAttribute("aria-expanded", "false");
      expect(getListItemOf(link)).toHaveClass("menu__list-item--collapsed");
    });
  });

  describe("auto-collapsing sibling categories", () => {
    const siblings = () => [category(), profilesCategory()];

    it("collapses an expanded sibling when another category expands", () => {
      renderSidebar(siblings());
      const clusters = screen.getByRole("link", { name: "Clusters" });
      const profiles = screen.getByRole("link", { name: "Cluster Profiles" });

      click(clusters);
      expect(clusters).toHaveAttribute("aria-expanded", "true");

      click(profiles);

      expect(profiles).toHaveAttribute("aria-expanded", "true");
      expect(clusters).toHaveAttribute("aria-expanded", "false");
      expect(getListItemOf(clusters)).toHaveClass("menu__list-item--collapsed");
    });

    it("collapses an expanded sibling when a category with its own page expands from its caret", () => {
      renderSidebar([category({ href: "/clusters/" }), profilesCategory({ collapsed: false })]);
      const profiles = screen.getByRole("link", { name: "Cluster Profiles" });
      expect(profiles).toHaveAttribute("aria-expanded", "true");

      click(screen.getByRole("button", { name: caretName("Clusters") }));

      expect(screen.getByRole("link", { name: "Clusters" })).toHaveAttribute("aria-expanded", "true");
      expect(profiles).toHaveAttribute("aria-expanded", "false");
    });

    it("leaves expanded siblings open when a category collapses", () => {
      renderSidebar([category({ collapsed: false }), profilesCategory({ collapsed: false })]);
      const clusters = screen.getByRole("link", { name: "Clusters" });
      const profiles = screen.getByRole("link", { name: "Cluster Profiles" });

      click(profiles);

      expect(profiles).toHaveAttribute("aria-expanded", "false");
      expect(clusters).toHaveAttribute("aria-expanded", "true");
      expect(screen.getByRole("link", { name: "Create a Cluster" })).toBeInTheDocument();
    });

    it("collapses the expanded sibling when the reader navigates to a page in another category", async () => {
      const { navigateTo } = renderSidebar(siblings(), { activePath: "/clusters/create/" });
      const clusters = screen.getByRole("link", { name: "Clusters" });
      const profiles = screen.getByRole("link", { name: "Cluster Profiles" });
      expect(clusters).toHaveAttribute("aria-expanded", "true");

      navigateTo("/profiles/types/");

      expect(profiles).toHaveAttribute("aria-expanded", "true");
      expect(await screen.findByRole("link", { name: "Profile Types" })).toBeInTheDocument();
      expect(clusters).toHaveAttribute("aria-expanded", "false");
      expect(getListItemOf(clusters)).toHaveClass("menu__list-item--collapsed");
    });

    it("leaves siblings expanded when autoCollapseCategories is off", () => {
      useThemeConfig.mockImplementation(() => {
        const config = actualUseThemeConfig();
        return {
          ...config,
          docs: { ...config.docs, sidebar: { ...config.docs.sidebar, autoCollapseCategories: false } },
        };
      });
      renderSidebar(siblings());
      const clusters = screen.getByRole("link", { name: "Clusters" });
      const profiles = screen.getByRole("link", { name: "Cluster Profiles" });

      click(clusters);
      click(profiles);

      expect(clusters).toHaveAttribute("aria-expanded", "true");
      expect(profiles).toHaveAttribute("aria-expanded", "true");
    });

    it("keeps a sibling that is expanded by default open when the active category starts expanded", () => {
      renderSidebar([category({ label: "Architecture", collapsed: false, items: [importCluster] }), category()], {
        activePath: "/clusters/create/",
      });

      expect(screen.getByRole("link", { name: "Architecture" })).toHaveAttribute("aria-expanded", "true");
      expect(screen.getByRole("link", { name: "Clusters" })).toHaveAttribute("aria-expanded", "true");
    });

    it("does not collapse a sibling that is not collapsible", () => {
      renderSidebar([category({ label: "Architecture", collapsible: false, items: [importCluster] }), category()]);

      click(screen.getByRole("link", { name: "Clusters" }));

      const architecture = screen.getByText("Architecture");
      expect(getListItemOf(architecture)).not.toHaveClass("menu__list-item--collapsed");
      expect(screen.getByRole("link", { name: "Import a Cluster" })).toBeInTheDocument();
    });

    it("keeps the parent category open when a nested category expands", () => {
      renderSidebar([
        category({
          collapsed: false,
          items: [category({ label: "Cluster Management", items: [importCluster] })],
        }),
      ]);
      const clusters = screen.getByRole("link", { name: "Clusters" });

      click(screen.getByRole("link", { name: "Cluster Management" }));

      expect(screen.getByRole("link", { name: "Cluster Management" })).toHaveAttribute("aria-expanded", "true");
      expect(clusters).toHaveAttribute("aria-expanded", "true");
    });
  });

  describe("non-collapsible categories", () => {
    it("renders a category without its own page as a plain title with its pages always shown", () => {
      const onItemClick = jest.fn();
      renderSidebar([category({ collapsible: false })], { onItemClick });

      const title = screen.getByText("Clusters");
      expect(title).toHaveClass("menu__link", "sidebar-category-title");
      expect(title).not.toHaveClass("active");
      // The site's hover style for a title row matches .menu__list-item-collapsible:has(.sidebar-category-title), the
      // class that getLabelRow finds the row by.
      expect(getLabelRow(getListItemOf(title))).toContainElement(title);
      expect(screen.queryByRole("link", { name: "Clusters" })).not.toBeInTheDocument();
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(getListItemOf(title)).not.toHaveClass("menu__list-item--collapsed");
      expect(screen.getByRole("link", { name: "Create a Cluster" })).toBeInTheDocument();

      click(title);
      expect(onItemClick).not.toHaveBeenCalled();
      expect(screen.getByRole("link", { name: "Create a Cluster" })).toBeInTheDocument();
    });

    it("styles the title as active when it contains the active page", () => {
      renderSidebar([category({ collapsible: false })], { activePath: "/clusters/create/" });

      expect(screen.getByText("Clusters")).toHaveClass("menu__link", "sidebar-category-title", "active");
    });

    it("renders a category with its own page as a plain link, with no caret or expanded state", () => {
      const onItemClick = jest.fn();
      const item = category({ href: "/clusters/", collapsible: false });
      renderSidebar([item], { onItemClick });

      const link = screen.getByRole("link", { name: "Clusters" });
      expect(link).toHaveAttribute("href", "/clusters/");
      expect(link).not.toHaveAttribute("aria-expanded");
      expect(link).not.toHaveClass("menu__link--sublist");
      expect(screen.queryByRole("button")).not.toBeInTheDocument();

      expect(click(link)).toBe(true);
      expect(onItemClick).toHaveBeenCalledWith(item);
      expect(getListItemOf(link)).not.toHaveClass("menu__list-item--collapsed");
      expect(screen.getByRole("link", { name: "Create a Cluster" })).toBeInTheDocument();
    });

    it("shows its pages even when the sidebar item is marked collapsed", () => {
      renderSidebar([category({ href: "/clusters/", collapsible: false, collapsed: true })]);

      expect(getListItemOf(screen.getByRole("link", { name: "Clusters" }))).not.toHaveClass(
        "menu__list-item--collapsed"
      );
      expect(screen.getByRole("link", { name: "Create a Cluster" })).toBeInTheDocument();
    });
  });

  describe("onItemClick", () => {
    it("is called with the category when a category without its own page is clicked", () => {
      const onItemClick = jest.fn();
      const item = category();
      renderSidebar([item], { onItemClick });

      click(screen.getByRole("link", { name: "Clusters" }));

      expect(onItemClick).toHaveBeenCalledTimes(1);
      expect(onItemClick).toHaveBeenCalledWith(item);
    });

    it("is called with the category when a category with its own page is clicked", () => {
      const onItemClick = jest.fn();
      const item = category({ href: "/clusters/" });
      renderSidebar([item], { onItemClick });

      click(screen.getByRole("link", { name: "Clusters" }));

      expect(onItemClick).toHaveBeenCalledWith(item);
    });

    it("is passed down to the category's pages", () => {
      const onItemClick = jest.fn();
      renderSidebar([category({ collapsed: false })], { onItemClick });

      click(screen.getByRole("link", { name: "Create a Cluster" }));

      expect(onItemClick).toHaveBeenCalledWith(createCluster);
    });
  });

  describe("icon", () => {
    it("renders the customProps icon in the category link without changing its accessible name", () => {
      renderSidebar([category({ href: "/clusters/", customProps: { icon: "brain" } })]);

      const link = screen.getByRole("link", { name: "Clusters" });
      const icon = within(link).getByRole("img", { hidden: true });
      expect(icon).toHaveAttribute("data-icon", "brain");
      expect(getIconWrapper(link)).toContainElement(icon);
    });

    it("styles the icon as inactive when the category is not active", () => {
      renderSidebar([category({ href: "/clusters/", customProps: { icon: "brain" } })]);

      const wrapper = getIconWrapper(screen.getByRole("link", { name: "Clusters" }));
      expect(wrapper).toHaveClass("categoryItem");
      expect(wrapper).not.toHaveClass("active");
    });

    it("styles the icon as active when the category contains the active page", () => {
      renderSidebar([category({ href: "/clusters/", customProps: { icon: "brain" } })], {
        activePath: "/clusters/create/",
      });

      expect(getIconWrapper(screen.getByRole("link", { name: "Clusters" }))).toHaveClass("categoryItem", "active");
    });

    it("renders the icon in the title of a non-collapsible category, styled as active when it contains the active page", () => {
      const items = [category({ collapsible: false, customProps: { icon: "cubes" } })];
      const { navigateTo } = renderSidebar(items);

      const title = screen.getByText("Clusters");
      expect(within(title).getByRole("img", { hidden: true })).toHaveAttribute("data-icon", "cubes");
      expect(getIconWrapper(title)).not.toHaveClass("active");

      navigateTo("/clusters/create/");

      expect(getIconWrapper(screen.getByText("Clusters"))).toHaveClass("categoryItem", "active");
    });

    it("renders no icon when the category has no customProps icon", () => {
      renderSidebar([
        category({ href: "/clusters/", customProps: {} }),
        category({ label: "Architecture", collapsible: false }),
      ]);

      expect(
        within(screen.getByRole("link", { name: "Clusters" })).queryByRole("img", { hidden: true })
      ).not.toBeInTheDocument();
      expect(within(screen.getByText("Architecture")).queryByRole("img", { hidden: true })).not.toBeInTheDocument();
    });
  });
});
