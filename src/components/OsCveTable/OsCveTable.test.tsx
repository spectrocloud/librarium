import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import fetchMock from "jest-fetch-mock";
import OsCveTable from "./OsCveTable";

const mockDataFile = {
  provider: [
    {
      kind: "os",
      metadata: {
        uid: "u-2004-0-k-12815-fips",
        summary: "Security Advisory for Ubuntu 20.04 with Kubernetes 1.28.15 FIPS",
        advCreatedTimestamp: "2025-02-05T10:06:21.041Z",
        advLastModifiedTimestamp: "2025-02-25T11:45:51.212Z",
      },
      spec: {
        assessment: {
          impact: "LOW",
          severity: "LOW",
          thirdParty: {
            isDependentOnThirdParty: true,
          },
        },
        impact: {
          isImpacting: true,
          impactedVersions: ["4.5.21", "4.5.22"],
        },
      },
    },
    {
      kind: "os",
      metadata: {
        uid: "r-9-0-k-1260",
        summary: "Security Advisory for RHEL 9 with Kubernetes 1.26.0",
        advCreatedTimestamp: "2025-01-15T12:30:00.000Z",
        advLastModifiedTimestamp: "2025-01-16T09:45:00.000Z",
      },
      spec: {
        assessment: {
          impact: "MEDIUM",
          severity: "MEDIUM",
          thirdParty: {
            isDependentOnThirdParty: false,
          },
        },
        impact: {
          isImpacting: true,
          impactedVersions: ["4.6.0", "4.6.1"],
        },
      },
    },
  ],
};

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

const ubuntuAdvisoryName = /security advisory for ubuntu 20\.04 with kubernetes 1\.28\.15/i;

describe("OsCveTable Component", () => {
  const mockData = mockDataFile;

  // Reset the mock before each test
  beforeEach(() => {
    fetchMock.resetMocks();
  });

  it("should hide loader and display packs after API call", async () => {
    fetchMock.mockResponseOnce(JSON.stringify(mockData));
    render(<OsCveTable dataOverride={mockData} />);

    expect(await screen.findByRole("link", { name: ubuntuAdvisoryName })).toBeInTheDocument();
    // antd hides its spinner in an effect after the data renders.
    await waitFor(() => expect(queryLoadingSpinners()).toHaveLength(0));
    expect(screen.getAllByText("1.28.15").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Yes").length).toBeGreaterThan(0);
  });

  it("should filter packs based on search", async () => {
    fetchMock.mockResponseOnce(JSON.stringify(mockData));
    render(<OsCveTable dataOverride={mockData} />);

    expect(await screen.findByText("RHEL")).toBeInTheDocument();

    // Fire the event to change the search textbox
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "ubuntu" } });

    expect(screen.getByRole("link", { name: ubuntuAdvisoryName })).toBeInTheDocument();
    expect(screen.queryByText("RHEL")).not.toBeInTheDocument();
  });

  it("should have unique row keys", async () => {
    // Two advisories with the same summary, so the row keys differ only if the table makes them unique.
    const [ubuntuAdvisory] = mockData.provider;
    const duplicateSummaries = {
      provider: [
        ubuntuAdvisory,
        { ...ubuntuAdvisory, metadata: { ...ubuntuAdvisory.metadata, uid: "u-2004-0-k-12815-fips-2" } },
      ],
    };
    render(<OsCveTable dataOverride={duplicateSummaries} />);

    expect(await screen.findAllByRole("link", { name: ubuntuAdvisoryName })).toHaveLength(2);
    const keys = screen
      .getAllByRole("row")
      .map((row) => row.getAttribute("data-row-key"))
      .filter((key) => key !== null);
    expect(keys).toHaveLength(2);
    expect(new Set(keys).size).toBe(2);
  });
});
