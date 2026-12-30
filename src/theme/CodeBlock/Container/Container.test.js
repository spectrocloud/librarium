import React from "react";
import { render, screen } from "@testing-library/react";
import { usePrismTheme } from "@docusaurus/theme-common";
import { themes } from "prism-react-renderer";
import Container from "@theme/CodeBlock/Container";

// The shared stub returns the light Prism theme from the site config. One test switches to the dark theme, as the site
// does in dark mode, to show that the colors follow the active theme.
jest.mock("@docusaurus/theme-common", () => ({
  ...jest.requireActual("@docusaurus/theme-common"),
  usePrismTheme: jest.fn(),
}));

const { usePrismTheme: siteUsePrismTheme } = jest.requireActual("@docusaurus/theme-common");

describe("CodeBlock/Container", () => {
  beforeEach(() => {
    usePrismTheme.mockImplementation(siteUsePrismTheme);
  });

  it("renders the element given in the as prop, with its children and other props", () => {
    render(
      <Container as="pre" data-testid="container" tabIndex={0} aria-label="Example">
        echo hello
      </Container>
    );

    const container = screen.getByTestId("container");
    expect(container.tagName).toBe("PRE");
    expect(container).toHaveTextContent("echo hello");
    expect(container).toHaveAttribute("tabindex", "0");
    expect(container).toHaveAttribute("aria-label", "Example");
  });

  it("renders a div when as is div", () => {
    render(<Container as="div" data-testid="container" />);

    expect(screen.getByTestId("container").tagName).toBe("DIV");
  });

  it("adds the theme-code-block class and the container class to the classes it is given", () => {
    render(<Container as="div" data-testid="container" className="language-yaml thin-scrollbar" />);

    expect(screen.getByTestId("container")).toHaveClass(
      "language-yaml",
      "thin-scrollbar",
      "codeBlockContainer",
      "theme-code-block",
      { exact: true }
    );
  });

  it("sets the Prism CSS variables from the site's Prism theme", () => {
    render(<Container as="div" data-testid="container" />);

    const container = screen.getByTestId("container");
    expect(container).toHaveStyle({
      "--prism-color": themes.oceanicNext.plain.color,
      "--prism-background-color": themes.oceanicNext.plain.backgroundColor,
    });
  });

  it("sets the Prism CSS variables from the active theme when it changes", () => {
    usePrismTheme.mockReturnValue(themes.dracula);

    render(<Container as="div" data-testid="container" />);

    expect(screen.getByTestId("container")).toHaveStyle({
      "--prism-color": themes.dracula.plain.color,
      "--prism-background-color": themes.dracula.plain.backgroundColor,
    });
  });
});
