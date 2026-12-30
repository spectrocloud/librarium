/**
 * @jest-environment node
 * @jest-environment-options {"window": {}}
 */
// The plugin is Node build code, so it runs in the Node environment. jest.setup.ts assigns window.matchMedia for the
// jsdom tests, and the Node environment has no window, so the environment option gives it an empty one to assign to.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { Readable } = require("node:stream");
const { BASE_URL } = require("../static/scripts/constants.js");
const excludedPacks = require("../static/packs-data/exclude_packs.json");
const packsInformation = require("../static/packs-data/packs_information.json");

// The plugin calls the Palette API through src/services/api, downloads logos with node-fetch, and pauses with
// timers/promises. Each test controls all three, so no test reaches the network or waits for real.
jest.mock("../src/services/api", () => ({
  api: { get: jest.fn(), post: jest.fn() },
  callRateLimitAPI: jest.fn((apiCall) => apiCall()),
}));
// The plugin calls require("node-fetch") as the fetch function itself, so the mock is that function.
jest.mock("node-fetch", () => jest.fn());
jest.mock("timers/promises", () => ({ setTimeout: jest.fn(() => Promise.resolve()) }));

const { Response } = jest.requireActual("node-fetch");

const PALETTE = { name: "Palette Registry", uid: "registry-palette" };
const PUBLIC = { name: "Public Repo", uid: "registry-public" };
const OTHER = { name: "Other Registry", uid: "registry-other" };
const REPOSITORY_NAMES = [PALETTE.name, PUBLIC.name];
const CACHE_DIR = ".docusaurus/packs-integrations/";
const REPOS_CACHE = `${CACHE_DIR}api_repositories_response.json`;
const PACKS_CACHE = `${CACHE_DIR}api_pack_response.json`;
const LOGO_DIR = "static/img/packs/";
const COMMITTED_LOGO_DIR = "plugins/packs-logo-fallback/";
const PUBLISHED_LOGO_URL = "https://docs.spectrocloud.com/img/packs/";
const API_KEY = "test-api-key";

let api;
let callRateLimitAPI;
let fetch;
let sleep;
let logger;
let pluginPacksAndIntegrationsData;
let originalCwd;
let tempDir;
let originalEnv;

beforeEach(() => {
  originalEnv = {
    DISABLE_PACKS_INTEGRATIONS: process.env.DISABLE_PACKS_INTEGRATIONS,
    PALETTE_API_KEY: process.env.PALETTE_API_KEY,
  };
  delete process.env.DISABLE_PACKS_INTEGRATIONS;
  // The plugin reads the API key when it loads.
  process.env.PALETTE_API_KEY = API_KEY;

  // The plugin counts logo downloads in a module variable, so each test loads a fresh copy of it and of its mocks.
  jest.resetModules();
  ({ api, callRateLimitAPI } = require("../src/services/api"));
  fetch = require("node-fetch");
  ({ setTimeout: sleep } = require("timers/promises"));
  logger = require("@docusaurus/logger").default;
  ["info", "success", "warn", "error"].forEach((level) => jest.spyOn(logger, level).mockImplementation(() => {}));
  // The plugin keeps its own references to these node:fs functions, so they are spied on, passing every call through,
  // before it loads. A test can then make one cache file fail to open or write.
  jest.spyOn(fs, "open");
  jest.spyOn(fs, "writeFile");
  ({ pluginPacksAndIntegrationsData } = require("./packs-integrations"));
  // Passes every call through, so a test can check how long each logo request may take.
  jest.spyOn(AbortSignal, "timeout");

  // The plugin calls process.exit when the Palette API fails. Throw instead, so the test sees it and Jest keeps running.
  jest.spyOn(process, "exit").mockImplementation((code) => {
    throw new Error(`process.exit(${code})`);
  });

  // The plugin reads and writes paths relative to the working directory, so each test runs in an empty directory.
  originalCwd = process.cwd();
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "packs-integrations-"));
  process.chdir(tempDir);

  fetch.mockImplementation(() => Promise.resolve(notFound()));
});

afterEach(() => {
  process.chdir(originalCwd);
  fs.rmSync(tempDir, { recursive: true, force: true });
  process.exit.mockRestore();
  fs.open.mockRestore();
  fs.writeFile.mockRestore();
  AbortSignal.timeout.mockRestore();
  Object.entries(originalEnv).forEach(([name, value]) => {
    if (value === undefined) {
      delete process.env[name];
    } else {
      process.env[name] = value;
    }
  });
});

function registryItem({ name, uid }) {
  return { metadata: { name, uid } };
}

function registryEntry(registry, packName, overrides = {}) {
  return {
    uid: registry.uid,
    latestVersion: "1.2.3",
    latestPackUid: `${packName}-${registry.uid}-latest`,
    logoUrl: logoUrl(registry, packName),
    annotations: { source: "spectrocloud" },
    ...overrides,
  };
}

function logoUrl(registry, packName) {
  return `https://registry.example.com/${registry.uid}/${packName}.png`;
}

// Builds a pack as the pack search returns it. An add-on pack is a monitoring pack unless the options say otherwise,
// and an addonType of undefined builds an add-on pack without a type.
function searchItem(name, options = {}) {
  const { layer = "addon", cloudTypes = ["all"], registries } = options;
  const addonType = "addonType" in options ? options.addonType : "monitoring";
  return {
    spec: {
      name,
      displayName: `${name} display name`,
      layer,
      ...(layer === "addon" && addonType !== undefined ? { addonType } : {}),
      cloudTypes,
      registries: registries || [registryEntry(PALETTE, name)],
    },
  };
}

function packDetails(name, registryUid, tags = [], packValues = []) {
  return { name, registryUid, tags, packValues };
}

function detailsUrl(name, registryUid, cloudType = "all", layer = "addon") {
  return `v1/packs/${name}/registries/${registryUid}?cloudType=${cloudType}&layer=${layer}`;
}

// The details of every registry of every pack, for tests that do not check the details.
function allDetails(items) {
  return Object.fromEntries(
    items.flatMap((item) =>
      item.spec.registries.map((registry) => [
        detailsUrl(item.spec.name, registry.uid, "all", item.spec.layer),
        packDetails(item.spec.name, registry.uid),
      ])
    )
  );
}

function axiosError(url, status) {
  return Object.assign(new Error(`Request failed with status code ${status}`), {
    config: { url },
    response: { status },
  });
}

// Answers the Palette API calls the plugin makes. Each search page after the first is reached with a continue token.
function mockPaletteApi({
  ociRegistries = [registryItem(PUBLIC)],
  packRegistries = [registryItem(PALETTE), registryItem(OTHER)],
  searchPages = [[]],
  details = allDetails(searchPages.flat()),
} = {}) {
  api.get.mockImplementation((url) => {
    if (url === "v1/registries/oci/summary") {
      return Promise.resolve({ data: ociRegistries ? { items: ociRegistries } : {} });
    }
    if (url === "v1/registries/pack") {
      return Promise.resolve({ data: packRegistries ? { items: packRegistries } : {} });
    }
    if (Object.prototype.hasOwnProperty.call(details, url)) {
      return Promise.resolve({ data: details[url] });
    }
    return Promise.reject(axiosError(url, 404));
  });
  api.post.mockImplementation((url) => {
    const token = new URLSearchParams(url.split("?")[1]).get("continue");
    const page = token ? Number(token.replace("page-", "")) : 0;
    const next = page + 1 < searchPages.length ? `page-${page + 1}` : "";
    return Promise.resolve({ data: { items: searchPages[page], listmeta: { continue: next } } });
  });
}

function image(content, contentType = "image/png") {
  return new Response(Buffer.from(content), { status: 200, headers: { "Content-Type": contentType } });
}

function notFound() {
  return new Response("Not Found", { status: 404, headers: { "Content-Type": "text/plain" } });
}

// Answers each logo URL with the response its function returns, and any other URL with a 404.
function mockLogos(responses) {
  fetch.mockImplementation((url) => {
    const respond = responses[url];
    return respond ? Promise.resolve().then(respond) : Promise.resolve(notFound());
  });
}

function fetchedUrls() {
  return fetch.mock.calls.map(([url]) => url);
}

// The timeout, in milliseconds, of the abort signal that each logo request was sent with.
function requestTimeouts() {
  return fetch.mock.calls.map(([, init]) => {
    const index = AbortSignal.timeout.mock.results.findIndex(({ value }) => value === init.signal);
    return index === -1 ? undefined : AbortSignal.timeout.mock.calls[index][0];
  });
}

