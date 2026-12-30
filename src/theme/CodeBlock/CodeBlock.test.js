import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import copy from "copy-text-to-clipboard";
import useIsBrowser from "@docusaurus/useIsBrowser";
import CodeBlock from "@theme/CodeBlock";

// The real package writes to the system clipboard through document.execCommand, which jsdom does not implement.
jest.mock("copy-text-to-clipboard", () => ({ __esModule: true, default: jest.fn(() => true) }));

// The shared stub always reports a browser. These tests also render the server output, before hydration.
jest.mock("@docusaurus/useIsBrowser", () => ({ __esModule: true, default: jest.fn() }));

// The <pre> has no ARIA role or text of its own, so the tests find it by tag name.
const getPre = () => screen.getByText((_content, element) => element?.tagName === "PRE");
// Prism splits a line's text across token spans, so a line is found by its token-line class.
const getLines = () => screen.getAllByText((_content, element) => element?.classList.contains("token-line"));

describe("CodeBlock", () => {
  beforeEach(() => {
    useIsBrowser.mockReturnValue(true);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("with plain text children", () => {
    it("highlights the code and offers a copy button", () => {
      render(<CodeBlock className="language-yaml">{"name: palette\n"}</CodeBlock>);

      expect(getPre()).toHaveClass("prism-code", "language-yaml");
      expect(screen.getByText("name")).toHaveClass("token", "atrule");
      expect(screen.getByRole("button", { name: "Copy code to clipboard" })).toBeInTheDocument();
    });

    it("joins several strings into one block of code", () => {
      render(
        <CodeBlock className="language-shell">
          {"kubectl get "}
          {"pods\n"}
          {"kubectl get nodes"}
        </CodeBlock>
      );

      expect(getLines().map((line) => line.textContent)).toEqual(["kubectl get pods", "kubectl get nodes"]);

      fireEvent.click(screen.getByRole("button", { name: "Copy code to clipboard" }));

      expect(copy).toHaveBeenCalledWith("kubectl get pods\nkubectl get nodes");
    });

    it("passes the code block options to the content", () => {
      render(
        <CodeBlock className="language-yaml" metastring='title="values.yaml" showLineNumbers {1}'>
          {"name: palette\ntag: 4.8"}
        </CodeBlock>
      );

      expect(screen.getByText("values.yaml")).toHaveClass("codeBlockTitle");
      expect(screen.getByRole("code")).toHaveClass("codeBlockLinesWithNumbering");
      expect(getLines()[0]).toHaveClass("theme-code-block-highlighted-line");
    });
  });

  describe("with JSX children", () => {
    it("renders the children as they are, without highlighting or a copy button", () => {
      render(
        <CodeBlock className="language-shell">
          <span>kubectl</span>
          {" get pods"}
        </CodeBlock>
      );

      expect(screen.getByRole("code")).toHaveTextContent("kubectl get pods");
      expect(screen.getByRole("code")).toContainElement(screen.getByText("kubectl"));
      expect(getPre()).toHaveClass("codeBlockStandalone", "language-shell");
      expect(getPre()).not.toHaveClass("prism-code");
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("hydration", () => {
    it("highlights the code before the page hydrates", () => {
      useIsBrowser.mockReturnValue(false);

      render(<CodeBlock className="language-yaml">{"name: palette"}</CodeBlock>);

      expect(getLines().map((line) => line.textContent)).toEqual(["name: palette"]);
      expect(screen.getByText("name")).toHaveClass("token", "atrule");
    });

    // Docusaurus renders the Prism theme for the default color mode on the server. Remounting after hydration applies
    // the theme for the reader's color mode.
    it("remounts the code block when the page hydrates", () => {
      useIsBrowser.mockReturnValue(false);
      const { rerender } = render(<CodeBlock className="language-yaml">{"name: palette"}</CodeBlock>);
      const serverCode = screen.getByRole("code");

      useIsBrowser.mockReturnValue(true);
      rerender(<CodeBlock className="language-yaml">{"name: palette"}</CodeBlock>);

      expect(serverCode).not.toBeInTheDocument();
      expect(screen.getByRole("code")).toHaveTextContent("name: palette");
    });

    it("keeps the same code block across renders once the page has hydrated", () => {
      const { rerender } = render(<CodeBlock className="language-yaml">{"name: palette"}</CodeBlock>);
      const browserCode = screen.getByRole("code");

      rerender(<CodeBlock className="language-yaml">{"name: palette"}</CodeBlock>);

      expect(screen.getByRole("code")).toBe(browserCode);
    });
  });
});
