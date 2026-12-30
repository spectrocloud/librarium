import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { DocsVersionProvider } from "@docusaurus/plugin-content-docs/client";
import DocCard from "./index";

// The docs of the current version, which the real useDocById reads through DocsVersionProvider.
const version = {
  docs: {
    "clusters/overview": { id: "clusters/overview", title: "Clusters", description: "Learn how clusters work." },
    "clusters/no-description": { id: "clusters/no-description", title: "No Description" },
  },
};

function renderCard(item) {
  return render(
    <DocsVersionProvider version={version}>
      <DocCard item={item} />
    </DocsVersionProvider>
  );
}

const TITLE_OF_40 = "Deploy a Cluster to a Private Datacenter";
const TITLE_OF_41 = "Deploy a Cluster to a Private Data Center";

describe("DocCard", () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  describe("link cards", () => {
    it("links an internal page as a card with the page icon", () => {
      renderCard({ type: "link", href: "/clusters/", label: "Clusters" });

      const card = screen.getByRole("link");
      expect(card).toHaveAttribute("href", "/clusters/");
      // Jest maps each CSS module class to its own name, so cardContainer and cardTitle are the module's classes.
      expect(card).toHaveClass("card", "padding--lg", "cardContainer");
      const heading = screen.getByRole("heading", { level: 2 });
      expect(heading).toHaveTextContent(/^📄️ Clusters$/u);
      expect(heading).toHaveClass("text--truncate", "cardTitle");
    });

    it("marks an external link with the link icon", () => {
      renderCard({ type: "link", href: "https://docs.spectrocloud.com/api/", label: "API Reference" });

      expect(screen.getByRole("link")).toHaveAttribute("href", "https://docs.spectrocloud.com/api/");
      expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(/^🔗 API Reference$/u);
    });

    it("shows the item's own description", () => {
      renderCard({ type: "link", href: "/clusters/", label: "Clusters", description: "Deploy and manage clusters." });

      const description = screen.getByRole("paragraph");
      expect(description).toHaveTextContent("Deploy and manage clusters.");
      expect(description).toHaveAttribute("title", "Deploy and manage clusters.");
      expect(description).toHaveClass("cardDescription");
    });

    it("falls back to the description of the doc the item points to", () => {
      renderCard({ type: "link", href: "/clusters/", label: "Clusters", docId: "clusters/overview" });

      expect(screen.getByRole("paragraph")).toHaveTextContent("Learn how clusters work.");
    });

    it("prefers the item's description over the doc's", () => {
      renderCard({
        type: "link",
        href: "/clusters/",
        label: "Clusters",
        docId: "clusters/overview",
        description: "Deploy and manage clusters.",
      });

      expect(screen.getByRole("paragraph")).toHaveTextContent("Deploy and manage clusters.");
      expect(screen.queryByText("Learn how clusters work.")).not.toBeInTheDocument();
    });

    it("shows no description when neither the item nor its doc has one", () => {
      renderCard({ type: "link", href: "/clusters/", label: "Clusters", docId: "clusters/no-description" });

      expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
      expect(screen.queryByRole("paragraph")).not.toBeInTheDocument();
    });
  });

  describe("category cards", () => {
    const items = [
      { type: "link", href: "/clusters/aws/", label: "AWS" },
      { type: "link", href: "/clusters/azure/", label: "Azure" },
      { type: "link", href: "/clusters/gcp/", label: "GCP" },
    ];

    it("links a category to its own page with the card index icon", () => {
      renderCard({ type: "category", href: "/clusters/", label: "Clusters", items });

      expect(screen.getByRole("link")).toHaveAttribute("href", "/clusters/");
      expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(/^🗃️ Clusters$/u);
    });

    it("links a category without its own page to its first item that has a link", () => {
      renderCard({
        type: "category",
        label: "Clusters",
        items: [{ type: "html", value: "<hr />" }, ...items],
      });

      expect(screen.getByRole("link")).toHaveAttribute("href", "/clusters/aws/");
    });

    it("renders nothing for a category with no item that has a link", () => {
      const { container } = renderCard({
        type: "category",
        label: "Clusters",
        items: [{ type: "html", value: "<hr />" }],
      });

      expect(container).toBeEmptyDOMElement();
    });

    it("describes a category by its number of items when it has no description", () => {
      renderCard({ type: "category", href: "/clusters/", label: "Clusters", items });

      expect(screen.getByRole("paragraph")).toHaveTextContent("3 items");
    });

    it("shows the category's own description", () => {
      renderCard({
        type: "category",
        href: "/clusters/",
        label: "Clusters",
        description: "All cloud providers.",
        items,
      });

      expect(screen.getByRole("paragraph")).toHaveTextContent("All cloud providers.");
      expect(screen.queryByText("3 items")).not.toBeInTheDocument();
    });
  });

  describe("titles", () => {
    it("shows a title of 40 characters in full", () => {
      renderCard({ type: "link", href: "/clusters/", label: TITLE_OF_40 });

      const heading = screen.getByRole("heading", { level: 2 });
      expect(heading).toHaveTextContent(`📄️ ${TITLE_OF_40}`);
      expect(heading).not.toHaveTextContent("...");
      expect(heading).toHaveAttribute("title", TITLE_OF_40);
    });

    it("truncates a title longer than 40 characters and keeps the full title in the title attribute", () => {
      renderCard({ type: "link", href: "/clusters/", label: TITLE_OF_41 });

      const heading = screen.getByRole("heading", { level: 2 });
      expect(heading).toHaveTextContent(/^📄️ Deploy a Cluster to a Private Data Cente \.\.\.$/u);
      expect(heading).toHaveAttribute("title", TITLE_OF_41);
      expect(heading).toHaveClass("text--truncate", "cardTitle");
    });

    it("shows the full title of a truncated card in a dark tooltip on hover", () => {
      jest.useFakeTimers();
      renderCard({ type: "link", href: "/clusters/", label: TITLE_OF_41 });

      fireEvent.mouseEnter(screen.getByRole("heading", { level: 2 }));
      act(() => jest.runAllTimers());

      const tooltip = screen.getByRole("tooltip");
      expect(tooltip).toHaveTextContent(TITLE_OF_41);
      expect(tooltip).toHaveStyle({ background: "#012121" });
    });

    it("shows no tooltip on hover when the title fits", () => {
      jest.useFakeTimers();
      renderCard({ type: "link", href: "/clusters/", label: TITLE_OF_40 });

      fireEvent.mouseEnter(screen.getByRole("heading", { level: 2 }));
      act(() => jest.runAllTimers());

      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });
  });

  it("throws for an item type it does not know", () => {
    expect(() => renderCard({ type: "html", value: "<hr />" })).toThrow(
      'unknown item type {"type":"html","value":"<hr />"}'
    );
  });
});
