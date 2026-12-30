import React from "react";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import fetchMock from "jest-fetch-mock";
import FilteredTable, { toTitleCase } from "./PacksTable";
import styles from "./PacksTable.module.scss";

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

type MockPack = {
  name: string;
  displayName: string;
  cloudTypesFormatted: string;
  version: string;
  prodStatus: string;
  packLastModifiedDate: string;
  timeLastUpdated: string;
};

function pack(overrides: Partial<MockPack> & Pick<MockPack, "name">) {
  return {
    displayName: "",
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
    ...overrides,
  };
}

const mockPacks = [
  pack({
    name: "alpine",
    displayName: "Alpine",
    cloudTypesFormatted: "edge-native",
    version: "0.1.0",
    packLastModifiedDate: "2022-09-15",
    timeLastUpdated: "11 months",
  }),
  pack({ name: "amazon-linux-eks", displayName: "Amazon EKS optimized Linux" }),
];

function respondWith(packs: ReturnType<typeof pack>[]) {
  fetchMock.mockResponseOnce(JSON.stringify({ dateCreated: "2022-08-25", Packs: packs }));
}

async function renderLoaded() {
  render(<FilteredTable />);
  // antd hides its spinner in an effect after the data renders.
  await waitFor(() => expect(queryLoadingSpinners()).toHaveLength(0));
}

function packRow(name: string | RegExp) {
  return screen.getByRole("row", { name });
}

describe("FilteredTable Tests", () => {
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
    respondWith(mockPacks);
    await renderLoaded();

    expect(fetchMock).toHaveBeenCalledWith("/packs-data/packs_report.json");
    expect(screen.getByText("Alpine")).toBeInTheDocument();
    expect(screen.getByText("Amazon EKS optimized Linux")).toBeInTheDocument();
  });

  it("lists only deprecated, deleted, and disabled packs", async () => {
    respondWith([
      pack({ name: "deprecated-pack", displayName: "Deprecated Pack", prodStatus: "deprecated" }),
      pack({ name: "deleted-pack", displayName: "Deleted Pack", prodStatus: "deleted" }),
      pack({ name: "disabled-pack", displayName: "Disabled Pack", prodStatus: "disabled" }),
      pack({ name: "active-pack", displayName: "Active Pack", prodStatus: "active" }),
      pack({ name: "unknown-pack", displayName: "Unknown Pack", prodStatus: "unknown" }),
    ]);
    await renderLoaded();

    expect(screen.getByText("Deprecated Pack")).toBeInTheDocument();
    expect(screen.getByText("Deleted Pack")).toBeInTheDocument();
    expect(screen.getByText("Disabled Pack")).toBeInTheDocument();
    expect(screen.queryByText("Active Pack")).not.toBeInTheDocument();
    expect(screen.queryByText("Unknown Pack")).not.toBeInTheDocument();
  });

  it("styles each status", async () => {
    respondWith([
      pack({ name: "deprecated-pack", displayName: "Deprecated Pack", prodStatus: "deprecated" }),
      pack({ name: "deleted-pack", displayName: "Deleted Pack", prodStatus: "deleted" }),
      pack({ name: "disabled-pack", displayName: "Disabled Pack", prodStatus: "disabled" }),
    ]);
    await renderLoaded();

    ["deprecated", "deleted", "disabled"].forEach((status) => {
      expect(within(packRow(new RegExp(status, "i"))).getByText(status)).toHaveClass(styles[status]);
    });
  });

  it("names a pack that has no display name after its pack name, with no dates", async () => {
    respondWith([pack({ name: "aws-ebs-csi", displayName: "", packLastModifiedDate: "", timeLastUpdated: "" })]);
    await renderLoaded();

    const cells = within(packRow(/AWS EBS CSI/)).getAllByRole("cell");
    expect(cells.map((cell) => cell.textContent)).toEqual(["AWS EBS CSI", "EKS", "1.0.0", "deprecated", "-", "-"]);
  });

  it("colors the time since the last update by whether the pack changed in the last month", async () => {
    const tenDaysAgo = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    respondWith([
      pack({
        name: "recent",
        displayName: "Recent Pack",
        packLastModifiedDate: tenDaysAgo,
        timeLastUpdated: "10 days",
      }),
      pack({
        name: "stale",
        displayName: "Stale Pack",
        packLastModifiedDate: "2021-05-07",
        timeLastUpdated: "2 years",
      }),
    ]);
    await renderLoaded();

    expect(within(packRow(/Recent Pack/)).getByText("10 days")).toHaveClass(styles.green);
    expect(within(packRow(/Stale Pack/)).getByText("2 years")).toHaveClass(styles.red);
  });

  it("should filter packs based on search", async () => {
    respondWith(mockPacks);
    await renderLoaded();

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
    respondWith([{ ...mockPacks[0], cloudTypesFormatted: "eks,vsphere" }]);
    await renderLoaded();

    expect(screen.getByText("EKS, vSphere")).toBeInTheDocument();
  });

  it("leaves out the internal cloud types, and capitalizes cloud types it has no name for", async () => {
    respondWith([{ ...mockPacks[0], cloudTypesFormatted: "aws, nested,baremetal,coxedge,openstack" }]);
    await renderLoaded();

    expect(screen.getByText("AWS, OPENSTACK")).toBeInTheDocument();
  });

  it("should have unique row keys", async () => {
    // Two packs with the same name and version, so the row keys differ only if the table makes them unique.
    respondWith([mockPacks[0], { ...mockPacks[0], cloudTypesFormatted: "eks" }]);
    await renderLoaded();

    expect(screen.getAllByText("Alpine")).toHaveLength(2);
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
