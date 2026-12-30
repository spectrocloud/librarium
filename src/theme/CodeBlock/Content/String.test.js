import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import copy from "copy-text-to-clipboard";
import { themes } from "prism-react-renderer";
import { usePrismTheme, useThemeConfig } from "@docusaurus/theme-common";
import { useCodeWordWrap } from "@docusaurus/theme-common/internal";
import StringContent from "@theme/CodeBlock/Content/String";

// The real package writes to the system clipboard through document.execCommand, which jsdom does not implement.
jest.mock("copy-text-to-clipboard", () => ({ __esModule: true, default: jest.fn(() => true) }));

// Whether the word wrap button shows depends on the rendered width of the code, which jsdom does not lay out. Most
// word wrap tests set the hook's state directly; the rest of the tests run the real hook.
jest.mock("@docusaurus/theme-common/internal", () => ({
  ...jest.requireActual("@docusaurus/theme-common/internal"),
  useCodeWordWrap: jest.fn(),
}));

// One test removes the site's default code block language, and one switches to the dark Prism theme, as the site does
// in dark mode. The rest read the real site config and its light theme.
jest.mock("@docusaurus/theme-common", () => ({
  ...jest.requireActual("@docusaurus/theme-common"),
  usePrismTheme: jest.fn(),
  useThemeConfig: jest.fn(),
}));

const { useCodeWordWrap: realUseCodeWordWrap } = jest.requireActual("@docusaurus/theme-common/internal");
const { usePrismTheme: realUsePrismTheme, useThemeConfig: realUseThemeConfig } =
  jest.requireActual("@docusaurus/theme-common");

// The code block's elements other than the code have no ARIA role or text of their own, so they are found by the
// class names that the site's CSS styles them by. theme-code-block is the class Docusaurus gives every code block.
const getByClass = (className) => screen.getByText((_content, element) => element?.classList.contains(className));
const getCodeBlock = () => getByClass("theme-code-block");
const getPre = () => screen.getByText((_content, element) => element?.tagName === "PRE");
// Prism splits a line's text across token spans, so a line is found by its token-line class.
const getLines = () => screen.getAllByText((_content, element) => element?.classList.contains("token-line"));
const queryTitle = () => screen.queryByText((_content, element) => element?.classList.contains("codeBlockTitle"));

const HIGHLIGHTED = "theme-code-block-highlighted-line";

const wordWrapState = (state) => ({ codeBlockRef: { current: null }, toggle: jest.fn(), ...state });

