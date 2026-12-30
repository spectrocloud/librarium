/**
 * @jest-environment jsdom
 * @jest-environment-options {"url": "https://mocked-origin.com"}
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import FullUrlLink from "./FullUrlLink";

const mockedOrigin = "https://mocked-origin.com";

describe("FullUrlLink", () => {
  it("latest version", () => {
    const url = "/path/url";
    const text = mockedOrigin + url;
    render(<FullUrlLink path={url} />);
    expect(screen.getByRole("link", { name: text })).toHaveAttribute("href", text);
  });

  it("url with back dots", () => {
    const url = "../path/url";
    expect(() => render(<FullUrlLink path={url} />)).toThrow(
      "FullUrlLink links should provide the path of the destination URL from root, without any `./` or `..` references."
    );
  });

  it("url with back relative reference", () => {
    const url = "./path/url";
    expect(() => render(<FullUrlLink path={url} />)).toThrow(
      "FullUrlLink links should provide the path of the destination URL from root, without any `./` or `..` references."
    );
  });

  it("url with external domain", () => {
    const url = "https://google.com";
    expect(() => render(<FullUrlLink path={url} />)).toThrow(
      "FullUrlLink links should not be used for external URLs. Please use the default markdown syntax instead."
    );
  });
});