function readFile(file) {
  return fs.readFileSync(file, "utf8");
}

function writeFile(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

// The plugin starts writing a cache file without waiting for the write to finish, so a test that reads the file, or
// that ends while the write may still be running, waits for the log line the plugin prints when the write ends.
async function waitForCacheWrite(file) {
  const saved = () => logger.info.mock.calls.some(([message]) => message === `API Response saved to ${file}`);
  for (let attempt = 0; attempt < 400 && !saved(); attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
  expect(saved()).toBe(true);
}

async function loadContent(options = { repositories: REPOSITORY_NAMES }) {
  const pending = [REPOS_CACHE, PACKS_CACHE].filter((file) => !fs.existsSync(file));
  const plugin = await pluginPacksAndIntegrationsData({}, options);
  const content = await plugin.loadContent();
  await Promise.all(pending.map(waitForCacheWrite));
  return content;
}

// Loads the content for a single pack, for the tests that check how its logo is downloaded.
async function loadPackLogo(item) {
  mockPaletteApi({ searchPages: [[item]] });
  return (await loadContent()).logoFilesPathMap;
}

describe("pluginPacksAndIntegrationsData", () => {
  it("registers under the name that the integrations pages read the plugin data from", async () => {
    const plugin = await pluginPacksAndIntegrationsData({}, {});

    expect(plugin.name).toBe("plugin-packs-integrations");
    expect(plugin.loadContent).toEqual(expect.any(Function));
    expect(plugin.contentLoaded).toEqual(expect.any(Function));
    expect(logger.warn).not.toHaveBeenCalled();
  });

  describe("when DISABLE_PACKS_INTEGRATIONS is true", () => {
    beforeEach(() => {
      process.env.DISABLE_PACKS_INTEGRATIONS = "true";
    });

    it("warns that the plugin is disabled and loads no packs", async () => {
      const plugin = await pluginPacksAndIntegrationsData({}, { repositories: REPOSITORY_NAMES });

      expect(plugin.name).toBe("plugin-packs-integrations");
      expect(plugin.loadContent).toBeUndefined();
      expect(plugin.contentLoaded).toBeUndefined();
      expect(logger.warn).toHaveBeenCalledWith(
        "The Packs Integrations plugin is disabled. To enable it, set the environment variable DISABLE_PACKS_INTEGRATIONS to false."
      );
      expect(api.get).not.toHaveBeenCalled();
      expect(api.post).not.toHaveBeenCalled();
      expect(fetch).not.toHaveBeenCalled();
    });

    it("still publishes the app tier integrations", async () => {
      const plugin = await pluginPacksAndIntegrationsData({}, {});
      const setGlobalData = jest.fn();

      await plugin.allContentLoaded({
        allContent: {
          "docusaurus-plugin-content-docs": {
            default: {
              loadedVersions: [
                {
                  docs: [
                    {
                      id: "integrations/redis",
                      slug: "/integrations/redis",
                      frontMatter: { type: "appTier", title: "Redis" },
                    },
                  ],
                },
              ],
            },
          },
        },
        actions: { setGlobalData },
      });

      expect(setGlobalData).toHaveBeenCalledWith({
        integrations: [{ type: "appTier", title: "Redis", slug: "/integrations/redis", id: "integrations/redis" }],
      });
    });
  });

  it("loads the packs when DISABLE_PACKS_INTEGRATIONS is false", async () => {
    process.env.DISABLE_PACKS_INTEGRATIONS = "false";

    const plugin = await pluginPacksAndIntegrationsData({}, {});

    expect(plugin.loadContent).toEqual(expect.any(Function));
    expect(logger.warn).not.toHaveBeenCalled();
  });
});

describe("allContentLoaded", () => {
  it("publishes the app tier docs of the current docs version as integrations", async () => {
    const plugin = await pluginPacksAndIntegrationsData({}, {});
    const setGlobalData = jest.fn();
    const appTier = (name) => ({
      id: `integrations/${name}`,
      slug: `/integrations/${name}`,
      frontMatter: { type: "appTier", title: name, category: ["database"] },
    });

    await plugin.allContentLoaded({
      allContent: {
        "docusaurus-plugin-content-docs": {
          default: {
            loadedVersions: [
              {
                docs: [
                  appTier("postgres"),
                  { id: "getting-started", slug: "/getting-started", frontMatter: { title: "Getting Started" } },
                  { id: "integrations/packs", slug: "/integrations/packs", frontMatter: { type: "integration" } },
                  appTier("mysql"),
                ],
              },
              { docs: [appTier("older-version-only")] },
            ],
          },
        },
      },
      actions: { setGlobalData },
    });

    expect(setGlobalData).toHaveBeenCalledTimes(1);
    expect(setGlobalData).toHaveBeenCalledWith({
      integrations: [
        {
          type: "appTier",
          title: "postgres",
          category: ["database"],
          slug: "/integrations/postgres",
          id: "integrations/postgres",
        },
        {
          type: "appTier",
          title: "mysql",
          category: ["database"],
          slug: "/integrations/mysql",
          id: "integrations/mysql",
        },
      ],
    });
  });
});

describe("loadContent", () => {
  describe("repositories", () => {
    it("maps the configured repository names to their registries, in the configured order", async () => {
      mockPaletteApi({
        ociRegistries: [registryItem(PUBLIC)],
        packRegistries: [registryItem(OTHER), registryItem(PALETTE)],
      });

      const content = await loadContent({ repositories: [PUBLIC.name, "Missing Registry", PALETTE.name] });

      expect(api.get).toHaveBeenCalledWith("v1/registries/oci/summary");
      expect(api.get).toHaveBeenCalledWith("v1/registries/pack");
      expect(content.repositories).toEqual([PUBLIC, PALETTE]);
      expect(JSON.parse(readFile(REPOS_CACHE))).toEqual([PUBLIC, PALETTE]);
    });

    it.each([
      ["the OCI registry summary", { ociRegistries: null, packRegistries: [registryItem(PALETTE)] }, [PALETTE]],
      ["the pack registry list", { ociRegistries: [registryItem(PUBLIC)], packRegistries: null }, [PUBLIC]],
    ])("uses the other registries when %s has no items", async (_description, registries, expected) => {
      mockPaletteApi(registries);

      const content = await loadContent();

      expect(content.repositories).toEqual(expected);
    });

    it("uses no repositories when the plugin options name none", async () => {
      mockPaletteApi();

      const content = await loadContent({});

      expect(content.repositories).toEqual([]);
      expect(api.post).toHaveBeenCalledWith("/v1/packs/search?limit=100", {
        filter: { type: ["spectro", "oci"], registryUid: [] },
      });
    });

    it("exits with code 5, so the Makefile can retry with cached packs, when the registries request fails", async () => {
      const failure = axiosError("v1/registries/pack", 500);
      api.get.mockRejectedValue(failure);

      const plugin = await pluginPacksAndIntegrationsData({}, { repositories: REPOSITORY_NAMES });

      await expect(plugin.loadContent()).rejects.toThrow("process.exit(5)");
      expect(logger.error).toHaveBeenCalledWith("An error occurred while fetching registries:", failure);
      expect(api.post).not.toHaveBeenCalled();
    });
  });

  describe("pack search", () => {
    it("searches the configured registries and follows every continue token", async () => {
      mockPaletteApi({
        searchPages: [[searchItem("first")], [searchItem("second")], [searchItem("third")]],
      });

      const content = await loadContent();

      const payload = { filter: { type: ["spectro", "oci"], registryUid: [PALETTE.uid, PUBLIC.uid] } };
      expect(api.post.mock.calls).toEqual([
        ["/v1/packs/search?limit=100", payload],
        ["/v1/packs/search?limit=100&continue=page-1", payload],
        ["/v1/packs/search?limit=100&continue=page-2", payload],
      ]);
      expect(Object.keys(content.packsPaletteData)).toEqual(["first", "second", "third"]);
    });

    it("exits with code 5, so the Makefile can retry with cached packs, when the pack search fails", async () => {
      mockPaletteApi();
      const failure = axiosError("/v1/packs/search?limit=100", 429);
      api.post.mockRejectedValue(failure);

      const plugin = await pluginPacksAndIntegrationsData({}, { repositories: REPOSITORY_NAMES });

      await expect(plugin.loadContent()).rejects.toThrow("process.exit(5)");
      expect(logger.error).toHaveBeenCalledWith("An error occurred while fetching packs:", failure);
      await waitForCacheWrite(REPOS_CACHE);
    });

    it("sends the pack search and the pack details requests through the rate limiter", async () => {
      let insideRateLimiter = false;
      callRateLimitAPI.mockImplementation(async (apiCall) => {
        insideRateLimiter = true;
        try {
          return await apiCall();
        } finally {
          insideRateLimiter = false;
        }
      });
      mockPaletteApi({ searchPages: [[searchItem("nginx")]] });
      const callsOutsideRateLimiter = [];
      const recordCall =
        (implementation) =>
        (url, ...rest) => {
          if (!insideRateLimiter) {
            callsOutsideRateLimiter.push(url);
          }
          return implementation(url, ...rest);
        };
      api.get.mockImplementation(recordCall(api.get.getMockImplementation()));
      api.post.mockImplementation(recordCall(api.post.getMockImplementation()));

      await loadContent();

      expect(api.post).toHaveBeenCalledTimes(1);
      expect(api.get).toHaveBeenCalledWith(detailsUrl("nginx", PALETTE.uid));
      expect(callsOutsideRateLimiter).toEqual(["v1/registries/oci/summary", "v1/registries/pack"]);
    });
  });

  describe("pack filtering", () => {
    it("leaves out the packs in the exclude list", async () => {
      const excluded = excludedPacks[0];
      mockPaletteApi({ searchPages: [[searchItem(excluded, { layer: "k8s" }), searchItem("kept")]] });

      const content = await loadContent();

      expect(Object.keys(content.packsPaletteData)).toEqual(["kept"]);
      expect(api.get).not.toHaveBeenCalledWith(detailsUrl(excluded, PALETTE.uid, "all", "k8s"));
      expect(fetchedUrls()).not.toContain(logoUrl(PALETTE, excluded));
    });

    it("keeps the layer packs and the add-on packs of a known type that have a registry", async () => {
      mockPaletteApi({
        searchPages: [
          [
            searchItem("kubernetes", { layer: "k8s" }),
            searchItem("calico", { layer: "cni" }),
            searchItem("ubuntu", { layer: "os" }),
            searchItem("csi-aws", { layer: "csi" }),
            searchItem("prometheus", { addonType: "monitoring" }),
            searchItem("nginx", { addonType: "ingress" }),
            searchItem("unknown-type", { addonType: "not-a-pack-type" }),
            searchItem("no-type", { addonType: undefined }),
            searchItem("no-registry", { registries: [] }),
            searchItem("other-layer", { layer: "infra" }),
          ],
        ],
      });

      const content = await loadContent();

      expect(Object.keys(content.packsPaletteData)).toEqual([
        "kubernetes",
        "calico",
        "ubuntu",
        "csi-aws",
        "prometheus",
        "nginx",
      ]);
    });
  });

  describe("pack details", () => {
    it("requests the details of each pack from each of its registries for one cloud type", async () => {
      const items = [
        searchItem("nginx", {
          addonType: "ingress",
          cloudTypes: ["aws", "azure"],
          registries: [registryEntry(PALETTE, "nginx"), registryEntry(PUBLIC, "nginx")],
        }),
        searchItem("kubernetes", { layer: "k8s", cloudTypes: ["eks", "all"] }),
      ];
      const details = {
        [detailsUrl("nginx", PALETTE.uid, "aws", "addon")]: packDetails("nginx", PALETTE.uid),
        [detailsUrl("nginx", PUBLIC.uid, "aws", "addon")]: packDetails("nginx", PUBLIC.uid),
        [detailsUrl("kubernetes", PALETTE.uid, "all", "k8s")]: packDetails("kubernetes", PALETTE.uid),
      };
      mockPaletteApi({ searchPages: [items], details });

      const content = await loadContent();

      expect(content.packsPaletteDetailsData).toEqual(Object.values(details));
      expect(logger.error).not.toHaveBeenCalledWith(expect.stringContaining("Failed to fetch the details"));
    });

    it("logs the URL of each pack whose details fail to load, and keeps the details of the others", async () => {
      const items = [searchItem("broken"), searchItem("working")];
      const details = { [detailsUrl("working", PALETTE.uid)]: packDetails("working", PALETTE.uid) };
      mockPaletteApi({ searchPages: [items], details });

      const content = await loadContent();

      expect(logger.error).toHaveBeenCalledWith(
        `Failed to fetch the details for the following pack ${detailsUrl("broken", PALETTE.uid)}`
      );
      expect(content.packsPaletteDetailsData).toEqual([packDetails("working", PALETTE.uid)]);
      expect(Object.keys(content.packsPaletteData)).toEqual(["broken", "working"]);
    });
  });

  it("returns the packs, details, descriptions, repositories, and logos, and caches them for the next build", async () => {
    const kubernetes = searchItem("kubernetes", { layer: "k8s" });
    const nginx = searchItem("nginx", {
      addonType: "ingress",
      registries: [registryEntry(PALETTE, "nginx"), registryEntry(PUBLIC, "nginx")],
    });
    const prometheus = searchItem("prometheus", { registries: [registryEntry(PUBLIC, "prometheus")] });
    mockPaletteApi({ searchPages: [[kubernetes, nginx], [prometheus]] });
    mockLogos({
      [logoUrl(PALETTE, "kubernetes")]: () => image("kubernetes logo"),
      [logoUrl(PALETTE, "nginx")]: () => image("nginx logo"),
      [logoUrl(PUBLIC, "prometheus")]: () => image("<svg>prometheus</svg>", "image/svg+xml"),
    });

    const content = await loadContent();

    const expectedContent = {
      packsPaletteData: { kubernetes, nginx, prometheus },
      packsPaletteDetailsData: [
        packDetails("kubernetes", PALETTE.uid),
        packDetails("nginx", PALETTE.uid),
        packDetails("nginx", PUBLIC.uid),
        packDetails("prometheus", PUBLIC.uid),
      ],
      packsDescription: packsInformation,
      repositories: [PALETTE, PUBLIC],
      logoFilesPathMap: { kubernetes: "kubernetes.png", nginx: "nginx.png", prometheus: "prometheus.svg" },
    };
    expect({ ...content, packsPaletteData: { ...content.packsPaletteData } }).toEqual(expectedContent);
    expect(readFile(`${LOGO_DIR}kubernetes.png`)).toBe("kubernetes logo");
    expect(readFile(`${LOGO_DIR}nginx.png`)).toBe("nginx logo");
    expect(readFile(`${LOGO_DIR}prometheus.svg`)).toBe("<svg>prometheus</svg>");
    expect(JSON.parse(readFile(PACKS_CACHE))).toEqual({
      apiPacksData: expectedContent.packsPaletteDetailsData,
      packMDMap: expectedContent.packsPaletteData,
      logoUrlMap: expectedContent.logoFilesPathMap,
    });
    expect(JSON.parse(readFile(REPOS_CACHE))).toEqual(expectedContent.repositories);

    // A later build in the same workspace, such as a Makefile retry with cached packs, reads the cache files instead
    // of calling the API.
    api.get.mockClear();
    api.post.mockClear();
    fetch.mockClear();

    const cachedContent = await loadContent();

    expect(cachedContent).toEqual(expectedContent);
    expect(api.get).not.toHaveBeenCalled();
    expect(api.post).not.toHaveBeenCalled();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("uses the cached repositories and fetches the packs when only the repositories are cached", async () => {
    writeFile(REPOS_CACHE, JSON.stringify([PUBLIC]));
    mockPaletteApi({ searchPages: [[searchItem("nginx")]] });

    const content = await loadContent();

    expect(content.repositories).toEqual([PUBLIC]);
    expect(api.get).not.toHaveBeenCalledWith("v1/registries/pack");
    expect(api.post).toHaveBeenCalledWith("/v1/packs/search?limit=100", {
      filter: { type: ["spectro", "oci"], registryUid: [PUBLIC.uid] },
    });
    expect(Object.keys(content.packsPaletteData)).toEqual(["nginx"]);
  });

  it("fetches the repositories and uses the cached packs when only the packs are cached", async () => {
    const cachedPacks = {
      apiPacksData: [packDetails("nginx", PALETTE.uid)],
      packMDMap: { nginx: searchItem("nginx") },
      logoUrlMap: { nginx: "nginx.png" },
    };
    writeFile(PACKS_CACHE, JSON.stringify(cachedPacks));
    mockPaletteApi();

    const content = await loadContent();

    expect(content.repositories).toEqual([PALETTE, PUBLIC]);
    expect(JSON.parse(readFile(REPOS_CACHE))).toEqual([PALETTE, PUBLIC]);
    expect(content.packsPaletteData).toEqual(cachedPacks.packMDMap);
    expect(content.packsPaletteDetailsData).toEqual(cachedPacks.apiPacksData);
    expect(content.logoFilesPathMap).toEqual(cachedPacks.logoUrlMap);
    expect(api.post).not.toHaveBeenCalled();
    expect(fetch).not.toHaveBeenCalled();
    expect(logger.error).not.toHaveBeenCalled();
  });

  it("logs an error and uses no repositories when the cached repositories file is not valid JSON", async () => {
    writeFile(REPOS_CACHE, "{ not json");
    writeFile(PACKS_CACHE, JSON.stringify({ apiPacksData: [], packMDMap: {}, logoUrlMap: {} }));

    const content = await loadContent();

    expect(logger.error).toHaveBeenCalledWith(
      "An error occurred while reading the JSON file:",
      expect.any(SyntaxError)
    );
    expect(content.repositories).toEqual([]);
    expect(api.get).not.toHaveBeenCalled();
  });

  describe("when a cache file cannot be saved", () => {
    async function loadContentAndWaitForError(message) {
      const plugin = await pluginPacksAndIntegrationsData({}, { repositories: REPOSITORY_NAMES });
      const content = await plugin.loadContent();
      // The plugin does not wait for the cache writes, so the error arrives after loadContent returns.
      for (let attempt = 0; attempt < 400 && !logger.error.mock.calls.some(([text]) => text === message); attempt++) {
        await new Promise((resolve) => setTimeout(resolve, 5));
      }
      await waitForCacheWrite(REPOS_CACHE);
      return content;
    }

    beforeEach(() => {
      mockPaletteApi({ searchPages: [[searchItem("nginx")]] });
      mockLogos({ [logoUrl(PALETTE, "nginx")]: () => image("logo") });
    });

    it("logs the error and still returns the packs when the file cannot be opened", async () => {
      const failure = Object.assign(new Error("EACCES: permission denied"), { code: "EACCES" });
      const passThrough = fs.open.getMockImplementation();
      fs.open.mockImplementation((file, ...rest) =>
        file === PACKS_CACHE ? rest[rest.length - 1](failure) : passThrough(file, ...rest)
      );

      const content = await loadContentAndWaitForError("An error occurred while opening the JSON file:");

      expect(logger.error).toHaveBeenCalledWith("An error occurred while opening the JSON file:", failure);
      expect(Object.keys(content.packsPaletteData)).toEqual(["nginx"]);
      expect(content.logoFilesPathMap).toEqual({ nginx: "nginx.png" });
    });

    it("logs the error when the file cannot be written", async () => {
      const failure = Object.assign(new Error("ENOSPC: no space left on device"), { code: "ENOSPC" });
      const passThrough = fs.writeFile.getMockImplementation();
      fs.writeFile.mockImplementation((file, ...rest) =>
        file === PACKS_CACHE ? rest[rest.length - 1](failure) : passThrough(file, ...rest)
      );

      const content = await loadContentAndWaitForError("An error occurred while writing the JSON file:");

      expect(logger.error).toHaveBeenCalledWith("An error occurred while writing the JSON file:", failure);
      expect(Object.keys(content.packsPaletteData)).toEqual(["nginx"]);
    });
  });
});

describe("logo downloads", () => {
  it("requests the logo with the API key, as an image, with a 15-second timeout", async () => {
    mockLogos({ [logoUrl(PALETTE, "nginx")]: () => image("logo") });

    await loadPackLogo(searchItem("nginx"));

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(logoUrl(PALETTE, "nginx"), {
      headers: { "Content-Disposition": "attachment", ApiKey: API_KEY, Accept: "image/png" },
      signal: expect.any(AbortSignal),
    });
    expect(requestTimeouts()).toEqual([15000]);
  });

  it("does not look for a logo for a pack that has no registries", async () => {
    const logos = await loadPackLogo(searchItem("kubernetes", { layer: "k8s", registries: [] }));

    expect(logos).toEqual({});
    expect(fetch).not.toHaveBeenCalled();
    expect(logger.warn).not.toHaveBeenCalled();
    expect(logger.error).not.toHaveBeenCalled();
  });

  it.each([
    ["an https URL", "https://registry.example.com/logos/nginx.png", "https://registry.example.com/logos/nginx.png"],
    ["an http URL", "http://registry.example.com/logos/nginx.png", "http://registry.example.com/logos/nginx.png"],
    ["a path that starts with a slash", "/v1/packs/nginx-uid/logo", `${BASE_URL}/v1/packs/nginx-uid/logo`],
    ["a path without a leading slash", "v1/packs/nginx-uid/logo", `${BASE_URL}/v1/packs/nginx-uid/logo`],
  ])("downloads the logo from %s", async (_description, registryLogoUrl, expectedUrl) => {
    mockLogos({ [expectedUrl]: () => image("logo") });

    const logos = await loadPackLogo(
      searchItem("nginx", { registries: [registryEntry(PALETTE, "nginx", { logoUrl: registryLogoUrl })] })
    );

    expect(fetchedUrls()).toEqual([expectedUrl]);
    expect(logos).toEqual({ nginx: "nginx.png" });
  });

  it("downloads the logo of the latest pack version when the registry has no logo URL", async () => {
    const expectedUrl = `${BASE_URL}/v1/packs/nginx-latest-uid/logo`;
    mockLogos({ [expectedUrl]: () => image("logo") });

    const logos = await loadPackLogo(
      searchItem("nginx", {
        registries: [registryEntry(PALETTE, "nginx", { logoUrl: undefined, latestPackUid: "nginx-latest-uid" })],
      })
    );

    expect(fetchedUrls()).toEqual([expectedUrl]);
    expect(logos).toEqual({ nginx: "nginx.png" });
  });

  it.each([
    ["image/png", "nginx.png"],
    ["image/svg+xml", "nginx.svg"],
    ["image/jpeg", "nginx.jpeg"],
  ])("saves a logo served as %s as %s", async (contentType, fileName) => {
    mockLogos({ [logoUrl(PALETTE, "nginx")]: () => image("logo bytes", contentType) });

    const logos = await loadPackLogo(searchItem("nginx"));

    expect(logos).toEqual({ nginx: fileName });
    expect(readFile(`${LOGO_DIR}${fileName}`)).toBe("logo bytes");
  });

  it("downloads each logo once, from the first registry that has it", async () => {
    const registries = [registryEntry(PALETTE, "nginx"), registryEntry(PUBLIC, "nginx")];
    mockLogos({
      [logoUrl(PALETTE, "nginx")]: () => image("palette logo"),
      [logoUrl(PUBLIC, "nginx")]: () => image("public logo"),
    });

    const logos = await loadPackLogo(searchItem("nginx", { registries }));

    expect(fetchedUrls()).toEqual([logoUrl(PALETTE, "nginx")]);
    expect(logos).toEqual({ nginx: "nginx.png" });
    expect(readFile(`${LOGO_DIR}nginx.png`)).toBe("palette logo");
  });

  it("tries the next registry when a registry does not serve the logo", async () => {
    const registries = [registryEntry(PALETTE, "nginx"), registryEntry(PUBLIC, "nginx")];
    mockLogos({ [logoUrl(PUBLIC, "nginx")]: () => image("public logo") });

    const logos = await loadPackLogo(searchItem("nginx", { registries }));

    expect(fetchedUrls()).toEqual([logoUrl(PALETTE, "nginx"), logoUrl(PUBLIC, "nginx")]);
    expect(logos).toEqual({ nginx: "nginx.png" });
    expect(readFile(`${LOGO_DIR}nginx.png`)).toBe("public logo");
    expect(logger.warn).not.toHaveBeenCalled();
    expect(logger.error).not.toHaveBeenCalled();
  });

  it("reports the failure from the last registry it tried when no registry serves the logo", async () => {
    const registries = [registryEntry(PALETTE, "nginx"), registryEntry(PUBLIC, "nginx")];
    mockLogos({
      [logoUrl(PALETTE, "nginx")]: () => new Response("Server Error", { status: 500 }),
      [logoUrl(PUBLIC, "nginx")]: () => new Response("Forbidden", { status: 403 }),
    });

    const logos = await loadPackLogo(searchItem("nginx", { registries }));

    expect(logos).toEqual({});
    expect(logger.error).toHaveBeenCalledWith(
      `Failed to fetch logo for nginx from ${logoUrl(PUBLIC, "nginx")}. Got status 403. No fallback logo found for nginx, so the pack has no logo in this build.`
    );
  });

  it.each([
    ["text/html", () => image("<html>error</html>", "text/html"), "Received text/html instead of an image"],
    [
      "an image type with no file extension",
      () => image("logo", "image/x-unknown"),
      "Received image/x-unknown instead of an image",
    ],
    [
      "no Content-Type",
      () => new Response(Buffer.from("logo"), { status: 200 }),
      "Received no Content-Type instead of an image",
    ],
  ])("does not save a response with %s as the logo", async (_description, respond, reason) => {
    // The logo file from an earlier build shows that the download counted as a failure.
    writeFile(`${LOGO_DIR}nginx.svg`, "<svg>earlier build</svg>");
    mockLogos({ [logoUrl(PALETTE, "nginx")]: respond });

    const logos = await loadPackLogo(searchItem("nginx"));

    expect(logos).toEqual({ nginx: "nginx.svg" });
    expect(fs.readdirSync(LOGO_DIR)).toEqual(["nginx.svg"]);
    expect(logger.warn).toHaveBeenCalledWith(
      `${reason} for the logo of nginx. Used the existing local file ${LOGO_DIR}nginx.svg instead.`
    );
  });

  it("deletes the partial logo file when the download fails midway", async () => {
    const destination = `${LOGO_DIR}nginx.png`;
    let started = false;
    const interruptedBody = new Readable({
      read() {
        if (started) {
          return;
        }
        started = true;
        this.push("partial logo");
        // Fail only once the plugin has created the logo file, so that there is a partial file to delete.
        const failOnceCreated = () => {
          if (fs.existsSync(destination)) {
            this.destroy(new Error("socket hang up"));
          } else {
            setTimeout(failOnceCreated, 5);
          }
        };
        failOnceCreated();
      },
    });
    mockLogos({
      [logoUrl(PALETTE, "nginx")]: () =>
        new Response(interruptedBody, { status: 200, headers: { "Content-Type": "image/png" } }),
    });

    const logos = await loadPackLogo(searchItem("nginx"));

    expect(logos).toEqual({});
    expect(fs.existsSync(destination)).toBe(false);
    expect(logger.error).toHaveBeenCalledWith(
      "socket hang up. No fallback logo found for nginx, so the pack has no logo in this build."
    );
  });

  it("falls back to another logo when the downloaded logo cannot be saved", async () => {
    // A folder where the downloaded GIF should be saved makes the file fail to open. The fallback looks only for PNG,
    // SVG, and JPEG files, so it does not pick up the folder.
    fs.mkdirSync(`${LOGO_DIR}nginx.gif`, { recursive: true });
    writeFile(`${COMMITTED_LOGO_DIR}nginx.png`, "committed logo");
    mockLogos({ [logoUrl(PALETTE, "nginx")]: () => image("gif logo", "image/gif") });

    const logos = await loadPackLogo(searchItem("nginx"));

    expect(logos).toEqual({ nginx: "nginx.png" });
    expect(readFile(`${LOGO_DIR}nginx.png`)).toBe("committed logo");
    expect(logger.warn).toHaveBeenCalledWith(
      expect.stringMatching(
        /nginx\.gif.*\. Used the committed logo plugins\/packs-logo-fallback\/nginx\.png instead\.$/
      )
    );
  });

  it("creates the logo folder when it does not exist", async () => {
    mockLogos({ [logoUrl(PALETTE, "nginx")]: () => image("logo") });

    await loadPackLogo(searchItem("nginx"));

    expect(fs.readdirSync(LOGO_DIR)).toEqual(["nginx.png"]);
  });

  describe("rate limiting", () => {
    function packsWithLogos(count) {
      const items = Array.from({ length: count }, (_, index) => searchItem(`pack-${index + 1}`));
      mockLogos(Object.fromEntries(items.map((item) => [logoUrl(PALETTE, item.spec.name), () => image("logo")])));
      return items;
    }

    it("pauses for one second after every 10 logo downloads, and downloads nothing during a pause", async () => {
      mockPaletteApi({ searchPages: [packsWithLogos(25)] });
      const pauses = [];
      // Each pause ends on a later turn of the event loop, so a download that does not wait for it shows up in
      // the download count at the end of the pause.
      sleep.mockImplementation(() => {
        const pause = { downloadsAtStart: fetch.mock.calls.length };
        pauses.push(pause);
        return new Promise((resolve) => {
          setTimeout(() => {
            pause.downloadsAtEnd = fetch.mock.calls.length;
            resolve();
          }, 0);
        });
      });

      await loadContent();

      expect(sleep.mock.calls).toEqual([[1000], [1000]]);
      expect(pauses).toEqual([
        { downloadsAtStart: 10, downloadsAtEnd: 10 },
        { downloadsAtStart: 20, downloadsAtEnd: 20 },
      ]);
      expect(fetch).toHaveBeenCalledTimes(25);
    });

    it("does not count a failed download toward the pause", async () => {
      const items = packsWithLogos(10);
      mockLogos({
        ...Object.fromEntries(items.map((item) => [logoUrl(PALETTE, item.spec.name), () => image("logo")])),
        [logoUrl(PALETTE, "pack-1")]: () => new Response("Server Error", { status: 500 }),
      });
      writeFile(`${LOGO_DIR}pack-1.png`, "logo from an earlier build");
      mockPaletteApi({ searchPages: [items] });

      const content = await loadContent();

      expect(Object.keys(content.logoFilesPathMap)).toHaveLength(10);
      expect(sleep).not.toHaveBeenCalled();
    });
  });

  describe("fallback logos", () => {
    const registryFailure = `Failed to fetch logo for nginx from ${logoUrl(PALETTE, "nginx")}. Got status 500`;

    beforeEach(() => {
      mockPaletteApi({ searchPages: [[searchItem("nginx")]] });
    });

    function mockFailingRegistry(publishedResponses = {}) {
      mockLogos({
        [logoUrl(PALETTE, "nginx")]: () => new Response("Server Error", { status: 500 }),
        ...publishedResponses,
      });
    }

    it("reuses the logo that an earlier build saved in the workspace", async () => {
      mockFailingRegistry();
      writeFile(`${LOGO_DIR}nginx.svg`, "<svg>earlier build</svg>");

      const { logoFilesPathMap } = await loadContent();

      expect(logoFilesPathMap).toEqual({ nginx: "nginx.svg" });
      expect(fetchedUrls()).toEqual([logoUrl(PALETTE, "nginx")]);
      expect(logger.warn).toHaveBeenCalledWith(
        `${registryFailure}. Used the existing local file ${LOGO_DIR}nginx.svg instead.`
      );
    });

    it("downloads the logo that docs.spectrocloud.com published, trying each extension in turn", async () => {
      mockFailingRegistry({
        [`${PUBLISHED_LOGO_URL}nginx.svg`]: () => image("<svg>published</svg>", "image/svg+xml"),
      });

      const { logoFilesPathMap } = await loadContent();

      expect(logoFilesPathMap).toEqual({ nginx: "nginx.svg" });
      expect(readFile(`${LOGO_DIR}nginx.svg`)).toBe("<svg>published</svg>");
      expect(fetchedUrls()).toEqual([
        logoUrl(PALETTE, "nginx"),
        `${PUBLISHED_LOGO_URL}nginx.png`,
        `${PUBLISHED_LOGO_URL}nginx.svg`,
      ]);
      expect(logger.warn).toHaveBeenCalledWith(
        `${registryFailure}. Used the published logo ${PUBLISHED_LOGO_URL}nginx.svg instead.`
      );
    });

    it("does not send the Palette API key to docs.spectrocloud.com, and gives the request 15 seconds", async () => {
      mockFailingRegistry({ [`${PUBLISHED_LOGO_URL}nginx.png`]: () => image("published") });

      await loadContent();

      expect(fetch).toHaveBeenLastCalledWith(`${PUBLISHED_LOGO_URL}nginx.png`, { signal: expect.any(AbortSignal) });
      expect(requestTimeouts()).toEqual([15000, 15000]);
    });

    it("skips a published logo that is not an image", async () => {
      mockFailingRegistry({
        [`${PUBLISHED_LOGO_URL}nginx.png`]: () => image("<html>soft 404</html>", "text/html"),
        [`${PUBLISHED_LOGO_URL}nginx.jpeg`]: () => image("published jpeg", "image/jpeg"),
      });

      const { logoFilesPathMap } = await loadContent();

      expect(logoFilesPathMap).toEqual({ nginx: "nginx.jpeg" });
      expect(fs.readdirSync(LOGO_DIR)).toEqual(["nginx.jpeg"]);
    });

    it("copies the logo committed to the repository when no published logo exists", async () => {
      mockFailingRegistry();
      writeFile(`${COMMITTED_LOGO_DIR}nginx.png`, "committed logo");

      const { logoFilesPathMap } = await loadContent();

      expect(logoFilesPathMap).toEqual({ nginx: "nginx.png" });
      expect(readFile(`${LOGO_DIR}nginx.png`)).toBe("committed logo");
      expect(fetchedUrls()).toEqual([
        logoUrl(PALETTE, "nginx"),
        `${PUBLISHED_LOGO_URL}nginx.png`,
        `${PUBLISHED_LOGO_URL}nginx.svg`,
        `${PUBLISHED_LOGO_URL}nginx.jpeg`,
      ]);
      expect(logger.warn).toHaveBeenCalledWith(
        `${registryFailure}. Used the committed logo ${COMMITTED_LOGO_DIR}nginx.png instead.`
      );
    });

    it("logs an error and leaves the pack without a logo when no fallback exists", async () => {
      mockFailingRegistry();

      const { logoFilesPathMap } = await loadContent();

      expect(logoFilesPathMap).toEqual({});
      expect(fs.readdirSync(LOGO_DIR)).toEqual([]);
      expect(logger.warn).not.toHaveBeenCalled();
      expect(logger.error).toHaveBeenCalledWith(
        `${registryFailure}. No fallback logo found for nginx, so the pack has no logo in this build.`
      );
    });

    it.each([
      [
        "a published logo request that fails with a status other than 404",
        { [`${PUBLISHED_LOGO_URL}nginx.svg`]: () => new Response("Unavailable", { status: 503 }) },
        `${PUBLISHED_LOGO_URL}nginx.svg returned status 503`,
      ],
      [
        "a published logo request that is refused",
        { [`${PUBLISHED_LOGO_URL}nginx.png`]: () => new Response("Forbidden", { status: 403 }) },
        `${PUBLISHED_LOGO_URL}nginx.png returned status 403`,
      ],
      [
        "a published logo request that cannot connect",
        { [`${PUBLISHED_LOGO_URL}nginx.jpeg`]: () => Promise.reject(new Error("getaddrinfo ENOTFOUND")) },
        "getaddrinfo ENOTFOUND",
      ],
    ])("reports the error from %s when no fallback works", async (_description, publishedResponses, fallbackError) => {
      mockFailingRegistry(publishedResponses);

      const { logoFilesPathMap } = await loadContent();

      expect(logoFilesPathMap).toEqual({});
      expect(logger.error).toHaveBeenCalledWith(
        `${registryFailure}. No fallback logo found for nginx, so the pack has no logo in this build. The last fallback error was: ${fallbackError}.`
      );
    });

    it("reports the error when a committed logo cannot be copied", async () => {
      mockFailingRegistry();
      // A folder where the committed logo should be makes the copy fail.
      fs.mkdirSync(`${COMMITTED_LOGO_DIR}nginx.png`, { recursive: true });

      const { logoFilesPathMap } = await loadContent();

      expect(logoFilesPathMap).toEqual({});
      expect(logger.error).toHaveBeenCalledWith(
        expect.stringMatching(
          /^Failed to fetch logo for nginx .*\. No fallback logo found for nginx, so the pack has no logo in this build\. The last fallback error was: .*nginx\.png.*\.$/
        )
      );
    });
  });
});

describe("contentLoaded", () => {
  const tag = (name, version, packUid, parentTags = []) => ({ tag: name, version, packUid, parentTags });

  // Builds the pack metadata that loadContent returns, with the same option defaults as searchItem.
  function packMetadata(name, options = {}) {
    const { layer = "addon", registries } = options;
    const addonType = "addonType" in options ? options.addonType : "monitoring";
    return {
      spec: {
        name,
        displayName: `${name} display name`,
        layer,
        ...(layer === "addon" && addonType !== undefined ? { addonType } : {}),
        cloudTypes: ["aws", "eks"],
        registries: registries || [
          { uid: PALETTE.uid, latestVersion: "1.2.3", annotations: { source: "spectrocloud" } },
        ],
      },
    };
  }

  function content(overrides = {}) {
    return {
      packsPaletteData: {},
      packsPaletteDetailsData: [],
      packsDescription: [],
      repositories: [PALETTE, PUBLIC],
      logoFilesPathMap: {},
      ...overrides,
    };
  }

  async function runContentLoaded(pluginContent) {
    const plugin = await pluginPacksAndIntegrationsData({}, {});
    const actions = { setGlobalData: jest.fn(), addRoute: jest.fn() };
    await plugin.contentLoaded({ content: pluginContent, actions });
    expect(actions.setGlobalData).toHaveBeenCalledTimes(1);
    const [[globalData]] = actions.setGlobalData.mock.calls;
    return { ...globalData, routes: actions.addRoute.mock.calls.map(([route]) => route) };
  }

  // Each version line as "title: child packUid, ..." with the children sorted, for merges that do not keep an order.
  function versionLines(versions) {
    return Object.fromEntries(
      versions.map((root) => [
        root.title,
        (root.children || []).map((child) => `${child.title} ${child.packUid}`).sort(),
      ])
    );
  }

  it("publishes each pack with the fields the pack pages read", async () => {
    const { packs, repositories } = await runContentLoaded(
      content({
        packsPaletteData: { prometheus: packMetadata("prometheus") },
        packsPaletteDetailsData: [
          packDetails("prometheus", PALETTE.uid, [], [{ packUid: "prometheus-123", readme: "# Prometheus" }]),
        ],
        packsDescription: [
          { name: "prometheus", description: "Monitors the cluster." },
          { name: "other", description: "Another pack." },
        ],
        logoFilesPathMap: { prometheus: "prometheus.svg" },
      })
    );

    expect(repositories).toEqual([PALETTE, PUBLIC]);
    expect(packs).toEqual([
      expect.objectContaining({
        name: "prometheus",
        title: "prometheus display name",
        description: "Monitors the cluster.",
        packUidMap: { "prometheus-123": { registryUid: PALETTE.uid, readme: "# Prometheus", deprecated: false } },
        cloudTypes: ["aws", "eks"],
        type: "integration",
        category: ["monitoring"],
        packType: "monitoring",
        logoUrl: "prometheus.svg",
        tags: [],
        registries: [PALETTE.uid],
        versions: [],
        latestVersion: "1.2.3",
      }),
    ]);
    expect(logger.success).toHaveBeenCalledWith("Packs data successfully loaded 📦");
  });

  it("leaves the description empty for a pack without a custom description", async () => {
    const { packs } = await runContentLoaded(
      content({
        packsPaletteData: { prometheus: packMetadata("prometheus") },
        packsPaletteDetailsData: [packDetails("prometheus", PALETTE.uid)],
        packsDescription: [{ name: "other", description: "Another pack." }],
      })
    );

    expect(packs[0].description).toBeUndefined();
  });

  it.each([
    ["k8s", "Kubernetes"],
    ["cni", "Network"],
    ["os", "Operating System"],
    ["csi", "Storage"],
  ])("files a %s layer pack under the %s category", async (layer, category) => {
    const { packs } = await runContentLoaded(
      content({
        packsPaletteData: { "layer-pack": packMetadata("layer-pack", { layer }) },
        packsPaletteDetailsData: [packDetails("layer-pack", PALETTE.uid)],
      })
    );

    expect(packs[0]).toEqual(expect.objectContaining({ category: [category], packType: layer }));
  });

  it.each([
    ["community", { source: "community" }, { community: true, verified: false, disabled: false, deprecated: false }],
    ["verified", { source: "spectrocloud" }, { community: false, verified: true, disabled: false, deprecated: false }],
    ["disabled", { disabled: "true" }, { community: false, verified: false, disabled: true, deprecated: false }],
    [
      "deprecated",
      { system_state: "deprecated" },
      { community: false, verified: false, disabled: false, deprecated: true },
    ],
    ["unannotated", undefined, { community: false, verified: false, disabled: false, deprecated: false }],
  ])("flags a %s pack from its registry annotations", async (_description, annotations, flags) => {
    const { packs } = await runContentLoaded(
      content({
        packsPaletteData: {
          nginx: packMetadata("nginx", { registries: [{ uid: PALETTE.uid, latestVersion: "1.2.3", annotations }] }),
        },
        packsPaletteDetailsData: [packDetails("nginx", PALETTE.uid)],
      })
    );

    expect(packs[0]).toEqual(expect.objectContaining(flags));
  });

  it("marks the pack versions that their registry deprecated", async () => {
    const { packs } = await runContentLoaded(
      content({
        packsPaletteData: { nginx: packMetadata("nginx") },
        packsPaletteDetailsData: [
          packDetails(
            "nginx",
            PALETTE.uid,
            [],
            [
              { packUid: "nginx-old", readme: "old", annotations: { system_state: "deprecated" } },
              { packUid: "nginx-new", readme: "new", annotations: { system_state: "active" } },
            ]
          ),
        ],
      })
    );

    expect(packs[0].packUidMap).toEqual({
      "nginx-old": { registryUid: PALETTE.uid, readme: "old", deprecated: true },
      "nginx-new": { registryUid: PALETTE.uid, readme: "new", deprecated: false },
    });
  });

  it("takes the latest version from the first configured repository, or else from the first registry of the pack", async () => {
    const registries = [
      { uid: PUBLIC.uid, latestVersion: "2.1.1", annotations: {} },
      { uid: PALETTE.uid, latestVersion: "1.9.1", annotations: {} },
      { uid: OTHER.uid, latestVersion: "3.0.0", annotations: {} },
    ];
    const { packs } = await runContentLoaded(
      content({
        packsPaletteData: {
          both: packMetadata("both", { registries: [registries[0], registries[1]] }),
          "not-preferred": packMetadata("not-preferred", { registries: [registries[0], registries[2]] }),
        },
        packsPaletteDetailsData: [
          packDetails("both", PUBLIC.uid),
          packDetails("both", PALETTE.uid),
          packDetails("not-preferred", PUBLIC.uid),
        ],
      })
    );

    expect(packs.map(({ name, latestVersion, registries: uids }) => ({ name, latestVersion, uids }))).toEqual([
      { name: "both", latestVersion: "1.9.1", uids: [PUBLIC.uid, PALETTE.uid] },
      { name: "not-preferred", latestVersion: "2.1.1", uids: [PUBLIC.uid, OTHER.uid] },
    ]);
  });

  it("leaves out the details from registries that are not configured, and packs that only they have", async () => {
    const { packs, routes } = await runContentLoaded(
      content({
        packsPaletteData: {
          nginx: packMetadata("nginx"),
          "other-only": packMetadata("other-only"),
        },
        packsPaletteDetailsData: [
          packDetails(
            "nginx",
            PALETTE.uid,
            [tag("1.2.x", "1.2.3", "palette-12x"), tag("1.2.3", "1.2.3", "palette-123", ["1.2.x"])],
            [{ packUid: "palette-123", readme: "palette" }]
          ),
          packDetails(
            "nginx",
            OTHER.uid,
            [tag("3.4.x", "3.4.5", "other-34x"), tag("3.4.5", "3.4.5", "other-345", ["3.4.x"])],
            [{ packUid: "other-345", readme: "other" }]
          ),
          packDetails("other-only", OTHER.uid),
        ],
      })
    );

    expect(packs.map(({ name }) => name)).toEqual(["nginx"]);
    expect(versionLines(packs[0].versions)).toEqual({ "1.2.x": ["1.2.3 palette-123"] });
    expect(Object.keys(packs[0].packUidMap)).toEqual(["palette-123"]);
    expect(routes.map(({ data }) => data.name)).toEqual(["nginx"]);
  });

  it("leaves out an add-on pack that has no add-on type", async () => {
    const { packs } = await runContentLoaded(
      content({
        packsPaletteData: { untyped: packMetadata("untyped", { addonType: undefined }), typed: packMetadata("typed") },
        packsPaletteDetailsData: [packDetails("untyped", PALETTE.uid), packDetails("typed", PALETTE.uid)],
      })
    );

    expect(packs.map(({ name }) => name)).toEqual(["typed"]);
  });

  describe("versions", () => {
    it("groups the versions under their x.y.x version lines, newest first", async () => {
      const { packs } = await runContentLoaded(
        content({
          packsPaletteData: { nginx: packMetadata("nginx") },
          packsPaletteDetailsData: [
            packDetails("nginx", PALETTE.uid, [
              tag("1.9.x", "1.9.12", "uid-19x", ["1.x"]),
              tag("1.10.2", "1.10.2", "uid-1102", ["1.10.x", "1.x"]),
              tag("1.9.3", "1.9.3", "uid-193", ["1.9.x"]),
              tag("1.10.x", "1.10.10", "uid-110x", ["1.x"]),
              tag("1.10.10", "1.10.10", "uid-11010", ["1.10.x"]),
              tag("1.9.12", "1.9.12", "uid-1912", ["1.9.x"]),
              tag("1.10.4", "1.10.4", "uid-1104", ["1.10.x"]),
            ]),
          ],
        })
      );

      expect(packs[0].versions).toEqual([
        {
          title: "1.10.x",
          value: "1.10.10",
          packUid: "uid-110x",
          children: [
            { title: "1.10.10", value: "1.10.10", packUid: "uid-11010" },
            { title: "1.10.4", value: "1.10.4", packUid: "uid-1104" },
            { title: "1.10.2", value: "1.10.2", packUid: "uid-1102" },
          ],
        },
        {
          title: "1.9.x",
          value: "1.9.12",
          packUid: "uid-19x",
          children: [
            { title: "1.9.12", value: "1.9.12", packUid: "uid-1912" },
            { title: "1.9.3", value: "1.9.3", packUid: "uid-193" },
          ],
        },
      ]);
    });

    it("sorts versions with a leading zero or only two parts by their numeric value", async () => {
      const { packs } = await runContentLoaded(
        content({
          packsPaletteData: { nginx: packMetadata("nginx") },
          packsPaletteDetailsData: [
            packDetails("nginx", PALETTE.uid, [
              tag("2.4.x", "2.4.11", "uid-24x"),
              tag("2.4.03", "2.4.03", "uid-243", ["2.4.x"]),
              tag("2.4", "2.4", "uid-24", ["2.4.x"]),
              tag("2.4.11", "2.4.11", "uid-2411", ["2.4.x"]),
              tag("2.4.5", "2.4.5", "uid-245", ["2.4.x"]),
            ]),
          ],
        })
      );

      expect(packs[0].versions[0].children.map(({ title }) => title)).toEqual(["2.4.11", "2.4.5", "2.4.03", "2.4"]);
    });

    it("finds the x.y.x version line of a version wherever it is in the parent tags", async () => {
      const { packs } = await runContentLoaded(
        content({
          packsPaletteData: { nginx: packMetadata("nginx") },
          packsPaletteDetailsData: [
            packDetails("nginx", PALETTE.uid, [
              tag("1.10.x", "1.10.4", "uid-110x", ["1.x"]),
              tag("1.10.4", "1.10.4", "uid-1104", ["1.x", "1.10.x"]),
              tag("1.10.2", "1.10.2", "uid-1102", ["1.10.x", "1.x"]),
            ]),
          ],
        })
      );

      expect(versionLines(packs[0].versions)).toEqual({ "1.10.x": ["1.10.2 uid-1102", "1.10.4 uid-1104"] });
    });

    it("leaves out the versions that belong to no x.y.x version line", async () => {
      const { packs } = await runContentLoaded(
        content({
          packsPaletteData: { nginx: packMetadata("nginx") },
          packsPaletteDetailsData: [
            packDetails("nginx", PALETTE.uid, [
              tag("1.2.x", "1.2.3", "uid-12x"),
              tag("1.2.3", "1.2.3", "uid-123", ["1.2.x"]),
              tag("1.x", "1.2.3", "uid-1x"),
              tag("1.3.1", "1.3.1", "uid-131", ["1.3.x"]),
              tag("2.1.1", "2.1.1", "uid-211", ["2.x"]),
              tag("1.2.4.x", "1.2.4", "uid-124x"),
              { tag: "1.2.5-no-parent-tags", version: "1.2.5", packUid: "uid-125" },
            ]),
          ],
        })
      );

      expect(versionLines(packs[0].versions)).toEqual({ "1.2.x": ["1.2.3 uid-123"] });
    });

    it("keeps a version whose number is not semantic", async () => {
      const { packs } = await runContentLoaded(
        content({
          packsPaletteData: { nginx: packMetadata("nginx") },
          packsPaletteDetailsData: [
            packDetails("nginx", PALETTE.uid, [
              tag("1.2.x", "1.2.3", "uid-12x"),
              tag("1.2.3", "1.2.3", "uid-123", ["1.2.x"]),
              tag("1.2-stable", "stable", "uid-stable", ["1.2.x"]),
            ]),
          ],
        })
      );

      expect(versionLines(packs[0].versions)).toEqual({ "1.2.x": ["1.2-stable uid-stable", "1.2.3 uid-123"] });
    });

    describe("for a pack in more than one configured registry", () => {
      const paletteTags = [
        tag("1.3.x", "1.3.1", "palette-13x"),
        tag("1.3.1", "1.3.1", "palette-131", ["1.3.x"]),
        tag("1.2.x", "1.2.5", "palette-12x"),
        tag("1.2.5", "1.2.5", "palette-125", ["1.2.x"]),
        tag("1.2.3", "1.2.3", "palette-123", ["1.2.x"]),
      ];
      const publicTags = [
        tag("1.2.x", "1.2.3", "public-12x"),
        tag("1.2.3", "1.2.3", "public-123", ["1.2.x"]),
        tag("1.2.1", "1.2.1", "public-121", ["1.2.x"]),
        tag("1.1.x", "1.1.4", "public-11x"),
        tag("1.1.4", "1.1.4", "public-114", ["1.1.x"]),
      ];
      const packValues = (tags) => tags.map(({ packUid }) => ({ packUid, readme: packUid }));
      const paletteDetails = packDetails("nginx", PALETTE.uid, paletteTags, packValues(paletteTags));
      const publicDetails = packDetails("nginx", PUBLIC.uid, publicTags, packValues(publicTags));
      const mergedVersionLines = {
        "1.3.x": ["1.3.1 palette-131"],
        "1.2.x": ["1.2.1 public-121", "1.2.3 palette-123", "1.2.5 palette-125"],
        "1.1.x": ["1.1.4 public-114"],
      };

      it.each([
        ["the preferred registry comes first", [paletteDetails, publicDetails]],
        ["the preferred registry comes last", [publicDetails, paletteDetails]],
      ])(
        "merges the versions of every registry, and takes a shared version from the preferred registry when %s",
        async (_description, packsPaletteDetailsData) => {
          const { packs } = await runContentLoaded(
            content({ packsPaletteData: { nginx: packMetadata("nginx") }, packsPaletteDetailsData })
          );

          expect(versionLines(packs[0].versions)).toEqual(mergedVersionLines);
          expect(Object.keys(packs[0].packUidMap).sort()).toEqual(
            [...paletteTags, ...publicTags].map(({ packUid }) => packUid).sort()
          );
          expect(packs[0].packUidMap["public-121"].registryUid).toBe(PUBLIC.uid);
        }
      );

      it("merges the versions of a version line that the registries share no version of", async () => {
        const { packs } = await runContentLoaded(
          content({
            packsPaletteData: { nginx: packMetadata("nginx") },
            packsPaletteDetailsData: [
              packDetails("nginx", PALETTE.uid, [
                tag("1.2.x", "1.2.5", "palette-12x"),
                tag("1.2.5", "1.2.5", "palette-125", ["1.2.x"]),
              ]),
              packDetails("nginx", PUBLIC.uid, [
                tag("1.2.x", "1.2.1", "public-12x"),
                tag("1.2.1", "1.2.1", "public-121", ["1.2.x"]),
              ]),
            ],
          })
        );

        expect(versionLines(packs[0].versions)).toEqual({ "1.2.x": ["1.2.1 public-121", "1.2.5 palette-125"] });
      });

      it("keeps the versions of a shared version line that the next registry has no versions of", async () => {
        const { packs } = await runContentLoaded(
          content({
            packsPaletteData: { nginx: packMetadata("nginx") },
            packsPaletteDetailsData: [
              paletteDetails,
              packDetails("nginx", PUBLIC.uid, [tag("1.2.x", "1.2.0", "public-12x")]),
            ],
          })
        );

        expect(versionLines(packs[0].versions)).toEqual({
          "1.3.x": ["1.3.1 palette-131"],
          "1.2.x": ["1.2.3 palette-123", "1.2.5 palette-125"],
        });
      });

      it("adds the version lines that only the next registry has", async () => {
        const { packs } = await runContentLoaded(
          content({
            packsPaletteData: { nginx: packMetadata("nginx") },
            packsPaletteDetailsData: [
              paletteDetails,
              packDetails("nginx", PUBLIC.uid, [
                tag("1.1.x", "1.1.4", "public-11x"),
                tag("1.1.4", "1.1.4", "public-114", ["1.1.x"]),
              ]),
            ],
          })
        );

        expect(versionLines(packs[0].versions)).toEqual({
          "1.3.x": ["1.3.1 palette-131"],
          "1.2.x": ["1.2.3 palette-123", "1.2.5 palette-125"],
          "1.1.x": ["1.1.4 public-114"],
        });
      });
    });
  });

  describe("routes", () => {
    it("adds a route for each pack that redirects to its latest version", async () => {
      const { routes } = await runContentLoaded(
        content({
          packsPaletteData: {
            nginx: packMetadata("nginx", {
              registries: [{ uid: PALETTE.uid, latestVersion: "1.10.4", annotations: {} }],
            }),
          },
          packsPaletteDetailsData: [
            packDetails("nginx", PALETTE.uid, [
              tag("1.9.x", "1.9.3", "uid-19x"),
              tag("1.9.3", "1.9.3", "uid-193", ["1.9.x"]),
              tag("1.10.x", "1.10.4", "uid-110x"),
              tag("1.10.4", "1.10.4", "uid-1104", ["1.10.x"]),
            ]),
          ],
        })
      );

      expect(routes).toEqual([
        {
          path: "/integrations/packs/nginx/1.10.4/1.10.x",
          exact: false,
          component: "@site/src/components/PacksInformation",
          metadata: { sourceFilePath: "../docs/docs-content/integrations/packs.mdx" },
          data: { name: "nginx", version: "1.10.4", parent: "1.10.x", tab: "main" },
        },
      ]);
      expect(logger.info).toHaveBeenCalledWith("Completed generating routes for all the packs");
    });

    it("leaves the version line out of the route of a pack that has no versions", async () => {
      const { routes } = await runContentLoaded(
        content({
          packsPaletteData: { nginx: packMetadata("nginx") },
          packsPaletteDetailsData: [packDetails("nginx", PALETTE.uid)],
        })
      );

      expect(routes).toEqual([
        expect.objectContaining({
          path: "/integrations/packs/nginx/1.2.3",
          data: { name: "nginx", version: "1.2.3", parent: undefined, tab: "main" },
        }),
      ]);
    });
  });

  it("publishes the packs that loadContent fetched, with their logos", async () => {
    const nginx = searchItem("nginx", { addonType: "ingress" });
    mockPaletteApi({
      searchPages: [[nginx]],
      details: {
        [detailsUrl("nginx", PALETTE.uid)]: packDetails(
          "nginx",
          PALETTE.uid,
          [tag("1.2.x", "1.2.3", "nginx-12x"), tag("1.2.3", "1.2.3", "nginx-123", ["1.2.x"])],
          [{ packUid: "nginx-123", readme: "# NGINX" }]
        ),
      },
    });
    mockLogos({ [logoUrl(PALETTE, "nginx")]: () => image("logo") });
    const plugin = await pluginPacksAndIntegrationsData({}, { repositories: REPOSITORY_NAMES });
    const loaded = await plugin.loadContent();
    await Promise.all([REPOS_CACHE, PACKS_CACHE].map(waitForCacheWrite));
    const actions = { setGlobalData: jest.fn(), addRoute: jest.fn() };

    await plugin.contentLoaded({ content: loaded, actions });

    expect(actions.setGlobalData).toHaveBeenCalledWith({
      packs: [
        expect.objectContaining({
          name: "nginx",
          category: ["ingress"],
          logoUrl: "nginx.png",
          latestVersion: "1.2.3",
          packUidMap: { "nginx-123": { registryUid: PALETTE.uid, readme: "# NGINX", deprecated: false } },
        }),
      ],
      repositories: [PALETTE, PUBLIC],
    });
    expect(actions.addRoute).toHaveBeenCalledWith(
      expect.objectContaining({ path: "/integrations/packs/nginx/1.2.3/1.2.x" })
    );
  });
});
