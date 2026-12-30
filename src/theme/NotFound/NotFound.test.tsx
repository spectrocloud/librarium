import React from "react";
import { render, screen, within } from "@testing-library/react";
import { PageMetadata } from "@docusaurus/theme-common";
import NotFound from "./index";

// The shared stub renders nothing for PageMetadata, so a mock records the page title that NotFound sets.
jest.mock("@docusaurus/theme-common", () => ({
  ...jest.requireActual<typeof import("@docusaurus/theme-common")>("@docusaurus/theme-common"),
  PageMetadata: jest.fn(() => null),
}));

// The card and its background have no role. Their CSS module classes style them, so they are found by class name.
function getByClassName(className: string) {
  return screen.getByText((_content, element) => element?.classList.contains(className) ?? false);
}

describe("NotFound", () => {
  beforeEach(() => {
    jest.mocked(PageMetadata).mockClear();
  });

  it("sets the page title to Page Not Found", () => {
    render(<NotFound />);

    expect(PageMetadata).toHaveBeenCalledTimes(1);
    expect(jest.mocked(PageMetadata).mock.calls[0][0]).toEqual({ title: "Page Not Found" });
  });

  it("renders the 404 heading and message in the main content of the site layout", () => {
    render(<NotFound />);

    const main = within(screen.getByTestId("layout")).getByRole("main");
    expect(main).toHaveClass("container", "margin-vert--xl");
    expect(within(main).getByRole("heading", { level: 1, name: "404 Lost in Space" })).toHaveClass("title");
    // The middle of the message is left open, so that a grammar fix does not fail the test.
    expect(
      within(main).getByText(/^Oooops\. Looks like the page you.+ trying to reach is no longer available\.$/)
    ).toBeInTheDocument();
  });

  it("renders the space-man image", () => {
    render(<NotFound />);

    expect(within(screen.getByRole("main")).getByRole("img", { name: "space-man" })).toHaveClass("man");
  });

  it("shows the heading and the image on a card over the 404 background", () => {
    render(<NotFound />);

    const background = getByClassName("contentWrapper");
    const card = getByClassName("content");
    expect(background).toContainElement(card);
    expect(card).toContainElement(screen.getByRole("heading", { level: 1, name: "404 Lost in Space" }));
    expect(card).toContainElement(screen.getByRole("img", { name: "space-man" }));
  });
});
