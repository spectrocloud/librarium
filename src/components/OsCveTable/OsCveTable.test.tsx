import React, { type ComponentProps } from "react";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import OsCveTable, { capitalizeWord, toTitleCase } from "./OsCveTable";

type OsCveData = NonNullable<ComponentProps<typeof OsCveTable>["dataOverride"]>;
type Advisory = OsCveData["provider"][number];

function advisory(uid: string, summary: string, advCreatedTimestamp: string, advLastModifiedTimestamp: string) {
  return {
    kind: "os",
    metadata: { uid, summary, advCreatedTimestamp, advLastModifiedTimestamp },
    spec: {
      assessment: { impact: "LOW", severity: "LOW", thirdParty: { isDependentOnThirdParty: false } },
      impact: { isImpacting: true, impactedVersions: ["4.5.21"] },
    },
  } satisfies Advisory;
}

const ubuntuFips = advisory(
  "u-2004-0-k-12815-FIPS",
  "Security Advisory for Ubuntu 20.04 with Kubernetes 1.28.15 FIPS",
  "2025-02-05T10:06:21.041Z",
  "2025-02-25T11:45:51.212Z"
);
// Never modified since it was created.
const ubuntuRke2 = advisory(
  "u-2204-0-k-1322-0",
  "Security Advisory for Ubuntu 22.04 with RKE2 1.32.2",
  "2025-01-15T12:30:00.000Z",
  ""
);
// The ID and summary lack the OS version and Kubernetes details that the table looks for.
const rhel = advisory("r-9-0", "Security Advisory for RHEL 9", "2025-01-15T12:30:00.000Z", "2025-01-16T09:45:00.000Z");
const suse = advisory(
  "s-1505-0-k-191-0",
  "Security Advisory for openSUSE Leap 15.5 with K3s 1.9.1",
  "2025-03-01T08:05:00.000Z",
  "2025-03-02T23:59:00.000Z"
);
const mockData: OsCveData = { provider: [ubuntuFips, ubuntuRke2, rhel, suse] };

const ubuntuFipsName = /security advisory for ubuntu 20\.04 with kubernetes 1\.28\.15/i;

// antd measures the scrollbar with getComputedStyle(element, "::-webkit-scrollbar"). jsdom does not support the
// pseudo-element argument and logs an error for each call, so the tests drop that argument.
const jsdomGetComputedStyle: typeof window.getComputedStyle = window.getComputedStyle.bind(window);
window.getComputedStyle = (element: Element) => jsdomGetComputedStyle(element);

// antd marks its loading spinner with aria-busy. The spinner has no role or text to query it by.
function queryLoadingSpinners() {
  return screen.queryAllByText((_content, element) => element?.getAttribute("aria-busy") === "true");
}

// The table reads the advisories from dataOverride, so it makes no network request.
async function renderTable(data: OsCveData = mockData) {
  render(<OsCveTable dataOverride={data} />);
  // antd hides its spinner in an effect after the data renders.
  await waitFor(() => expect(queryLoadingSpinners()).toHaveLength(0));
}

function rowCells(name: RegExp) {
  return within(screen.getByRole("row", { name }))
    .getAllByRole("cell")
    .map((cell) => cell.textContent);
}

function advisoryNames() {
  return screen.getAllByRole("link").map((link) => link.textContent);
}

