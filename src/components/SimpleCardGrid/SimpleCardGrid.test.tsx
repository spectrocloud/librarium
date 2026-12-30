import React from "react";
import { render, screen } from "@testing-library/react";
import SimpleCardGrid from "./SimpleCardGrid";

// The arrow is an SVG file that webpack turns into a component. Jest maps SVG files to an object, not a component, so
// the arrow is replaced with a marker the tests can count.
jest.mock("./SimpleCardFooterArrow", () => {
  return jest.fn(() => {
    return <div data-testid="mock-arrow"></div>;
  });
});

describe("Display SimpleCardGrid", () => {
  interface testCard {
    title: string;
    description: string;
    buttonText: string;
    url: string;
  }

  interface testCase {
    name: string;
    cards: testCard[];
  }

  const testCards: testCard[] = [
    {
      title: "First Card",
      description: "Card 1",
      buttonText: "Learn more 1",
      url: "/getting-started/getting-started-1",
    },
    {
      title: "Second Card",
      description: "Card 2",
      buttonText: "Learn more 2",
      url: "/getting-started/getting-started-2",
    },
    {
      title: "Third Card",
      description: "Card 3",
      buttonText: "Learn more 3",
      url: "/getting-started/getting-started-3",
    },
  ];

  const testCases: testCase[] = [
    {
      name: "multiple row cards",
      cards: testCards.slice(),
    },
    {
      name: "single row cards",
      cards: testCards.slice(2),
    },
    {
      name: "less cards than a single row",
      cards: testCards.slice(1),
    },
    {
      name: "empty cards",
      cards: [],
    },
  ];

  it.each(testCases)("$name", ({ cards }) => {
    render(<SimpleCardGrid cards={cards} />);

    cards.forEach((tc) => {
      expect(screen.getByText(tc.title)).toBeInTheDocument();
      expect(screen.getByText(tc.description)).toBeInTheDocument();
      expect(screen.getByText(tc.buttonText, { selector: "button" })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: new RegExp(tc.title) })).toHaveAttribute("href", tc.url);
    });

    expect(screen.queryAllByRole("link")).toHaveLength(cards.length);
    expect(screen.queryAllByTestId("mock-arrow")).toHaveLength(cards.length);
    expect(screen.queryAllByRole("button")).toHaveLength(cards.length);
  });

  it("compact cards render text links and tags", () => {
    const compactCards = [{ ...testCards[0], tags: ["Edge", "Airgap"] }, testCards[1]];
    render(<SimpleCardGrid compact cards={compactCards} />);

    expect(screen.queryAllByRole("button")).toHaveLength(0);
    compactCards.forEach((card) => {
      expect(screen.getByText(card.title)).toBeInTheDocument();
      expect(screen.getByText(card.buttonText, { selector: "span" })).toBeInTheDocument();
    });
    expect(screen.getByText("Airgap")).toBeInTheDocument();
  });
});
