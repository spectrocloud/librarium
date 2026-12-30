import React from "react";
import { render, screen, within } from "@testing-library/react";
import { PageMetadata } from "@docusaurus/theme-common";
import NotFound from "./index";

// The shared stub renders nothing for PageMetadata, so a mock records the page title that NotFound sets.
jest.mock("@docusaurus/theme-common", () => ({
  ...jest.requireActual<typeof import("@docusaurus/theme-common")>("@docusaurus/theme-common"),
  PageMetadata: jest.fn(() => null),
}));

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
    expect(within(main).getByRole("heading", { level: 1, name: "404 Lost in Space" })).toBeInTheDocument();
    expect(within(main).getByText(/no longer available\.$/)).toBeInTheDocument();
  });

  it("renders the space-man image", () => {
    render(<NotFound />);

    expect(within(screen.getByRole("main")).getByRole("img", { name: "space-man" })).toHaveClass("man");
  });
});
