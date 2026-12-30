import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import fetchMock from "jest-fetch-mock";
import FilteredTable from "./PacksTable";
import { toTitleCase } from "./PacksTable";

// Enable fetch mocking
fetchMock.enableMocks();

// antd measures the scrollbar with getComputedStyle(element, "::-webkit-scrollbar"). jsdom does not support the
// pseudo-element argument and logs an error for each call, so the tests drop that argument.
const jsdomGetComputedStyle: typeof window.getComputedStyle = window.getComputedStyle.bind(window);
window.getComputedStyle = (element: Element) => jsdomGetComputedStyle(element);

// antd marks its loading spinner with aria-busy. The spinner has no role or text to query it by.
function queryLoadingSpinners() {
  return screen.queryAllByText((_content, element) => element?.getAttribute("aria-busy") === "true");
}

describe("FilteredTable Tests", () => {
  const mockPacks = [
    {
      name: "alpine",
      displayName: "Alpine",
      layer: "os",
      addonType: "",
      cloudTypesFormatted: "edge-native",
      version: "0.1.0",
      status: "deprecated",
      prodStatus: "deprecated",
      packCreateDate: "2022-09-13",
      packLastModifiedDate: "2022-09-15",
      timeLastUpdated: "11 months",
      releaseType: "Experimental",
      contributor: "",
      docsURL: "",
      hash: "mock-hash-1",
    },
    {
      name: "amazon-linux-eks",
      displayName: "Amazon EKS optimized Linux",
      layer: "os",
      addonType: "",
      cloudTypesFormatted: "eks",
      version: "1.0.0",
      status: "deprecated",
      prodStatus: "deprecated",
      packCreateDate: "2021-04-21",
      packLastModifiedDate: "2021-05-07",
      timeLastUpdated: "2 years",
      releaseType: "Stable",
      contributor: "",
      docsURL: "",
      hash: "mock-hash-2",
    },
  ];

  // Reset the mock before each test
  beforeEach(() => {
    fetchMock.resetMocks();
  });

  it("should show loader initially", () => {
    // The data never arrives, so the table keeps loading and updates no state after the test ends.
    fetchMock.mockResponseOnce(() => new Promise(() => {}));
    render(<FilteredTable />);
    expect(queryLoadingSpinners()).toHaveLength(1);
  });

  it("should hide loader and display packs after API call", async () => {
    fetchMock.mockResponseOnce(JSON.stringify({ dateCreated: "2022-08-25", Packs: mockPacks }));
    render(<FilteredTable />);

    expect(await screen.findByText("Alpine")).toBeInTheDocument();
    // antd hides its spinner in an effect after the data renders.
    await waitFor(() => expect(queryLoadingSpinners()).toHaveLength(0));
    expect(screen.getByText("Amazon EKS optimized Linux")).toBeInTheDocument();
  });

  it("should filter packs based on search", async () => {
    fetchMock.mockResponseOnce(JSON.stringify({ dateCreated: "2022-08-25", Packs: mockPacks }));
    render(<FilteredTable />);

    expect(await screen.findByText("Alpine")).toBeInTheDocument();

    // Fire the event to change the search textbox
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Amazon" } });

    expect(screen.getByText("Amazon EKS optimized Linux")).toBeInTheDocument();
    expect(screen.queryByText("Alpine")).not.toBeInTheDocument();
  });

  it("shows error message when fetch fails", async () => {
    fetchMock.mockReject(new Error("fake error message"));

    render(<FilteredTable />);

    expect(await screen.findByText("Failed to load Deprecated Packs")).toBeInTheDocument();
    await waitFor(() => expect(queryLoadingSpinners()).toHaveLength(0));
  });

  it("should properly format cloud types", async () => {
    const customMockPacks = [
      {
        ...mockPacks[0],
        cloudTypesFormatted: "eks,vsphere",
      },
    ];

    fetchMock.mockResponseOnce(JSON.stringify({ dateCreated: "2022-08-25", Packs: customMockPacks }));
    render(<FilteredTable />);

    expect(await screen.findByText("Alpine")).toBeInTheDocument();

    expect(screen.getByText("EKS, vSphere")).toBeInTheDocument();
  });

  it("should have unique row keys", async () => {
    // Two packs with the same name and version, so the row keys differ only if the table makes them unique.
    const duplicatePacks = [mockPacks[0], { ...mockPacks[0], cloudTypesFormatted: "eks" }];
    fetchMock.mockResponseOnce(JSON.stringify({ dateCreated: "2022-08-25", Packs: duplicatePacks }));
    render(<FilteredTable />);

    expect(await screen.findAllByText("Alpine")).toHaveLength(2);
    const keys = screen
      .getAllByRole("row")
      .map((row) => row.getAttribute("data-row-key"))
      .filter((key) => key !== null);
    expect(keys).toHaveLength(2);
    expect(new Set(keys).size).toBe(2);
  });
});

describe("toTitleCase", () => {
  it("converts a dasherized string to title case", () => {
    expect(toTitleCase("my-example-string")).toBe("My Example String");
  });

  it("converts a camelCase string to title case", () => {
    expect(toTitleCase("myExampleString")).toBe("My Example String");
  });

  it("converts aws to AWS in a string", () => {
    expect(toTitleCase("my-example-aws-string")).toBe("My Example AWS String");
  });
});
