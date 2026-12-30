import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import Link from "@docusaurus/Link";
import DocSidebarItems from "@theme/DocSidebarItems";
import DocSidebarItemLink from "@theme/DocSidebarItem/Link";

// Spies on the shared Link stub and keeps its rendering. The stub, like the real Link once it has applied it, drops the
// autoAddBaseUrl prop, and the site's baseUrl is "/", so the rendered href cannot show whether the sidebar link
// forwards the item's setting. The spy's recorded props can.
jest.mock("@docusaurus/Link", () => {
  const { default: StubLink } = jest.requireActual("@docusaurus/Link");
  return { __esModule: true, default: jest.fn(StubLink) };
});

const createCluster = { type: "link", label: "Create a Cluster", href: "/clusters/create/" };
const apiReference = { type: "link", label: "API Reference", href: "https://docs.spectrocloud.com/api/introduction/" };

// The external-link icon's accessible name, which Docusaurus adds to the name of the link.
const opensInNewTab = "(opens in new tab)";

// Renders the items through the real theme DocSidebarItems, which renders each link item with the swizzled
// DocSidebarItem/Link.
function renderSidebar(items, { activePath = "/getting-started/", onItemClick } = {}) {
  return render(
    <ul>
      <DocSidebarItems items={items} activePath={activePath} level={1} onItemClick={onItemClick} />
    </ul>
  );
}

// Categories nest, so the list items of every parent category contain the link too. The link's own list item is the
// innermost one.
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

// Clicks the element and returns whether the browser would follow the link, that is, whether no handler canceled the
// click. The real Docusaurus Link does not navigate when an onClick handler has canceled the click. jsdom cannot load
// another page and logs an error when a clicked link would, so the helper cancels the click itself once it has reached
// the window, after the sidebar has handled it.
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

beforeEach(() => {
  Link.mockClear();
});

