import React from "react";
import { render, screen } from "@testing-library/react";
import { Highlight, themes } from "prism-react-renderer";
import Line from "@theme/CodeBlock/Line";

// Renders each line the way CodeBlock/Content/String does, through Prism's Highlight render prop, which supplies the
// tokens and the prop getters that Line spreads onto its elements. A line element has no ARIA role, so the wrapped
// getLineProps adds a test ID to find it by. Plain text keeps one token per line, so the expected markup is stable.
function renderLines(code, { language = "text", classNames = [], showLineNumbers } = {}) {
  return render(
    <Highlight theme={themes.oceanicNext} code={code} language={language}>
      {({ tokens, getLineProps, getTokenProps }) => (
        <pre>
          <code>
            {tokens.map((line, i) => (
              <Line
                key={i}
                line={line}
                getLineProps={(props) => ({ ...getLineProps(props), "data-testid": "line" })}
                getTokenProps={getTokenProps}
                classNames={classNames[i]}
                showLineNumbers={showLineNumbers}
              />
            ))}
          </code>
        </pre>
      )}
    </Highlight>
  );
}

describe("CodeBlock/Line", () => {
  // React logs some mistakes, such as a key spread from getTokenProps onto a token span, only the first time a test
  // file makes them. Checking every test catches them in whichever test renders first.
  let consoleError;

  beforeEach(() => {
    consoleError = jest.spyOn(console, "error");
  });

  afterEach(() => {
    const { calls } = consoleError.mock;
    consoleError.mockRestore();
    if (calls.length > 0) {
      throw new Error(`Rendering logged ${calls.length} error(s). The first: ${calls[0][0]}`);
    }
  });

  it("renders each Prism token of the line as a span with the token's classes", () => {
    renderLines('{"name": "palette"}', { language: "json" });

    expect(screen.getByTestId("line").textContent).toBe('{"name": "palette"}');
    expect(screen.getByText('"name"')).toHaveClass("token", "property");
    expect(screen.getByText('"palette"')).toHaveClass("token", "string");
  });

  it("adds the class names it is given to the line, after Prism's token-line class", () => {
    renderLines("first\nsecond", { classNames: [["theme-code-block-highlighted-line"]] });

    const [first, second] = screen.getAllByTestId("line");
    expect(first).toHaveClass("token-line", "theme-code-block-highlighted-line", { exact: true });
    expect(second).toHaveClass("token-line", { exact: true });
  });

  it("renders a line that is only a newline as an empty line", () => {
    renderLines("first\n\nthird");

    const lines = screen.getAllByTestId("line");
    expect(lines.map((line) => line.textContent)).toEqual(["first", "", "third"]);
  });

  it("ends every line with a line break, so an empty line keeps its height", () => {
    renderLines("first\n\nthird");

    const [first, empty, third] = screen.getAllByTestId("line");
    expect(first).toContainHTML('<span class="token plain">first</span><br>');
    expect(empty).toContainHTML('<span class="token plain" style="display: inline-block;"></span><br>');
    expect(third).toContainHTML('<span class="token plain">third</span><br>');
  });

  it("puts the tokens directly in the line when line numbers are off", () => {
    renderLines("echo hello");

    const line = screen.getByTestId("line");
    expect(line).not.toHaveClass("codeLine");
    expect(line).not.toContainHTML('<span class="codeLineNumber"></span>');
    expect(line).toContainHTML('<span class="token plain">echo hello</span><br>');
  });

  it("adds a line number cell and wraps the tokens in a content cell when line numbers are on", () => {
    renderLines("echo hello\necho world", { showLineNumbers: true });

    const [first, second] = screen.getAllByTestId("line");
    expect(first).toHaveClass("token-line", "codeLine", { exact: true });
    expect(first).toContainHTML(
      '<span class="codeLineNumber"></span><span class="codeLineContent"><span class="token plain">echo hello</span></span><br>'
    );
    expect(second).toContainHTML(
      '<span class="codeLineNumber"></span><span class="codeLineContent"><span class="token plain">echo world</span></span><br>'
    );
  });

  it("keeps the highlight class next to the line number class", () => {
    renderLines("echo hello", { classNames: [["theme-code-block-highlighted-line"]], showLineNumbers: true });

    expect(screen.getByTestId("line")).toHaveClass("token-line", "theme-code-block-highlighted-line", "codeLine", {
      exact: true,
    });
  });
});
