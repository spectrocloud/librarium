import React from "react";
import { render, screen, within } from "@testing-library/react";
import SchemaItem from "./index";

// The divider is an empty styling span with no text or role, so its class is the only way to find it.
const queryDivider = () => screen.queryByText("", { selector: ".openapi-schema__divider" });

// The schema styles draw the tree lines on .openapi-schema__list-item and lay out .openapi-schema__container as a
// flex row, where the divider grows to push the badges to the right. Neither element has a role or text of its own, so
// a selector is the only way to reach them.
const getListItem = () => screen.getByText(() => true, { selector: ".openapi-schema__list-item" });
const getRowParts = () =>
  screen.getAllByText(() => true, { selector: ".openapi-schema__container > *" }).map((part) => part.className);

describe("SchemaItem", () => {
  describe("property heading", () => {
    it("shows the property name and a string schema name", () => {
      render(<SchemaItem name="clusterName" schemaName="string" schema={{ type: "string" }} />);

      expect(screen.getByText("clusterName")).toHaveClass("openapi-schema__property");
      expect(screen.getByText("clusterName")).not.toHaveClass("openapi-schema__strikethrough");
      expect(screen.getByText("string")).toHaveClass("openapi-schema__name");
    });

    it("shows an object schema name as JSON", () => {
      render(<SchemaItem name="labels" schemaName={{ type: "string", format: "uuid" }} schema={{ type: "object" }} />);

      expect(screen.getByText('{"type":"string","format":"uuid"}')).toHaveClass("openapi-schema__name");
    });

    it("shows only the name and schema name when there is no schema", () => {
      render(<SchemaItem name="extra" schemaName="any" />);

      expect(screen.getByText("extra")).toBeInTheDocument();
      expect(screen.getByText("any")).toBeInTheDocument();
      expect(screen.queryByRole("paragraph")).not.toBeInTheDocument();
      expect(queryDivider()).not.toBeInTheDocument();
    });
  });

  describe("badges", () => {
    it("shows the required badge after a divider when required is true", () => {
      render(<SchemaItem name="uid" schemaName="string" required schema={{ type: "string" }} />);

      expect(screen.getByText("required")).toHaveClass("openapi-schema__required");
      expect(queryDivider()).toBeInTheDocument();
    });

    it("shows the required badge when the property name is in the required list", () => {
      render(<SchemaItem name="uid" schemaName="string" required={["name", "uid"]} schema={{ type: "string" }} />);

      expect(screen.getByText("required")).toBeInTheDocument();
    });

    it("leaves out the required badge when the property name is not in the required list", () => {
      render(<SchemaItem name="uid" schemaName="string" required={["name"]} schema={{ type: "string" }} />);

      expect(screen.queryByText("required")).not.toBeInTheDocument();
    });

    it("shows no badges and no divider for an optional property", () => {
      render(<SchemaItem name="uid" schemaName="string" required={false} schema={{ type: "string" }} />);

      expect(screen.queryByText("required")).not.toBeInTheDocument();
      expect(screen.queryByText("nullable")).not.toBeInTheDocument();
      expect(screen.queryByText("deprecated")).not.toBeInTheDocument();
      expect(queryDivider()).not.toBeInTheDocument();
    });

    it("shows the nullable badge after a divider for a nullable schema", () => {
      render(<SchemaItem name="endpoint" schemaName="string" schema={{ type: "string", nullable: true }} />);

      expect(screen.getByText("nullable")).toHaveClass("openapi-schema__nullable");
      expect(queryDivider()).toBeInTheDocument();
    });

    it("strikes through a deprecated property and shows the deprecated badge after a divider", () => {
      render(<SchemaItem name="legacyId" schemaName="string" schema={{ type: "string", deprecated: true }} />);

      expect(screen.getByText("legacyId")).toHaveClass("openapi-schema__property", "openapi-schema__strikethrough");
      expect(screen.getByText("deprecated")).toHaveClass("openapi-schema__deprecated");
      expect(queryDivider()).toBeInTheDocument();
    });

    it("hides the required badge of a deprecated property", () => {
      render(<SchemaItem name="legacyId" schemaName="string" required schema={{ type: "string", deprecated: true }} />);

      expect(screen.getByText("deprecated")).toBeInTheDocument();
      expect(screen.queryByText("required")).not.toBeInTheDocument();
    });

    it("lays out the row as name, schema name, divider, then the nullable and required badges", () => {
      render(<SchemaItem name="endpoint" schemaName="string" required schema={{ type: "string", nullable: true }} />);

      expect(getRowParts()).toEqual([
        "openapi-schema__property",
        "openapi-schema__name",
        "openapi-schema__divider",
        "openapi-schema__nullable",
        "openapi-schema__required",
      ]);
    });

    it("puts the deprecated badge after the divider", () => {
      render(<SchemaItem name="legacyId" schemaName="string" required schema={{ type: "string", deprecated: true }} />);

      expect(getRowParts()).toEqual([
        "openapi-schema__property openapi-schema__strikethrough",
        "openapi-schema__name",
        "openapi-schema__divider",
        "openapi-schema__deprecated",
      ]);
    });
  });

  describe("qualifier message", () => {
    it("renders the qualifier message it is given as markdown", () => {
      render(<SchemaItem name="port" schemaName="integer" qualifierMessage="**Possible values:** `>= 1`" />);

      const paragraph = screen.getByRole("paragraph");
      expect(paragraph).toHaveTextContent("Possible values: >= 1");
      expect(within(paragraph).getByRole("strong")).toHaveTextContent("Possible values:");
      expect(within(paragraph).getByRole("code")).toHaveTextContent(">= 1");
    });

    it("prefers the qualifier message it is given over one generated from the schema", () => {
      render(
        <SchemaItem
          name="name"
          schemaName="string"
          qualifierMessage="Must be unique in the project."
          schema={{ type: "string", minLength: 3 }}
        />
      );

      expect(screen.getByText("Must be unique in the project.")).toBeInTheDocument();
      expect(screen.queryByText(">= 3 characters")).not.toBeInTheDocument();
    });

    it("generates the length limits from the schema when no message is given", () => {
      render(<SchemaItem name="name" schemaName="string" schema={{ type: "string", minLength: 3, maxLength: 63 }} />);

      expect(screen.getByRole("paragraph")).toHaveTextContent("Possible values: >= 3 characters and <= 63 characters");
      expect(screen.getByText(">= 3 characters")).toBeInTheDocument();
      expect(screen.getByText("<= 63 characters")).toBeInTheDocument();
    });

    it("generates the possible values from an enum when no message is given", () => {
      render(<SchemaItem name="state" schemaName="string" schema={{ type: "string", enum: ["Running", "Deleted"] }} />);

      expect(screen.getByRole("paragraph")).toHaveTextContent("Possible values: [Running, Deleted]");
      expect(screen.getAllByRole("code").map((code) => code.textContent)).toEqual(["Running", "Deleted"]);
    });

    it("renders raw HTML in a qualifier message", () => {
      render(
        <SchemaItem
          name="cron"
          schemaName="string"
          qualifierMessage='Uses the <a href="https://docs.spectrocloud.com/">cron format</a>.'
        />
      );

      expect(screen.getByRole("link", { name: "cron format" })).toHaveAttribute(
        "href",
        "https://docs.spectrocloud.com/"
      );
    });

    it("shows no qualifier message when the schema has no constraints", () => {
      render(<SchemaItem name="name" schemaName="string" schema={{ type: "string" }} />);

      expect(screen.queryByText(/Possible values/)).not.toBeInTheDocument();
      expect(screen.queryByRole("paragraph")).not.toBeInTheDocument();
    });
  });

  describe("default value", () => {
    it.each([
      ["a string", "standard", "standard"],
      ["true", true, "true"],
      // A boolean false and a zero are real defaults, so they must not be dropped as falsy values.
      ["false", false, "false"],
      ["zero", 0, "0"],
    ])("shows %s as the default value", (_, defaultValue, shown) => {
      render(<SchemaItem name="value" schemaName="string" schema={{ default: defaultValue }} />);

      const paragraph = screen.getByRole("paragraph");
      expect(paragraph).toHaveTextContent(`Default value: ${shown}`);
      expect(within(paragraph).getByRole("strong")).toHaveTextContent("Default value:");
      expect(within(paragraph).getByRole("code")).toHaveTextContent(shown);
    });

    it("shows no default value when the schema has none", () => {
      render(<SchemaItem name="value" schemaName="string" schema={{ type: "string" }} />);

      expect(screen.queryByText("Default value:")).not.toBeInTheDocument();
    });
  });

  describe("description", () => {
    it("renders markdown links and lists", () => {
      const description = [
        "Read the [API overview](https://docs.spectrocloud.com/api/) first.",
        "",
        "- Running",
        "- Deleted",
      ].join("\n");
      render(<SchemaItem name="state" schemaName="string" schema={{ description }} />);

      expect(screen.getByRole("link", { name: "API overview" })).toHaveAttribute(
        "href",
        "https://docs.spectrocloud.com/api/"
      );
      const items = within(screen.getByRole("list")).getAllByRole("listitem");
      expect(items.map((item) => item.textContent)).toEqual(["Running", "Deleted"]);
    });

    it("renders raw HTML in a description", () => {
      const description = 'See the <a href="https://docs.spectrocloud.com/clusters/">cluster guide</a>.';
      render(<SchemaItem name="cluster" schemaName="object" schema={{ description }} />);

      expect(screen.getByRole("link", { name: "cluster guide" })).toHaveAttribute(
        "href",
        "https://docs.spectrocloud.com/clusters/"
      );
      expect(screen.queryByText(/<a href/)).not.toBeInTheDocument();
    });

    it("highlights a fenced code block in its language through CodeBlock", () => {
      const description = ["Example:", "", "```yaml", "replicas: 3", "```"].join("\n");
      render(<SchemaItem name="spec" schemaName="object" schema={{ description }} />);

      expect(screen.getByRole("code")).toHaveTextContent("replicas: 3");
      // Prism marks a YAML key as an atrule. Highlighted as JSON, the key would be plain text.
      expect(screen.getByText("replicas")).toHaveClass("token", "atrule");
      expect(screen.getByRole("button", { name: "Copy code to clipboard" })).toBeInTheDocument();
      // Markdown wraps a fenced block in a <pre>, and CodeBlock renders its own, so the outer one must become a <div>.
      expect(screen.getAllByText((_, element) => element.tagName === "PRE")).toHaveLength(1);
    });

    it("highlights a fenced code block without a language as JSON, the site's default language", () => {
      const description = ["Example:", "", "```", '{"replicas": 3}', "```"].join("\n");
      render(<SchemaItem name="spec" schemaName="object" schema={{ description }} />);

      expect(screen.getByRole("code")).toHaveTextContent('{"replicas": 3}');
      expect(screen.getByText('"replicas"')).toHaveClass("token", "property");
      expect(screen.getByRole("button", { name: "Copy code to clipboard" })).toBeInTheDocument();
    });

    it("renders the qualifier message, default value, description, and nested content in that order", () => {
      render(
        <SchemaItem
          name="mode"
          schemaName="string"
          schema={{ type: "string", enum: ["auto", "manual"], default: "auto", description: "How updates apply." }}
        >
          <p>Nested properties</p>
        </SchemaItem>
      );

      expect(screen.getAllByRole("paragraph").map((paragraph) => paragraph.textContent)).toEqual([
        "Possible values: [auto, manual]",
        "Default value: auto",
        "How updates apply.",
        "Nested properties",
      ]);
    });
  });

  describe("nested content", () => {
    it("renders the property and its children in one schema list item when it is not collapsible", () => {
      render(
        <SchemaItem name="metadata" schemaName="object" schema={{ type: "object" }}>
          <p>Nested properties</p>
        </SchemaItem>
      );

      const listItem = getListItem();
      expect(within(listItem).getByText("metadata")).toHaveClass("openapi-schema__property");
      expect(within(listItem).getByText("Nested properties")).toBeInTheDocument();
    });

    it("renders only its children, in a schema list item, when it is collapsible", () => {
      render(
        <SchemaItem collapsible name="metadata" schemaName="object" required schema={{ description: "Hidden." }}>
          <p>Nested properties</p>
        </SchemaItem>
      );

      expect(within(getListItem()).getByText("Nested properties")).toBeInTheDocument();
      expect(screen.queryByText("metadata")).not.toBeInTheDocument();
      expect(screen.queryByText("required")).not.toBeInTheDocument();
      expect(screen.queryByText("Hidden.")).not.toBeInTheDocument();
    });
  });
});
