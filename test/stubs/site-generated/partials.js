// Stand-in for _partials/index.ts and versioned_partials/<version>/index.ts, which `npm run generate-partials` writes
// before a build. Git ignores them, and they import MDX files that Jest cannot load. No partials are registered, so
// a test of PartialsComponent supplies its own partials by mocking PartialsImporter.
export {};
