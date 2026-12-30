import React from "react";
import { render, screen } from "@testing-library/react";
import { themes } from "prism-react-renderer";
import ElementContent from "@theme/CodeBlock/Content/Element";

// A <pre> has no ARIA role or text of its own, so the test finds it by tag name.
const getPre = () => screen.getByText((_content, element) => element?.tagName === "PRE");

describe("CodeBlock/Content/Element", () => {
  it("renders its JSX children inside a code element inside a pre element", () => {
    render(
      <ElementContent>
        <span>kubectl</span> get <strong>pods</strong>
      </ElementContent>
    );

    const code = screen.getByRole("code");
    expect(code).toHaveTextContent("kubectl get pods");
    expect(code).toContainElement(screen.getByText("kubectl"));
    expect(code).toContainElement(screen.getByText("pods"));
    expect(getPre()).toContainElement(code);
    expect(code).toHaveClass("codeBlockLines", { exact: true });
  });

  it("renders the pre as a focusable, standalone code block container", () => {
    render(
      <ElementContent className="language-shell">
        <span>ls</span>
      </ElementContent>
    );

    const pre = getPre();
    expect(pre).toHaveAttribute("tabindex", "0");
    expect(pre).toHaveClass(
      "codeBlockStandalone",
      "thin-scrollbar",
      "language-shell",
      "codeBlockContainer",
      "theme-code-block",
      { exact: true }
    );
  });

  it("colors the pre with the site's Prism theme", () => {
    render(
      <ElementContent>
        <span>ls</span>
      </ElementContent>
    );

    expect(getPre()).toHaveStyle({
      "--prism-color": themes.oceanicNext.plain.color,
      "--prism-background-color": themes.oceanicNext.plain.backgroundColor,
    });
  });
});
