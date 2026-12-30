import React from "react";
import { act, fireEvent, isInaccessible, render, screen, within } from "@testing-library/react";
import copy from "copy-text-to-clipboard";
import CopyButton from "@theme/CodeBlock/CopyButton";

// The real package writes to the system clipboard through a hidden textarea and document.execCommand, which jsdom
// does not implement.
jest.mock("copy-text-to-clipboard", () => ({ __esModule: true, default: jest.fn(() => true) }));

// The icons are SVGs with no role or text, so they are found by the class names that the site's CSS styles them by.
const getIcon = (button, className) =>
  within(button).getByText((_content, element) => element?.classList.contains(className));

describe("CodeBlock/CopyButton", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.clearAllMocks();
  });

  it("renders a button labeled for copying the code", () => {
    render(<CopyButton code="echo hello" className="codeButton" />);

    const button = screen.getByRole("button", { name: "Copy code to clipboard" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveAttribute("title", "Copy");
    expect(button).toHaveClass("clean-btn", "codeButton", "copyButton", { exact: true });
  });

  // The site's CSS swaps the copy icon for the success icon while the button has the copied class. The label already
  // names the button, so screen readers skip the icons.
  it("holds a copy icon and a success icon that screen readers skip", () => {
    render(<CopyButton code="echo hello" />);

    const button = screen.getByRole("button", { name: "Copy code to clipboard" });
    expect(isInaccessible(getIcon(button, "copyButtonIcon"))).toBe(true);
    expect(isInaccessible(getIcon(button, "copyButtonSuccessIcon"))).toBe(true);
  });

  it("copies the code to the clipboard when clicked", () => {
    render(<CopyButton code={"kubectl get pods\nkubectl get nodes"} />);

    fireEvent.click(screen.getByRole("button", { name: "Copy code to clipboard" }));

    expect(copy).toHaveBeenCalledTimes(1);
    expect(copy).toHaveBeenCalledWith("kubectl get pods\nkubectl get nodes");
  });

  it("copies the current code after the code changes", () => {
    const { rerender } = render(<CopyButton code="first" />);
    rerender(<CopyButton code="second" />);

    fireEvent.click(screen.getByRole("button", { name: "Copy code to clipboard" }));

    expect(copy).toHaveBeenCalledWith("second");
  });

  it("shows the copied state for one second after a click", () => {
    render(<CopyButton code="echo hello" />);

    fireEvent.click(screen.getByRole("button", { name: "Copy code to clipboard" }));

    const button = screen.getByRole("button", { name: "Copied" });
    expect(button).toHaveClass("copyButtonCopied");

    act(() => {
      jest.advanceTimersByTime(999);
    });
    expect(button).toHaveAccessibleName("Copied");

    act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(button).toHaveAccessibleName("Copy code to clipboard");
    expect(button).not.toHaveClass("copyButtonCopied");
  });

  it("cancels the pending reset when it unmounts", () => {
    const { unmount } = render(<CopyButton code="echo hello" />);
    fireEvent.click(screen.getByRole("button", { name: "Copy code to clipboard" }));
    expect(jest.getTimerCount()).toBe(1);

    unmount();

    expect(jest.getTimerCount()).toBe(0);
  });
});