describe("CodeBlock/Content/String", () => {
  beforeEach(() => {
    useCodeWordWrap.mockImplementation(realUseCodeWordWrap);
    usePrismTheme.mockImplementation(realUsePrismTheme);
    useThemeConfig.mockImplementation(realUseThemeConfig);
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  it("renders each line of the code, without the trailing newline", () => {
    render(<StringContent className="language-yaml">{"name: palette\nversion: 4\n"}</StringContent>);

    expect(getLines().map((line) => line.textContent)).toEqual(["name: palette", "version: 4"]);
    expect(screen.getByRole("code")).toHaveClass("codeBlockLines", { exact: true });
  });

  it("renders the code in a focusable, scrollable pre", () => {
    render(<StringContent>{"{}"}</StringContent>);

    const pre = getPre();
    expect(pre).toHaveAttribute("tabindex", "0");
    expect(pre).toHaveClass("prism-code", "codeBlock", "thin-scrollbar");
    expect(pre).toContainElement(screen.getByRole("code"));
  });

  // The site's CSS places the buttons over the top of the code, inside the content area, and squares the code's top
  // corners only when the title comes directly before that area.
  it("renders the title first, then the content area that holds the code and the button group", () => {
    useCodeWordWrap.mockReturnValue(wordWrapState({ isEnabled: false, isCodeScrollable: true }));

    render(<StringContent metastring='title="values.yaml"'>{"name: palette"}</StringContent>);

    const title = screen.getByText("values.yaml");
    const content = getByClass("codeBlockContent");
    const buttonGroup = getByClass("buttonGroup");
    expect(getCodeBlock()).toHaveTextContent(/^values\.yaml/);
    expect(content).not.toContainElement(title);
    expect(content).toContainElement(getPre());
    expect(content).toContainElement(buttonGroup);
    expect(within(buttonGroup).getByRole("button", { name: "Toggle word wrap" })).toBeInTheDocument();
    expect(within(buttonGroup).getByRole("button", { name: "Copy code to clipboard" })).toBeInTheDocument();
  });

  describe("Prism theme", () => {
    it("colors the code with the site's Prism theme", () => {
      render(<StringContent>{"{}"}</StringContent>);

      expect(getPre()).toHaveStyle({
        color: themes.oceanicNext.plain.color,
        backgroundColor: themes.oceanicNext.plain.backgroundColor,
      });
    });

    it("colors the code and its container with the active theme when it changes", () => {
      usePrismTheme.mockReturnValue(themes.dracula);

      render(<StringContent>{"{}"}</StringContent>);

      expect(getPre()).toHaveStyle({
        color: themes.dracula.plain.color,
        backgroundColor: themes.dracula.plain.backgroundColor,
      });
      expect(getCodeBlock()).toHaveStyle({ "--prism-background-color": themes.dracula.plain.backgroundColor });
    });
  });

  describe("language", () => {
    it("uses the language prop over the language in the class name", () => {
      render(
        <StringContent language="yaml" className="language-json">
          {"name: palette"}
        </StringContent>
      );

      expect(getPre()).toHaveClass("language-yaml");
      expect(getPre()).not.toHaveClass("language-json");
      expect(getCodeBlock()).toHaveClass("language-json", "language-yaml");
    });

    it("reads the language from a language- class name", () => {
      render(<StringContent className="language-yaml">{"name: palette"}</StringContent>);

      expect(getPre()).toHaveClass("language-yaml");
      expect(screen.getByText("name")).toHaveClass("token", "key", "atrule");
    });

    it.each([
      ["the class name", { className: "language-PHP" }],
      ["the language prop", { language: "PHP" }],
    ])("lowercases the language from %s, because Prism language names are lowercase", (_source, props) => {
      render(<StringContent {...props}>{"<?php echo 1; ?>"}</StringContent>);

      expect(getPre()).toHaveClass("language-php");
      expect(getCodeBlock()).toHaveClass("language-php");
    });

    it("falls back to the site's default language, JSON", () => {
      render(<StringContent>{'{"name": "palette"}'}</StringContent>);

      expect(getPre()).toHaveClass("language-json");
      expect(getCodeBlock()).toHaveClass("language-json", "codeBlockContainer", "theme-code-block", { exact: true });
      expect(screen.getByText('"name"')).toHaveClass("token", "property");
    });

    it("does not repeat a language class the class name already has", () => {
      render(<StringContent className="language-yaml">{"name: palette"}</StringContent>);

      expect(getCodeBlock()).toHaveClass("language-yaml", "codeBlockContainer", "theme-code-block", { exact: true });
    });

    it("renders plain text with no language class when neither the block nor the site sets a language", () => {
      useThemeConfig.mockImplementation(() => {
        const themeConfig = realUseThemeConfig();
        return { ...themeConfig, prism: { ...themeConfig.prism, defaultLanguage: undefined } };
      });

      render(<StringContent>{"plain words"}</StringContent>);

      expect(getPre()).toHaveClass("language-text");
      expect(getCodeBlock()).toHaveClass("codeBlockContainer", "theme-code-block", { exact: true });
      expect(screen.getByText("plain words")).toHaveClass("token", "plain");
    });
  });

  describe("title", () => {
    it("shows the title from the metastring", () => {
      render(<StringContent metastring='title="values.yaml"'>{"name: palette"}</StringContent>);

      expect(screen.getByText("values.yaml")).toHaveClass("codeBlockTitle");
    });

    it("shows the title prop when the metastring has no title", () => {
      render(
        <StringContent metastring="showLineNumbers" title="values.yaml">
          {"name: palette"}
        </StringContent>
      );

      expect(screen.getByText("values.yaml")).toHaveClass("codeBlockTitle");
    });

    it("prefers the metastring title over the title prop", () => {
      render(
        <StringContent metastring='title="from-metastring.yaml"' title="from-prop.yaml">
          {"name: palette"}
        </StringContent>
      );

      expect(screen.getByText("from-metastring.yaml")).toBeInTheDocument();
      expect(screen.queryByText("from-prop.yaml")).not.toBeInTheDocument();
    });

    it("renders no title bar when there is no title", () => {
      render(<StringContent metastring="showLineNumbers">{"name: palette"}</StringContent>);

      expect(queryTitle()).not.toBeInTheDocument();
    });
  });

  describe("line numbers", () => {
    it.each([
      ["the showLineNumbers prop", { showLineNumbers: true }],
      ["showLineNumbers in the metastring", { metastring: 'title="a.yaml" showLineNumbers' }],
    ])("numbers the lines when set by %s", (_source, props) => {
      render(<StringContent {...props}>{"first: 1\nsecond: 2"}</StringContent>);

      expect(screen.getByRole("code")).toHaveClass("codeBlockLines", "codeBlockLinesWithNumbering", { exact: true });
      getLines().forEach((line) => expect(line).toHaveClass("codeLine"));
    });

    it("lets showLineNumbers={false} override showLineNumbers in the metastring", () => {
      render(
        <StringContent showLineNumbers={false} metastring="showLineNumbers">
          {"first: 1\nsecond: 2"}
        </StringContent>
      );

      expect(screen.getByRole("code")).toHaveClass("codeBlockLines", { exact: true });
      getLines().forEach((line) => expect(line).not.toHaveClass("codeLine"));
    });

    it("does not number the lines by default", () => {
      render(<StringContent>{"first: 1\nsecond: 2"}</StringContent>);

      expect(screen.getByRole("code")).toHaveClass("codeBlockLines", { exact: true });
      getLines().forEach((line) => expect(line).not.toHaveClass("codeLine"));
    });
  });

  describe("highlighted lines", () => {
    it("removes a highlight-next-line comment and highlights the line after it", () => {
      render(<StringContent>{'{\n  // highlight-next-line\n  "name": "palette",\n  "tag": "4.8"\n}'}</StringContent>);

      const lines = getLines();
      expect(lines.map((line) => line.textContent)).toEqual(["{", '  "name": "palette",', '  "tag": "4.8"', "}"]);
      expect(lines.map((line) => line.classList.contains(HIGHLIGHTED))).toEqual([false, true, false, false]);
    });

    it("removes highlight-start and highlight-end comments and highlights the lines between them", () => {
      render(
        <StringContent className="language-yaml">
          {"kind: Pod\n# highlight-start\nmetadata:\n  name: web\n# highlight-end\nspec: {}"}
        </StringContent>
      );

      const lines = getLines();
      expect(lines.map((line) => line.textContent)).toEqual(["kind: Pod", "metadata:", "  name: web", "spec: {}"]);
      expect(lines.map((line) => line.classList.contains(HIGHLIGHTED))).toEqual([false, true, true, false]);
    });

    it("highlights the lines in a metastring range and leaves the code as it is", () => {
      render(
        <StringContent className="language-yaml" metastring="{2,3}">
          {"kind: Pod\nmetadata:\n  name: web\nspec: {}"}
        </StringContent>
      );

      const lines = getLines();
      expect(lines.map((line) => line.textContent)).toEqual(["kind: Pod", "metadata:", "  name: web", "spec: {}"]);
      expect(lines.map((line) => line.classList.contains(HIGHLIGHTED))).toEqual([false, true, true, false]);
    });
  });

  describe("copy button", () => {
    it("copies the code without the highlight comments or the trailing newline", () => {
      render(<StringContent className="language-yaml">{"kind: Pod\n# highlight-next-line\nspec: {}\n"}</StringContent>);

      fireEvent.click(screen.getByRole("button", { name: "Copy code to clipboard" }));

      expect(copy).toHaveBeenCalledWith("kind: Pod\nspec: {}");
    });

    it("hides the copy button when the metastring contains hideClipboard", () => {
      render(
        <StringContent className="language-shell" metastring='hideClipboard title="Example output"'>
          {"NAME   READY\nweb    1/1"}
        </StringContent>
      );

      expect(screen.queryByRole("button", { name: "Copy code to clipboard" })).not.toBeInTheDocument();
      expect(screen.getByText("Example output")).toBeInTheDocument();
    });

    it("shows the copy button when the metastring has other options only", () => {
      render(
        <StringContent className="language-shell" metastring='title="install.sh" showLineNumbers'>
          {"helm install"}
        </StringContent>
      );

      expect(screen.getByRole("button", { name: "Copy code to clipboard" })).toHaveClass("codeButton");
    });
  });

  describe("word wrap button", () => {
    it("hides the word wrap button when the code fits and word wrap is off", () => {
      useCodeWordWrap.mockReturnValue(wordWrapState({ isEnabled: false, isCodeScrollable: false }));

      render(<StringContent>{"{}"}</StringContent>);

      expect(screen.queryByRole("button", { name: "Toggle word wrap" })).not.toBeInTheDocument();
    });

    it("shows the word wrap button, not enabled, when the code scrolls sideways", () => {
      useCodeWordWrap.mockReturnValue(wordWrapState({ isEnabled: false, isCodeScrollable: true }));

      render(<StringContent>{"{}"}</StringContent>);

      const button = screen.getByRole("button", { name: "Toggle word wrap" });
      expect(button).toHaveClass("codeButton");
      expect(button).not.toHaveClass("wordWrapButtonEnabled");
    });

    it("shows the word wrap button as enabled while word wrap is on", () => {
      useCodeWordWrap.mockReturnValue(wordWrapState({ isEnabled: true, isCodeScrollable: false }));

      render(<StringContent>{"{}"}</StringContent>);

      expect(screen.getByRole("button", { name: "Toggle word wrap" })).toHaveClass("wordWrapButtonEnabled");
    });

    it("toggles word wrap when the button is clicked", () => {
      const state = wordWrapState({ isEnabled: false, isCodeScrollable: true });
      useCodeWordWrap.mockReturnValue(state);

      render(<StringContent>{"{}"}</StringContent>);
      fireEvent.click(screen.getByRole("button", { name: "Toggle word wrap" }));

      expect(state.toggle).toHaveBeenCalledTimes(1);
    });

    it("wraps a code block that is wider than its pre, with the real hook", () => {
      // jsdom lays nothing out, so every width is 0. Make the code wider than the pre that scrolls it.
      jest.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(800);
      jest.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(400);

      render(<StringContent>{'{"description": "a long line"}'}</StringContent>);
      const button = screen.getByRole("button", { name: "Toggle word wrap" });
      expect(button).not.toHaveClass("wordWrapButtonEnabled");

      fireEvent.click(button);

      expect(button).toHaveClass("wordWrapButtonEnabled");
      expect(screen.getByRole("code")).toHaveStyle({ whiteSpace: "pre-wrap" });

      fireEvent.click(button);

      expect(button).not.toHaveClass("wordWrapButtonEnabled");
      expect(screen.getByRole("code")).not.toHaveAttribute("style");
    });

    it("hides the word wrap button when the code fits, with the real hook", () => {
      render(<StringContent>{"{}"}</StringContent>);

      expect(screen.queryByRole("button", { name: "Toggle word wrap" })).not.toBeInTheDocument();
    });
  });
});
