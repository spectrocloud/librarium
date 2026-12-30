/**
 * @jest-environment-options {"url": "https://docs.spectrocloud.com/release-notes/"}
 */
// The tests run on the docs site's own host, where the component shows the version selectors. On a legacy docs host,
// it links to the Find Breaking Changes page on the docs site instead. jsdom fixes the host for the whole file, so these
// tests cannot cover that.
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import ReleaseNotesBreakingChanges, { isLegacy } from "./ReleaseNotesBreakingChanges";

// Before a build, scripts/index-breaking-changes.sh writes versions.json and the breaking changes partials, and the
// _partials index imports them. Git ignores all of these, so the tests supply their own releases and partials. The
// versions are out of order because the component sorts them.
jest.mock("./versions.json", () => ["4.10.0", "4.9.0", "4.11.0", "4.10.17-patch.1", "4.10.18", "4.10.17"], {
  virtual: true,
});

jest.mock("@site/_partials", () => {
  const { createElement } = jest.requireActual<typeof import("react")>("react");
  const partial = (category: string, name: string, text: string) => ({
    frontMatter: { partial_category: category, partial_name: name },
    default: () => createElement("p", null, text),
  });
  const partials = {
    br_4_10_0: partial("breaking-changes", "4.10.0", "Breaking change shipped in 4.10.0."),
    br_4_10_17_patch_1: partial("breaking-changes", "4.10.17-patch.1", "Breaking change shipped in 4.10.17-patch.1."),
    br_4_11_0: partial("breaking-changes", "4.11.0", "Breaking change shipped in 4.11.0."),
    br_component_updates: partial(
      "breaking-changes",
      "component-updates-2026-30-TITLE-{July 24, 2026}-RANGE-4.10.0-4.10.17",
      "Breaking change shipped in the July 24 component updates."
    ),
    // A partial in another category with the same name as a release, which the list of breaking changes leaves out.
    setup_4_10_0: partial("palette-setup", "4.10.0", "Setup steps for 4.10.0."),
  };
  // A compiled ES module marks itself with a non-enumerable __esModule, so it is not one of the partials.
  return Object.defineProperty(partials, "__esModule", { value: true });
});

const currentVersionLabel = "Current Version:";
const targetVersionLabel = "Target Version:";

// react-select hides the input of a disabled select, which leaves it without a role name, so find it by its label.
function targetVersionInput() {
  return screen.getByLabelText(targetVersionLabel);
}

function openSelector(label: string) {
  fireEvent.keyDown(screen.getByRole("combobox", { name: label }), { key: "ArrowDown" });
}

function selectVersion(label: string, version: string) {
  openSelector(label);
  fireEvent.click(screen.getByRole("option", { name: version }));
}

function optionNames() {
  return screen.getAllByRole("option").map((option) => option.textContent);
}

function listedBreakingChanges() {
  return screen.queryAllByText(/^Breaking change shipped in/).map((entry) => entry.textContent);
}

