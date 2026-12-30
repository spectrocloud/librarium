import React from "react";
import { render, screen, within } from "@testing-library/react";
import Admonition from "@theme/Admonition";

// The admonition container has no role or accessible name, so it is found by the class that the Docusaurus admonition
// layout gives every admonition. The custom types' own classes are then asserted on it.
function getAdmonition() {
  return screen.getByText((_content, element) => element.classList.contains("theme-admonition"));
}

// Font Awesome hides its icons from assistive technology, so they are queried with hidden: true.
function getIcon(admonition) {
  return within(admonition).getByRole("img", { hidden: true });
}

describe("Admonition", () => {
  describe("tech preview (:::preview)", () => {
    it("renders the tech preview title, flag icon, and default warning text", () => {
      render(<Admonition type="preview" />);

      const admonition = getAdmonition();
      expect(admonition).toHaveClass("alert", "admonition-tech-preview");
      expect(within(admonition).getByText("tech preview")).toBeInTheDocument();
      expect(getIcon(admonition)).toHaveAttribute("data-icon", "flag");
      expect(admonition).toHaveTextContent(
        "This is a Tech Preview feature and is subject to change. Do not use this feature in production workloads."
      );
    });

    it("shows the admonition content instead of the default text", () => {
      render(
        <Admonition type="preview">
          <p>Cluster profile variables are a Tech Preview feature.</p>
        </Admonition>
      );

      const admonition = getAdmonition();
      expect(within(admonition).getByText("Cluster profile variables are a Tech Preview feature.")).toBeInTheDocument();
      expect(admonition).not.toHaveTextContent("subject to change");
      expect(within(admonition).getByText("tech preview")).toBeInTheDocument();
    });
  });

  describe("further guidance (:::further)", () => {
    it("renders the further guidance title, graduation cap icon, and the content", () => {
      render(
        <Admonition type="further">
          <p>Refer to the Deploy a Cluster tutorial to learn more.</p>
        </Admonition>
      );

      const admonition = getAdmonition();
      expect(admonition).toHaveClass("alert", "admonition-further-guidance");
      expect(within(admonition).getByText("further guidance")).toBeInTheDocument();
      expect(getIcon(admonition)).toHaveAttribute("data-icon", "graduation-cap");
      expect(within(admonition).getByText("Refer to the Deploy a Cluster tutorial to learn more.")).toBeInTheDocument();
    });

    it("renders only the title when the admonition has no content", () => {
      render(<Admonition type="further" />);

      expect(getAdmonition()).toHaveTextContent(/^further guidance$/);
    });
  });

  describe("deprecated (:::deprecated)", () => {
    it("renders the deprecated title, trash can icon, and default text that links to the announcements", () => {
      render(<Admonition type="deprecated" />);

      const admonition = getAdmonition();
      expect(admonition).toHaveClass("alert", "admonition-deprecated");
      expect(within(admonition).getByText("deprecated")).toBeInTheDocument();
      expect(getIcon(admonition)).toHaveAttribute("data-icon", "trash-can");
      expect(admonition).toHaveTextContent(
        "This feature is deprecated and will no longer receive new updates. Refer to the Announcements page for additional information, as well as alternatives."
      );
      expect(within(admonition).getByRole("link", { name: "Announcements" })).toHaveAttribute(
        "href",
        "/release-notes/announcements/"
      );
    });

    it("shows the admonition content instead of the default text and link", () => {
      render(
        <Admonition type="deprecated">
          <p>The Palette CLI v1 commands are deprecated.</p>
        </Admonition>
      );

      const admonition = getAdmonition();
      expect(within(admonition).getByText("The Palette CLI v1 commands are deprecated.")).toBeInTheDocument();
      expect(within(admonition).queryByRole("link", { name: "Announcements" })).not.toBeInTheDocument();
      expect(within(admonition).getByText("deprecated")).toBeInTheDocument();
    });
  });

  it.each([
    ["preview", "admonition-tech-preview"],
    ["further", "admonition-further-guidance"],
    ["deprecated", "admonition-deprecated"],
  ])("adds a custom class name to the %s admonition and keeps its own classes", (type, typeClassName) => {
    render(
      <Admonition type={type} className="release-notes-admonition">
        <p>Content</p>
      </Admonition>
    );

    expect(getAdmonition()).toHaveClass("alert", typeClassName, "release-notes-admonition");
  });

  // Types.js spreads the Docusaurus admonition types before adding the custom ones, so the built-in types must still
  // render with their own title and style.
  it.each([
    ["note", "note", "alert--secondary"],
    ["tip", "tip", "alert--success"],
    ["info", "info", "alert--info"],
    ["warning", "warning", "alert--warning"],
    ["danger", "danger", "alert--danger"],
    ["caution", "caution", "alert--warning"],
  ])("still renders the built-in %s admonition", (type, title, infimaClassName) => {
    render(
      <Admonition type={type}>
        <p>Built-in admonition content.</p>
      </Admonition>
    );

    const admonition = getAdmonition();
    expect(admonition).toHaveClass("alert", infimaClassName);
    expect(within(admonition).getByText(title)).toBeInTheDocument();
    expect(within(admonition).getByText("Built-in admonition content.")).toBeInTheDocument();
  });

  it("passes a custom title through to a built-in admonition", () => {
    render(
      <Admonition type="note" title="Before you begin">
        <p>Install the Palette CLI.</p>
      </Admonition>
    );

    const admonition = getAdmonition();
    expect(within(admonition).getByText("Before you begin")).toBeInTheDocument();
    expect(within(admonition).queryByText("note")).not.toBeInTheDocument();
  });
});
