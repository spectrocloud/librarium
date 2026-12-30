import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import WordWrapButton from "@theme/CodeBlock/WordWrapButton";

describe("CodeBlock/WordWrapButton", () => {
  it("renders a button labeled and titled for toggling word wrap", () => {
    render(<WordWrapButton className="codeButton" onClick={() => {}} isEnabled={false} />);

    const button = screen.getByRole("button", { name: "Toggle word wrap" });
    expect(button).toHaveAttribute("type", "button");
    // The title alone would also name the button, so check the explicit label separately.
    expect(button).toHaveAttribute("aria-label", "Toggle word wrap");
    expect(button).toHaveAttribute("title", "Toggle word wrap");
    expect(button).toHaveClass("clean-btn", "codeButton", { exact: true });
  });

  it("marks the button as enabled while word wrap is on", () => {
    render(<WordWrapButton className="codeButton" onClick={() => {}} isEnabled />);

    expect(screen.getByRole("button", { name: "Toggle word wrap" })).toHaveClass(
      "clean-btn",
      "codeButton",
      "wordWrapButtonEnabled",
      { exact: true }
    );
  });

  it("calls onClick when clicked", () => {
    const onClick = jest.fn();
    render(<WordWrapButton onClick={onClick} isEnabled={false} />);

    fireEvent.click(screen.getByRole("button", { name: "Toggle word wrap" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
