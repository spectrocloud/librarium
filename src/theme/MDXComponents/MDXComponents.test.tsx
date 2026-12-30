import React from "react";
import { render, screen } from "@testing-library/react";
import ThemeMDXComponents from "@theme-original/MDXComponents";
import customMdxComponents from "@site/src/components/mdx/index";
import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import TOCInline from "@theme/TOCInline";
import Tooltip from "@site/src/components/Tooltip/Tooltip";
import PointsOfInterest from "@site/src/components/PointOfInterest/index";
import YouTube from "@site/src/components/Youtube/Youtube";
import Packs from "@site/src/components/Integrations/Packs/Packs";
import PacksInformation from "@site/src/components/PacksInformation/PacksInformation";
import AppTiers from "@site/src/components/Integrations/AppTiers/AppTiers";
import PacksTable from "@site/src/components/PacksTable/PacksTable";
import { TechnicalPreviewReleaseNote, DeprecatedReleaseNote } from "@site/src/components/Badges";
import SimpleCardGrid from "@site/src/components/SimpleCardGrid/index";
import ReleaseNotesVersions from "@site/src/components/ReleaseNotesVersions/index";
import ReleaseNotesBreakingChanges from "@site/src/components/ReleaseNotesBreakingChanges/index";
import PartialsComponent from "@site/src/components/PartialsComponent";
import VersionedLink from "@site/src/components/VersionedLink";
import PaletteVertexUrlMapper from "@site/src/components/PaletteVertexUrlMapper/PaletteVertexUrlMapper";
import Accordion from "@site/src/components/Accordion";
import AccordionPanel from "@site/src/components/AccordionPanel";
import RedirectPackPage from "@site/src/components/RedirectPackPage";
import OsCveTable from "@site/src/components/OsCveTable/OsCveTable";
import AskAI from "@site/src/components/AskAI/index";
import LandingHero from "@site/src/components/LandingHero/LandingHero";
import FullUrlLink from "@site/src/components/FullUrlLink";
import SwizzledAdmonition from "../Admonition";
import SwizzledCodeBlock from "../CodeBlock";
import MDXComponents from "./index";

// ReleaseNotesBreakingChanges imports versions.json, which `npm run generate-partials` writes before a build. Git
// ignores it and the CI test job does not generate it, so the test supplies an empty list.
jest.mock("../../components/ReleaseNotesBreakingChanges/versions.json", () => [], { virtual: true });

const components: Record<string, unknown> = MDXComponents;
const themeComponents: Record<string, unknown> = ThemeMDXComponents;

// The components that MDX pages use by name, each under the key that the docs use.
const customComponents: Record<string, unknown> = {
  CodeBlock: SwizzledCodeBlock,
  Accordion,
  AccordionPanel,
  Tabs,
  TabItem,
  Tooltip,
  PointsOfInterest,
  YouTube,
  Packs,
  PacksInformation,
  AppTiers,
  PacksTable,
  TOCInline,
  TpBadge: TechnicalPreviewReleaseNote,
  DeprecatedBadge: DeprecatedReleaseNote,
  SimpleCardGrid,
  ReleaseNotesVersions,
  PartialsComponent,
  VersionedLink,
  PaletteVertexUrlMapper,
  RedirectPackPage,
  OsCveTable,
  ReleaseNotesBreakingChanges,
  AskAI,
  LandingHero,
  FullUrlLink,
};

describe("MDXComponents", () => {
  it.each(Object.keys(customComponents))("maps %s to its component", (key) => {
    expect(customComponents[key]).toBeDefined();
    expect(components[key]).toBe(customComponents[key]);
  });

  it.each(Object.keys(customMdxComponents))("maps %s to the component in src/components/mdx", (key) => {
    expect(components[key]).toBe(customMdxComponents[key as keyof typeof customMdxComponents]);
  });

  it("replaces the theme's image component with the custom one", () => {
    expect(themeComponents.img).toBeDefined();
    expect(components.img).toBe(customMdxComponents.img);
    expect(components.img).not.toBe(themeComponents.img);
  });

  it.each(Object.keys(themeComponents).filter((key) => !(key in customMdxComponents)))(
    "keeps the theme's %s component",
    (key) => {
      expect(components[key]).toBe(themeComponents[key]);
    }
  );

  it("keeps the theme's headings, links, code, admonitions, and details", () => {
    expect(Object.keys(components)).toEqual(
      expect.arrayContaining(["h1", "h2", "h3", "a", "code", "pre", "admonition", "details", "Details"])
    );
  });

  it("contains only the theme's components and the custom ones", () => {
    const expectedKeys = new Set([
      ...Object.keys(themeComponents),
      ...Object.keys(customMdxComponents),
      ...Object.keys(customComponents),
    ]);
    expect(new Set(Object.keys(components))).toEqual(expectedKeys);
  });

  it("uses the swizzled code block and admonition", () => {
    expect(components.CodeBlock).toBe(SwizzledCodeBlock);
    expect(components.admonition).toBe(SwizzledAdmonition);
  });

  it("renders an MDX admonition with the custom admonition types", () => {
    const MDXAdmonition = components.admonition as React.ComponentType<{ type: string }>;
    render(<MDXAdmonition type="deprecated" />);

    expect(screen.getByText("deprecated")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Announcements" })).toHaveAttribute(
      "href",
      "/release-notes/announcements/"
    );
  });
});
