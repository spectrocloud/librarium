/** @type {import('ts-jest').JestConfigWithTsJest} */

module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  moduleNameMapper: {
    ".+\\.(css|styl|less|sass|scss|png|jpg|ttf|woff|woff2|svg)$": `identity-obj-proxy`,
  },
  // The link-fix agent's tests use node:test and run in link-fix-agent.yaml.
  testPathIgnorePatterns: [`node_modules`, `\\.cache`, `<rootDir>.*/build`, `visuals`, `\\.github/link-fix-agent`],
  testEnvironment: `jsdom`,
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
};
