import React from "react";
import { render, screen } from "@testing-library/react";

const category = "testCat1";
const name = "nameCat1";
const propValue = "testValue1";

// Each partial renders the prop it receives, so the tests check that PartialsComponent passes its props on.
const VersionedPartial: React.FunctionComponent<{ propTest?: string }> = ({ propTest }) => (
  <div>
    <p>Partial for 4.3.x</p>
    <p>{propTest}</p>
  </div>
);

const CurrentPartial: React.FunctionComponent<{ propTest?: string }> = ({ propTest }) => (
  <div>
    <p>Partial for the current version</p>
    <p>{propTest}</p>
  </div>
);

// The page is on version 4.3.x. The partial has a 4.3.x override and a current version. Another partial exists only
// in the current version.
jest.mock("./PartialsImporter", () => {
  return jest.fn(() => {
    const allPartials: PartialsMap = {};
    allPartials["version-4.3.x".concat("#").concat(category).concat("#").concat(name)] = VersionedPartial;
    allPartials["current".concat("#").concat(category).concat("#").concat(name)] = CurrentPartial;
    allPartials["current#testCat2#nameCat2"] = CurrentPartial;
    return allPartials;
  });
});

jest.mock("./GetVersion", () => {
  return jest.fn(() => {
    return "4.3.x";
  });
});

import PartialsComponent from "./PartialsComponent";
import { PartialsMap } from "./PartialsImporter";

describe("PartialsComponent on a versioned page", () => {
  it("renders the partial for the page's version, in preference to the current one", () => {
    render(<PartialsComponent category={category} name={name} propTest={propValue} />);

    expect(screen.getByText("Partial for 4.3.x")).toBeInTheDocument();
    expect(screen.getByText(propValue)).toBeInTheDocument();
    expect(screen.queryByText("Partial for the current version")).not.toBeInTheDocument();
  });

  it("falls back to the current partial when the version has no override", () => {
    render(<PartialsComponent category="testCat2" name="nameCat2" propTest={propValue} />);

    expect(screen.getByText("Partial for the current version")).toBeInTheDocument();
    expect(screen.getByText(propValue)).toBeInTheDocument();
  });

  it("throws when no partial has the category and name", () => {
    expect(() => render(<PartialsComponent category="unknownCat" name="unknownName" propTest={propValue} />)).toThrow(
      "No partial found for name unknownName in category unknownCat for version 4.3.x."
    );
  });
});
