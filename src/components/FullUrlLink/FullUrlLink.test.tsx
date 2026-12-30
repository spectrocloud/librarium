/**
 * @jest-environment jsdom
 * @jest-environment-options {"url": "https://mocked-origin.com"}
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import FullUrlLink from "./FullUrlLink";

const mockedOrigin = "https://mocked-origin.com";
const relativeReferenceError =
  "FullUrlLink links should provide the path of the destination URL from root, without any `./` or `..` references.";
const externalUrlError =
  "FullUrlLink links should not be used for external URLs. Please use the default markdown syntax instead.";

describe("FullUrlLink", () => {
  it("links to the path on the current site and shows the full URL as the link text", () => {
    const path = "/apis/v1/palette-apis.json";
    const url = mockedOrigin + path;

    render(<FullUrlLink path={path} />);

    expect(screen.getByRole("link", { name: url })).toHaveAttribute("href", url);
  });

  it.each(["../path/url", "./path/url", "/docs/../path/url", "/docs/./path/url"])(
    "rejects the relative reference in %s",
    (path) => {
      expect(() => render(<FullUrlLink path={path} />)).toThrow(relativeReferenceError);
    }
  );

  it.each(["https://example.com/path", "http://example.com/path"])("rejects the external URL %s", (path) => {
    expect(() => render(<FullUrlLink path={path} />)).toThrow(externalUrlError);
  });
});
