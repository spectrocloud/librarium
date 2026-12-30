/**
 * @jest-environment-options {"url": "https://docs.spectrocloud.com/release-notes/"}
 */
// The tests run on the docs site's own host, where the component shows the version selector. On a legacy docs host,
// it shows a link to the latest docs instead. jsdom fixes the host for the whole file, so these tests cannot cover that.
import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { useVersions, type GlobalVersion } from "@docusaurus/plugin-content-docs/client";
import ArchivedVersions from "../../../archiveVersions.json";
import ReleaseNotesVersions, { isExternalDomain } from "./ReleaseNotesVersions";

type DocsClient = typeof import("@docusaurus/plugin-content-docs/client");

// useVersions runs for real, reading the docs versions from the test global data, except in the tests that need docs
// versions the test site does not have. The real module imports itself, so a factory that spreads jest.requireActual
// would load it while its own mock is still being built. The mock therefore holds only useVersions, the one export
// that the component uses.
jest.mock("@docusaurus/plugin-content-docs/client", () => ({ useVersions: jest.fn() }));

const { useVersions: realUseVersions } = jest.requireActual<DocsClient>("@docusaurus/plugin-content-docs/client");
const archivedVersions = Object.entries(ArchivedVersions);

// jsdom does not implement window.open. Each test file gets its own jsdom window, so the replacement needs no restoring.
const openSpy = jest.fn<Window | null, Parameters<Window["open"]>>(() => null);
window.open = openSpy;

function openVersionSelector() {
  fireEvent.keyDown(screen.getByRole("combobox", { name: "Select release notes version" }), { key: "ArrowDown" });
}

function docsVersion(name: string, label: string, path: string): GlobalVersion {
  return { name, label, path, isLast: name === "current", mainDocId: "index", docs: [], draftIds: [] };
}

describe("ReleaseNotesVersions", () => {
  beforeEach(() => {
    jest.mocked(useVersions).mockImplementation(realUseVersions);
    window.history.pushState({}, "", "/release-notes/");
    localStorage.clear();
    openSpy.mockClear();
  });

  it("links to the Find Breaking Changes page in a tip", () => {
    render(<ReleaseNotesVersions />);

    expect(screen.getByRole("link", { name: "Find Breaking Changes" })).toHaveAttribute(
      "href",
      "https://docs.spectrocloud.com/release-notes/breaking-changes"
    );
    expect(screen.getByText(/use the version selector below/i)).toBeInTheDocument();
  });

  it("lists the latest docs version followed by every archived version", () => {
    render(<ReleaseNotesVersions />);
    openVersionSelector();

    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(1 + archivedVersions.length);
    expect(options[0]).toHaveTextContent("latest");
    archivedVersions.forEach(([versionName], index) => {
      expect(options[index + 1]).toHaveTextContent(versionName);
    });
  });

  it("marks archived versions with an external link icon", () => {
    render(<ReleaseNotesVersions />);
    openVersionSelector();

    const [firstArchivedName] = archivedVersions[0];
    expect(within(screen.getByRole("option", { name: "latest" })).queryByRole("img", { hidden: true })).toBeNull();
    expect(
      within(screen.getByRole("option", { name: firstArchivedName })).getByRole("img", { hidden: true })
    ).toHaveAttribute("data-icon", "arrow-up-right-from-square");
  });

  it("navigates to the latest release notes when the latest version is selected", () => {
    render(<ReleaseNotesVersions />);
    openVersionSelector();
    const historyLength = window.history.length;

    fireEvent.click(screen.getByRole("option", { name: "latest" }));

    expect(window.location.pathname).toBe("/release-notes");
    // A new history entry, so the browser's Back button returns the reader to the page they came from.
    expect(window.history.length).toBe(historyLength + 1);
    expect(openSpy).not.toHaveBeenCalled();
    expect(localStorage.getItem("selectedVersion")).toBe("latest");
    expect(screen.getByText("latest")).toBeInTheDocument();
  });

  it("opens the release notes of an archived version in a new tab", () => {
    const [versionName, versionUrl] = archivedVersions[0];
    render(<ReleaseNotesVersions />);
    openVersionSelector();

    fireEvent.click(screen.getByRole("option", { name: versionName }));

    expect(openSpy).toHaveBeenCalledWith(`${versionUrl}/release-notes`, "_blank");
    expect(window.location.pathname).toBe("/release-notes/");
    expect(localStorage.getItem("selectedVersion")).toBe(`${versionName} `);
  });

  it("shows the version saved by an earlier visit as selected", () => {
    const [versionName] = archivedVersions[0];
    localStorage.setItem("selectedVersion", `${versionName} `);

    render(<ReleaseNotesVersions />);

    expect(screen.getByText(versionName)).toBeInTheDocument();
    expect(screen.queryByText("Select...")).not.toBeInTheDocument();
  });

  it("selects nothing when the saved version is no longer offered", () => {
    localStorage.setItem("selectedVersion", "v3.0.x ");

    render(<ReleaseNotesVersions />);

    expect(screen.queryByText("v3.0.x")).not.toBeInTheDocument();
    expect(screen.getByText("Select...")).toBeInTheDocument();
  });

  it("builds the release notes links of versioned and externally hosted docs versions", () => {
    jest
      .mocked(useVersions)
      .mockReturnValue([
        docsVersion("current", "current", "/"),
        docsVersion("4.6", "v4.6", "/v4.6"),
        docsVersion("4.5", "v4.5", "https://version-4-5.legacy.docs.spectrocloud.com"),
      ]);
    render(<ReleaseNotesVersions />);
    openVersionSelector();

    // The current version shows as latest, whatever its label.
    expect(screen.getAllByRole("option")[0]).toHaveTextContent("latest");
    fireEvent.click(screen.getByRole("option", { name: "v4.6" }));
    expect(window.location.pathname).toBe("/v4.6/release-notes");

    openVersionSelector();
    fireEvent.click(screen.getByRole("option", { name: "v4.5" }));
    expect(openSpy).toHaveBeenCalledWith("https://version-4-5.legacy.docs.spectrocloud.com/release-notes", "_blank");
  });

  it("remembers a current docs version that shows as latest", () => {
    jest
      .mocked(useVersions)
      .mockReturnValue([docsVersion("current", "current", "/"), docsVersion("4.6", "v4.6", "/v4.6")]);
    window.history.pushState({}, "", "/v4.6/release-notes/");
    const { unmount } = render(<ReleaseNotesVersions />);
    openVersionSelector();

    fireEvent.click(screen.getByRole("option", { name: "latest" }));
    expect(window.location.pathname).toBe("/release-notes");

    unmount();
    render(<ReleaseNotesVersions />);

    expect(screen.getByText("latest")).toBeInTheDocument();
    expect(screen.queryByText("Select...")).not.toBeInTheDocument();
  });
});

describe("isExternalDomain", () => {
  it("is false outside the browser", () => {
    expect(isExternalDomain("docs.spectrocloud.com", false)).toBe(false);
  });

  it("reports whether the current host name contains the domain", () => {
    expect(isExternalDomain("docs.spectrocloud.com", true)).toBe(true);
    expect(isExternalDomain("spectrocloud.com", true)).toBe(true);
    expect(isExternalDomain("legacy.docs.spectrocloud.com", true)).toBe(false);
  });
});
