import React from "react";
import { render, screen } from "@testing-library/react";
import Root from "./index";

describe("Root", () => {
  it("renders the site it wraps", () => {
    render(
      <Root>
        <header>Navbar</header>
        <main>
          <h1>Palette Documentation</h1>
          <a href="/getting-started/">Getting Started</a>
        </main>
      </Root>
    );

    expect(screen.getByRole("banner")).toHaveTextContent("Navbar");
    expect(screen.getByRole("heading", { level: 1, name: "Palette Documentation" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Getting Started" })).toHaveAttribute("href", "/getting-started/");
  });

  it("adds no markup of its own around the site", () => {
    const site = (
      <>
        <header>Navbar</header>
        <main>Content</main>
      </>
    );
    const { container: withRoot } = render(<Root>{site}</Root>);
    const { container: withoutRoot } = render(site);

    // An extra wrapper element would change the page layout. Jest compares DOM nodes with isEqualNode.
    expect(withRoot).toEqual(withoutRoot);
  });
});