describe("DocSidebarItem/Link", () => {
  describe("internal and external links", () => {
    it("renders an internal link to its href with its label, without the external-link icon", () => {
      renderSidebar([createCluster]);

      const link = screen.getByRole("link", { name: "Create a Cluster" });
      expect(link).toHaveAttribute("href", "/clusters/create/");
      expect(link).toHaveClass("menu__link");
      expect(link).not.toHaveClass("menuExternalLink");
      expect(within(link).queryByLabelText(opensInNewTab)).not.toBeInTheDocument();
    });

    it("marks an external link with the external-link icon and class", () => {
      renderSidebar([apiReference]);

      const link = screen.getByRole("link", { name: `API Reference ${opensInNewTab}` });
      expect(link).toHaveAttribute("href", "https://docs.spectrocloud.com/api/introduction/");
      expect(link).toHaveClass("menu__link", "menuExternalLink");
      expect(within(link).getByLabelText(opensInNewTab)).toBeInTheDocument();
    });

    it("forwards the item's autoAddBaseUrl setting to Link rather than to the anchor", () => {
      renderSidebar([{ ...createCluster, autoAddBaseUrl: false }]);

      expect(Link.mock.lastCall[0]).toMatchObject({ to: "/clusters/create/", autoAddBaseUrl: false });
      expect(screen.getByRole("link", { name: "Create a Cluster" })).not.toHaveAttribute("autoaddbaseurl");
    });

    it("leaves autoAddBaseUrl unset, so Link applies its default, when the item does not set it", () => {
      renderSidebar([createCluster]);

      expect(Link.mock.lastCall[0].autoAddBaseUrl).toBeUndefined();
    });
  });

  describe("active link", () => {
    it("marks the link active and as the current page when its href is the active path", () => {
      renderSidebar([createCluster], { activePath: "/clusters/create/" });

      const link = screen.getByRole("link", { name: "Create a Cluster" });
      expect(link).toHaveClass("menu__link--active");
      expect(link).toHaveAttribute("aria-current", "page");
    });

    it("is neither active nor the current page when the active path is elsewhere", () => {
      renderSidebar([createCluster]);

      const link = screen.getByRole("link", { name: "Create a Cluster" });
      expect(link).not.toHaveClass("menu__link--active");
      expect(link).not.toHaveAttribute("aria-current");
    });
  });

  describe("onItemClick", () => {
    it("is called with the item when an internal link is clicked, and lets the link navigate", () => {
      const onItemClick = jest.fn();
      renderSidebar([createCluster], { onItemClick });

      expect(click(screen.getByRole("link", { name: "Create a Cluster" }))).toBe(true);

      expect(onItemClick).toHaveBeenCalledTimes(1);
      expect(onItemClick).toHaveBeenCalledWith(createCluster);
    });

    it("is not called when an external link is clicked", () => {
      const onItemClick = jest.fn();
      renderSidebar([apiReference], { onItemClick });

      expect(click(screen.getByRole("link", { name: `API Reference ${opensInNewTab}` }))).toBe(true);

      expect(onItemClick).not.toHaveBeenCalled();
    });

    it("is optional: an internal link still handles a click when the sidebar passes none", () => {
      // React reports an error thrown in a click handler as an uncaught error on the window, not to the caller.
      const onError = jest.fn();
      window.addEventListener("error", onError);
      renderSidebar([createCluster]);

      const followed = click(screen.getByRole("link", { name: "Create a Cluster" }));

      window.removeEventListener("error", onError);
      expect(followed).toBe(true);
      expect(onError).not.toHaveBeenCalled();
    });
  });

  describe("list item", () => {
    it("adds the level class and the item's own class name to the list item", () => {
      renderSidebar([{ ...createCluster, className: "sidebar-tutorials" }]);

      expect(getListItemOf(screen.getByRole("link", { name: "Create a Cluster" }))).toHaveClass(
        "theme-doc-sidebar-item-link",
        "theme-doc-sidebar-item-link-level-1",
        "menu__list-item",
        "sidebar-tutorials"
      );
    });

    it("uses the level of the category it is in", () => {
      renderSidebar([
        { type: "category", label: "Clusters", collapsible: true, collapsed: false, items: [createCluster] },
      ]);

      const listItem = getListItemOf(screen.getByRole("link", { name: "Create a Cluster" }));
      expect(listItem).toHaveClass("theme-doc-sidebar-item-link-level-2");
      expect(listItem).not.toHaveClass("theme-doc-sidebar-item-link-level-1");
    });

    it("passes extra props, such as the tab index from a collapsed category, to the link", () => {
      render(
        <ul>
          <DocSidebarItemLink item={createCluster} activePath="/getting-started/" level={2} tabIndex={-1} />
        </ul>
      );

      expect(screen.getByRole("link", { name: "Create a Cluster" })).toHaveAttribute("tabindex", "-1");
    });
  });

  describe("icon", () => {
    const withIcon = { ...createCluster, customProps: { icon: "cubes" } };

    it("renders the customProps icon in the link without changing its accessible name", () => {
      renderSidebar([withIcon]);

      const link = screen.getByRole("link", { name: "Create a Cluster" });
      const icon = within(link).getByRole("img", { hidden: true });
      expect(icon).toHaveAttribute("data-icon", "cubes");
      expect(getIconWrapper(link)).toContainElement(icon);
    });

    it("styles the icon as inactive when the link is not active", () => {
      renderSidebar([withIcon]);

      const wrapper = getIconWrapper(screen.getByRole("link", { name: "Create a Cluster" }));
      expect(wrapper).toHaveClass("categoryItem");
      expect(wrapper).not.toHaveClass("active");
    });

    it("styles the icon as active when the link is active", () => {
      renderSidebar([withIcon], { activePath: "/clusters/create/" });

      expect(getIconWrapper(screen.getByRole("link", { name: "Create a Cluster" }))).toHaveClass(
        "categoryItem",
        "active"
      );
    });

    it("renders no icon when the item has no customProps icon", () => {
      renderSidebar([{ ...createCluster, customProps: {} }]);

      const link = screen.getByRole("link", { name: "Create a Cluster" });
      expect(within(link).queryByRole("img", { hidden: true })).not.toBeInTheDocument();
    });
  });
});
