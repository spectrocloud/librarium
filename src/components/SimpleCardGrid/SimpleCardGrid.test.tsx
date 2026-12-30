import React from "react";
import { render, screen, within } from "@testing-library/react";
import SimpleCardGrid from "./SimpleCardGrid";

// The arrow is an SVG file that webpack turns into a component. Jest maps SVG files to an object, not a component, so
// rendering the real arrow fails. It is replaced with a marker the tests can count.
jest.mock("./SimpleCardFooterArrow", () => {
  return jest.fn(() => {
    return <span data-testid="mock-arrow"></span>;
  });
});

interface TestCard {
  title: string;
  description: string;
  buttonText: string;
  url: string;
  tags?: string[];
  icon?: string;
}

const testCards: TestCard[] = [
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

function card(title: string) {
  return screen.getByRole("link", { name: new RegExp(title) });
}

describe("SimpleCardGrid", () => {
  it.each([
    { name: "three cards", cards: testCards.slice() },
    { name: "two cards", cards: testCards.slice(1) },
    { name: "one card", cards: testCards.slice(2) },
    { name: "no cards", cards: [] },
  ])("renders each card as a link to its page, with its button: $name", ({ cards }) => {
    render(<SimpleCardGrid cards={cards} />);

    cards.forEach((tc) => {
      const link = card(tc.title);
      expect(link).toHaveAttribute("href", tc.url);
      expect(within(link).getByText(tc.description)).toBeInTheDocument();
      expect(within(link).getByRole("button", { name: tc.buttonText })).toBeInTheDocument();
    });

    expect(screen.queryAllByRole("link")).toHaveLength(cards.length);
    expect(screen.queryAllByTestId("mock-arrow")).toHaveLength(cards.length);
    expect(screen.queryAllByRole("button")).toHaveLength(cards.length);
  });

  it("numbers the cards from 1 in order", () => {
    render(<SimpleCardGrid cards={testCards} />);

    testCards.forEach((tc, index) => {
      expect(within(card(tc.title)).getByText(String(index + 1))).toBeInTheDocument();
    });
  });

  it("leaves out the numbers when hideNumber is set", () => {
    render(<SimpleCardGrid cards={testCards} hideNumber />);

    expect(screen.getByText("First Card")).toBeInTheDocument();
    ["1", "2", "3"].forEach((number) => {
      expect(screen.queryByText(number)).not.toBeInTheDocument();
    });
  });

  it("shows the card icon in place of the number", () => {
    render(<SimpleCardGrid cards={[{ ...testCards[0], icon: "cubes" }, testCards[1]]} />);

    const iconCard = card("First Card");
    expect(within(iconCard).getByRole("img", { hidden: true })).toHaveAttribute("data-icon", "cubes");
    expect(within(iconCard).queryByText("1")).not.toBeInTheDocument();
    expect(within(card("Second Card")).getByText("2")).toBeInTheDocument();
  });

  it("labels the button Learn more when the card sets no button text", () => {
    render(<SimpleCardGrid cards={[{ title: "First Card", description: "Card 1", url: "/getting-started" }]} />);

    expect(within(card("First Card")).getByRole("button", { name: "Learn more" })).toBeInTheDocument();
  });

  it("lists the environments of a card on one line, separated by dots", () => {
    render(<SimpleCardGrid cards={[{ ...testCards[0], tags: ["Edge", "Data center"] }, testCards[1]]} />);

    expect(card("First Card")).toHaveTextContent(/Environments:\s*Edge · Data center/);
    expect(card("Second Card")).not.toHaveTextContent("Environments:");
  });

  it("renders compact cards with a text link in place of the button", () => {
    const compactCards = [{ ...testCards[0], tags: ["Edge", "Airgap"] }, testCards[1]];
    render(<SimpleCardGrid compact cards={compactCards} />);

    expect(screen.queryAllByRole("button")).toHaveLength(0);
    compactCards.forEach((tc) => {
      expect(within(card(tc.title)).getByText(tc.buttonText, { selector: "span" })).toBeInTheDocument();
    });
    expect(card("First Card")).toHaveTextContent(/Environments:\s*Edge · Airgap/);
  });
});
