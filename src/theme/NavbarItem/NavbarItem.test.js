import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { Context as DocusaurusContext } from "@docusaurus/core/lib/client/docusaurusContext";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import NavbarItem from "@theme/NavbarItem";

// The navbar item from docusaurus.config.js that the site hides on the homepage.
const apiItem = { to: "/api/introduction", label: "API", position: "left" };

// Renders the children with the site served from baseUrl, as on a site deployed under a subpath.
function WithBaseUrl({ baseUrl, children }) {
  const context = useDocusaurusContext();
  return (
    <DocusaurusContext.Provider value={{ ...context, siteConfig: { ...context.siteConfig, baseUrl } }}>
      {children}
    </DocusaurusContext.Provider>
  );
}

// React logs an error when an unknown prop, such as a leaked hideOnHomepage, reaches a DOM element. It logs each prop
// only the first time in a test file, so every render checks that React logged nothing.
function renderItem(ui) {
  const consoleError = jest.spyOn(console, "error");
  const view = render(ui);
  const errors = [...consoleError.mock.calls];
  consoleError.mockRestore();
  expect(errors).toEqual([]);
  return view;
}

describe("NavbarItem", () => {
  afterEach(() => {
    window.history.pushState({}, "", "/");
  });

  describe("hideOnHomepage", () => {
    it("leaves the item out on the homepage", () => {
      window.history.pushState({}, "", "/");
      renderItem(<NavbarItem {...apiItem} hideOnHomepage />);

      expect(screen.queryByRole("link", { name: "API" })).not.toBeInTheDocument();
    });

    it("leaves the item out on the homepage when the URL has a query string or hash", () => {
      // The query string and hash are not part of the pathname, so this is still the homepage.
      window.history.pushState({}, "", "/?search=clusters#top");
      renderItem(<NavbarItem {...apiItem} hideOnHomepage />);

      expect(screen.queryByRole("link", { name: "API" })).not.toBeInTheDocument();
    });

    it("renders the item on every other page", () => {
      window.history.pushState({}, "", "/tutorials/");
      renderItem(<NavbarItem {...apiItem} hideOnHomepage />);

      expect(screen.getByRole("link", { name: "API" })).toHaveAttribute("href", "/api/introduction");
    });

    it("renders an item without hideOnHomepage on the homepage", () => {
      window.history.pushState({}, "", "/");
      renderItem(<NavbarItem {...apiItem} />);

      expect(screen.getByRole("link", { name: "API" })).toBeInTheDocument();
    });

    it("renders an item with hideOnHomepage set to false on the homepage", () => {
      window.history.pushState({}, "", "/");
      renderItem(<NavbarItem {...apiItem} hideOnHomepage={false} />);

      expect(screen.getByRole("link", { name: "API" })).toBeInTheDocument();
    });

    it("treats the base URL as the homepage when the site is served from a subpath", () => {
      window.history.pushState({}, "", "/docs/");
      const { unmount } = renderItem(
        <WithBaseUrl baseUrl="/docs/">
          <NavbarItem {...apiItem} hideOnHomepage />
        </WithBaseUrl>
      );
      expect(screen.queryByRole("link", { name: "API" })).not.toBeInTheDocument();
      unmount();

      // The domain root is outside the site, so it is not the homepage.
      window.history.pushState({}, "", "/");
      renderItem(
        <WithBaseUrl baseUrl="/docs/">
          <NavbarItem {...apiItem} hideOnHomepage />
        </WithBaseUrl>
      );
      expect(screen.getByRole("link", { name: "API" })).toHaveAttribute("href", "/docs/api/introduction");
    });

    it("does not pass hideOnHomepage to the DOM", () => {
      window.history.pushState({}, "", "/tutorials/");
      renderItem(<NavbarItem {...apiItem} hideOnHomepage />);

      expect(screen.getByRole("link", { name: "API" })).not.toHaveAttribute("hideonhomepage");
    });
  });

  describe("theme navbar item", () => {
    beforeEach(() => {
      window.history.pushState({}, "", "/tutorials/");
    });

    it("renders a desktop navbar link with the item's class name", () => {
      renderItem(<NavbarItem {...apiItem} className="navbar-api-link" />);

      expect(screen.getByRole("link", { name: "API" })).toHaveClass("navbar__item", "navbar__link", "navbar-api-link");
    });

    it("renders a mobile menu link when the item is mobile", () => {
      renderItem(
        <ul>
          <NavbarItem {...apiItem} mobile hideOnHomepage />
        </ul>
      );

      expect(screen.getByRole("listitem")).toHaveClass("menu__list-item");
      expect(screen.getByRole("link", { name: "API" })).toHaveClass("menu__link");
    });

    it("passes the click handler to the link", () => {
      // Canceling the click stops jsdom from trying to load the page, which it does not implement and logs as an error.
      const onClick = jest.fn((event) => event.preventDefault());
      renderItem(<NavbarItem {...apiItem} onClick={onClick} />);

      fireEvent.click(screen.getByRole("link", { name: "API" }));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("passes the item type to the theme, so an html item renders its markup", () => {
      renderItem(
        <NavbarItem
          type="html"
          position="right"
          value='<a href="https://docs.spectrocloud.com/release-notes/">Release Notes</a>'
          hideOnHomepage
        />
      );

      expect(screen.getByRole("link", { name: "Release Notes" })).toHaveAttribute(
        "href",
        "https://docs.spectrocloud.com/release-notes/"
      );
    });

    it("renders an external link with its accessible label", () => {
      renderItem(
        <NavbarItem
          href="https://github.com/spectrocloud/librarium"
          position="right"
          className="header-github-link"
          aria-label="GitHub repository"
        />
      );

      expect(screen.getByRole("link", { name: "GitHub repository" })).toHaveAttribute(
        "href",
        "https://github.com/spectrocloud/librarium"
      );
    });
  });
});
