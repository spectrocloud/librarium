import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import AskAI from "./AskAI";
import styles from "./AskAI.module.scss";

// The Kapa widget script adds window.Kapa on the live site. The window type does not declare it, so the tests define
// and remove it through Object.defineProperty and Reflect rather than a global type that would leak into other files.
function installKapa(): jest.Mock {
  const open = jest.fn();
  Object.defineProperty(window, "Kapa", { value: { open }, configurable: true, writable: true });
  return open;
}

describe("AskAI", () => {
  afterEach(() => {
    Reflect.deleteProperty(window, "Kapa");
  });

  it("renders a read-only text box labelled with the default prompt", () => {
    render(<AskAI />);

    const input = screen.getByRole("textbox", { name: "Ask AI to learn about Palette..." });
    expect(input).toHaveAttribute("placeholder", "Ask AI to learn about Palette...");
    expect(input).toHaveAttribute("readonly");
    expect(input).toBeEnabled();
    expect(input).toHaveValue("");
  });

  it("keeps the label text visually hidden, because the placeholder already shows the prompt", () => {
    render(<AskAI />);

    // The label text is what screen readers announce. On screen, only the placeholder shows the prompt.
    expect(screen.getByText("Ask AI to learn about Palette...")).toHaveClass(styles.srOnly);
  });

  it("uses the placeholder prop as the prompt and the accessible name", () => {
    render(<AskAI placeholder="Ask AI about Edge clusters" />);

    const input = screen.getByRole("textbox", { name: "Ask AI about Edge clusters" });
    expect(input).toHaveAttribute("placeholder", "Ask AI about Edge clusters");
    expect(screen.queryByRole("textbox", { name: "Ask AI to learn about Palette..." })).not.toBeInTheDocument();
  });

  it("opens Kapa in AI mode when the text box is clicked", () => {
    const open = installKapa();
    render(<AskAI />);

    fireEvent.click(screen.getByRole("textbox"));

    expect(open).toHaveBeenCalledTimes(1);
    expect(open).toHaveBeenCalledWith({ mode: "ai", submit: true });
  });

  it("does nothing when the text box is clicked before Kapa has loaded", () => {
    render(<AskAI />);

    expect(() => fireEvent.click(screen.getByRole("textbox"))).not.toThrow();
    expect(screen.getByRole("textbox")).toHaveValue("");
  });
});