describe("ReleaseNotesBreakingChanges", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("asks for the current version before the target version", () => {
    render(<ReleaseNotesBreakingChanges />);

    expect(screen.getByText(/find all the breaking changes between two releases/i)).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: currentVersionLabel })).toBeEnabled();
    expect(targetVersionInput()).toBeDisabled();
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  it("lists the releases from newest to oldest", () => {
    render(<ReleaseNotesBreakingChanges />);
    openSelector(currentVersionLabel);

    expect(optionNames()).toEqual(["4.11.0", "4.10.18", "4.10.17-patch.1", "4.10.17", "4.10.0", "4.9.0"]);
  });

  it("offers only releases newer than the current version as targets", () => {
    render(<ReleaseNotesBreakingChanges />);
    selectVersion(currentVersionLabel, "4.10.17");

    expect(targetVersionInput()).toBeEnabled();
    openSelector(targetVersionLabel);
    expect(optionNames()).toEqual(["4.11.0", "4.10.18", "4.10.17-patch.1"]);
  });

  it("lists the breaking changes after the current version up to the target version, oldest first", () => {
    render(<ReleaseNotesBreakingChanges />);
    selectVersion(currentVersionLabel, "4.9.0");
    selectVersion(targetVersionLabel, "4.10.17");

    const heading = screen.getByRole("heading", { level: 3 });
    expect(heading).toHaveTextContent("Breaking Changes from 4.9.0 to 4.10.17");
    expect(listedBreakingChanges()).toEqual([
      "Breaking change shipped in 4.10.0.",
      "Breaking change shipped in the July 24 component updates.",
    ]);
    expect(screen.getByText("4.10.0")).toBeInTheDocument();
    expect(screen.getByText("July 24, 2026 - Component Updates")).toBeInTheDocument();
    expect(screen.queryByText("Setup steps for 4.10.0.")).not.toBeInTheDocument();
  });

  it("leaves out the breaking changes of the current version, which the reader already has", () => {
    render(<ReleaseNotesBreakingChanges />);
    selectVersion(currentVersionLabel, "4.10.0");
    selectVersion(targetVersionLabel, "4.10.17");

    expect(listedBreakingChanges()).toEqual(["Breaking change shipped in the July 24 component updates."]);
    expect(screen.queryByText("Breaking change shipped in 4.10.0.")).not.toBeInTheDocument();
  });

  it("includes component updates that a reader on the end release of their range may not have yet", () => {
    render(<ReleaseNotesBreakingChanges />);
    selectVersion(currentVersionLabel, "4.10.17");
    selectVersion(targetVersionLabel, "4.10.17-patch.1");

    expect(listedBreakingChanges()).toEqual([
      "Breaking change shipped in the July 24 component updates.",
      "Breaking change shipped in 4.10.17-patch.1.",
    ]);
  });

  it("says so when no release in the range has breaking changes", () => {
    render(<ReleaseNotesBreakingChanges />);
    selectVersion(currentVersionLabel, "4.10.17-patch.1");
    selectVersion(targetVersionLabel, "4.10.18");

    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
      "Breaking Changes from 4.10.17-patch.1 to 4.10.18"
    );
    expect(screen.getByText("No breaking changes found.")).toBeInTheDocument();
    expect(listedBreakingChanges()).toEqual([]);
  });

  it("remembers the selected versions for the next visit", () => {
    const { unmount } = render(<ReleaseNotesBreakingChanges />);
    selectVersion(currentVersionLabel, "4.10.17");
    selectVersion(targetVersionLabel, "4.11.0");

    expect(localStorage.getItem("selectedFromVersion")).toBe("4.10.17");
    expect(localStorage.getItem("selectedToVersion")).toBe("4.11.0");

    unmount();
    render(<ReleaseNotesBreakingChanges />);

    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Breaking Changes from 4.10.17 to 4.11.0");
    expect(listedBreakingChanges()).toEqual([
      "Breaking change shipped in the July 24 component updates.",
      "Breaking change shipped in 4.10.17-patch.1.",
      "Breaking change shipped in 4.11.0.",
    ]);
  });

  it("ignores saved versions that are no longer listed", () => {
    localStorage.setItem("selectedFromVersion", "3.4.0");
    localStorage.setItem("selectedToVersion", "4.0.0");

    render(<ReleaseNotesBreakingChanges />);

    expect(targetVersionInput()).toBeDisabled();
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  it("clears the target version when the current version moves past it", () => {
    render(<ReleaseNotesBreakingChanges />);
    selectVersion(currentVersionLabel, "4.9.0");
    selectVersion(targetVersionLabel, "4.10.17");

    selectVersion(currentVersionLabel, "4.10.18");

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(localStorage.getItem("selectedToVersion")).toBeNull();
    expect(localStorage.getItem("selectedFromVersion")).toBe("4.10.18");
    expect(targetVersionInput()).toBeEnabled();
  });
});

describe("isLegacy", () => {
  it("is false outside the browser", () => {
    expect(isLegacy("docs.spectrocloud.com", false)).toBe(false);
  });

  it("reports whether the current host name contains the domain", () => {
    expect(isLegacy("docs.spectrocloud.com", true)).toBe(true);
    expect(isLegacy("spectrocloud.com", true)).toBe(true);
    expect(isLegacy("legacy.docs.spectrocloud.com", true)).toBe(false);
  });
});
