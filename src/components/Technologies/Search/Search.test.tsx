import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import Search from "./Search";
import styles from "./Search.module.scss";

// The clear icon is a decorative SVG with no role name or text, so find it by the class that styles it.
function getClearIcon() {
  return screen.getByText((_content, element) => element?.classList.contains(styles.clearIcon) ?? false);
}

describe("Search component", () => {
  it("should render correctly", () => {
    render(<Search placeholder={"Search for integration..."} onSearch={jest.fn()} />);
    expect(screen.getByPlaceholderText("Search for integration...")).toHaveValue("");
  });

  it("should show the value passed in", () => {
    render(<Search placeholder={"Search for integration..."} onSearch={jest.fn()} value="Amazon" />);
    expect(screen.getByPlaceholderText("Search for integration...")).toHaveValue("Amazon");
  });

  it("should show a new value when the page passes one", () => {
    const { rerender } = render(
      <Search placeholder={"Search for integration..."} onSearch={jest.fn()} value="Amazon" />
    );

    rerender(<Search placeholder={"Search for integration..."} onSearch={jest.fn()} value="Azure" />);

    expect(screen.getByPlaceholderText("Search for integration...")).toHaveValue("Azure");
  });

  it("should call onSearch when typing", () => {
    const onSearchMock = jest.fn();
    render(<Search placeholder={"Search for integration..."} onSearch={onSearchMock} />);

    fireEvent.change(screen.getByPlaceholderText("Search for integration..."), {
      target: { value: "Amazon" },
    });

    expect(onSearchMock).toHaveBeenCalledTimes(1);
    expect(onSearchMock).toHaveBeenCalledWith("Amazon");
  });

  it("should clear input and focus when clicking clear icon", () => {
    const onSearchMock = jest.fn();
    render(<Search placeholder={"Search for integration..."} onSearch={onSearchMock} />);
    const input = screen.getByPlaceholderText("Search for integration...");

    fireEvent.change(input, {
      target: { value: "Amazon" },
    });

    // Input should have a value
    expect(input).toHaveValue("Amazon");

    fireEvent.click(getClearIcon());

    // Input should be cleared, and the search reset
    expect(input).toHaveValue("");
    expect(onSearchMock).toHaveBeenLastCalledWith("");

    // Input should be focused
    expect(input).toHaveFocus();
  });
});
