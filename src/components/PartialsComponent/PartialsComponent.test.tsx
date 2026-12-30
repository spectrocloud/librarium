import React from "react";
import { render, screen } from "@testing-library/react";

const category = "testCat1";
const name = "nameCat1";
const propValue = "testValue1";

// Renders the prop it receives, so the tests check that PartialsComponent passes its props on to the partial.
const Partial: React.FunctionComponent<{ propTest?: string }> = ({ propTest }) => (
  <div>
    <p>{category}</p>
    <p>{name}</p>
    <p>{propTest}</p>
  </div>
);

jest.mock("./PartialsImporter", () => {
  return jest.fn(() => {
    const allPartials: PartialsMap = {};
    const mapKey = "current".concat("#").concat(category).concat("#").concat(name);
    allPartials[mapKey] = Partial;
    return allPartials;
  });
});

jest.mock("./GetVersion", () => {
  return jest.fn(() => {
    return "current";
  });
});

import PartialsComponent from "./PartialsComponent";
import { PartialsMap } from "./PartialsImporter";

describe("PartialsComponent on a page of the current version", () => {
  it("renders the partial with the props it is given", () => {
    render(<PartialsComponent category={category} name={name} propTest={propValue} />);
    expect(screen.getByText(category)).toBeInTheDocument();
    expect(screen.getByText(name)).toBeInTheDocument();
    expect(screen.getByText(propValue)).toBeInTheDocument();
  });

  it("throws when no partial has the category and name", () => {
    expect(() => render(<PartialsComponent category="unknownCat" name="unknownName" propTest={propValue} />)).toThrow(
      "No partial found for name unknownName in category unknownCat for version current."
    );
  });
});