describe("OsCveTable", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("shows each advisory with the details it derives from the advisory ID and summary", async () => {
    await renderTable();

    expect(rowCells(ubuntuFipsName)).toEqual([
      ubuntuFips.metadata.summary,
      "Yes",
      "Ubuntu-FIPS",
      "20.04",
      "PXK",
      "1.28.15",
      "02/25/2025 11:45 UTC",
    ]);
    expect(rowCells(/ubuntu 22\.04/i)).toEqual([
      ubuntuRke2.metadata.summary,
      "No",
      "Ubuntu",
      "22.04",
      "RKE2",
      "1.32.2",
      "01/15/2025 12:30 UTC",
    ]);
    expect(rowCells(/rhel 9/i)).toEqual([
      rhel.metadata.summary,
      "No",
      "RHEL",
      "Unspecified",
      "Unspecified",
      "Unspecified",
      "01/16/2025 09:45 UTC",
    ]);
    expect(rowCells(/opensuse leap/i)).toEqual([
      suse.metadata.summary,
      "No",
      "openSUSE Leap",
      "15.05",
      "K3s",
      "1.9.1",
      "03/02/2025 23:59 UTC",
    ]);
  });

  it("shows N/A, and logs a warning, for an advisory with an invalid timestamp", async () => {
    // The component logs the invalid timestamp. Silence the log, and check it below.
    const consoleWarn = jest.spyOn(console, "warn").mockImplementation(() => {});

    await renderTable({ provider: [advisory("u-2204-0-k-1322-0", "Security Advisory for Ubuntu 22.04", "", "soon")] });

    expect(rowCells(/ubuntu 22\.04/i)).toContain("N/A");
    expect(consoleWarn).toHaveBeenCalledWith("Invalid date string: soon");
  });

  it("links each advisory to its generated page, named after the lowercase advisory ID", async () => {
    await renderTable();

    expect(screen.getByRole("link", { name: ubuntuFipsName })).toHaveAttribute(
      "href",
      "pathname:///generated/security-bulletins/os-k8s/u-2004-0-k-12815-fips.html"
    );
  });

  it("filters the advisories by name as the reader searches", async () => {
    await renderTable();

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "  UBUNTU " } });

    expect(advisoryNames()).toEqual([ubuntuFips.metadata.summary, ubuntuRke2.metadata.summary]);
    expect(screen.queryByText("RHEL")).not.toBeInTheDocument();
    expect(screen.queryByText("openSUSE Leap")).not.toBeInTheDocument();
  });

  it("sorts the advisories by name when the reader clicks the Name heading", async () => {
    await renderTable();
    expect(advisoryNames()).toEqual([ubuntuFips, ubuntuRke2, rhel, suse].map((item) => item.metadata.summary));

    fireEvent.click(screen.getByRole("columnheader", { name: /^Name/ }));

    expect(advisoryNames()).toEqual([suse, rhel, ubuntuFips, ubuntuRke2].map((item) => item.metadata.summary));
  });

  it("gives each row a unique key, even when two advisories have the same summary", async () => {
    const duplicateSummaries = {
      provider: [ubuntuFips, { ...ubuntuFips, metadata: { ...ubuntuFips.metadata, uid: "u-2004-0-k-12815-fips-2" } }],
    };
    await renderTable(duplicateSummaries);

    expect(screen.getAllByRole("link", { name: ubuntuFipsName })).toHaveLength(2);
    const keys = screen
      .getAllByRole("row")
      .map((row) => row.getAttribute("data-row-key"))
      .filter((key) => key !== null);
    expect(keys).toHaveLength(2);
    expect(new Set(keys).size).toBe(2);
  });

  it("reports an error, and lists no advisories, when the data has no advisory list", async () => {
    // The component logs the error as well as showing it. Silence the log, and check it below.
    const consoleError = jest.spyOn(console, "error").mockImplementation(() => {});

    await renderTable({} as OsCveData);

    expect(screen.getByText("Failed to load OS security advisories.")).toBeInTheDocument();
    expect(screen.queryAllByRole("link")).toHaveLength(0);
    expect(consoleError).toHaveBeenCalledWith("Error fetching OS CVE data:", expect.any(TypeError));
  });
});

describe("toTitleCase", () => {
  it("title-cases dashed and camelCase names, and keeps acronyms in capitals", () => {
    expect(toTitleCase("aws-ebs-csi")).toBe("AWS EBS CSI");
    expect(toTitleCase("myExampleString")).toBe("My Example String");
  });
});

describe("capitalizeWord", () => {
  it("returns the word in capitals", () => {
    expect(capitalizeWord("ubuntu")).toBe("UBUNTU");
  });
});
