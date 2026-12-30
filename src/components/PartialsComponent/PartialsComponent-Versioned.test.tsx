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
    const mapKey = "version-4.3.x".concat("#").concat(category).concat("#").concat(name);
    allPartials[mapKey] = Partial;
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

describe("Partials Component", () => {
  it("partial exists", () => {
    render(<PartialsComponent category={category} name={name} propTest={propValue} />);
    expect(screen.getByText(category)).toBeInTheDocument();
    expect(screen.getByText(name)).toBeInTheDocument();
    expect(screen.getByText(propValue)).toBeInTheDocument();
  });

  it("partial does not exist", () => {
    expect(() => render(<PartialsComponent category="unknownCat" name="unknownName" propTest={propValue} />)).toThrow(
      "No partial found for name unknownName in category unknownCat for version 4.3.x."
    );
  });
});
