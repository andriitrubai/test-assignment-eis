import { describe, expect, it } from "vitest";

import { toSiteFiles } from "./directus-site-files.mapper";

const faviconId = "0bb96fac-0997-43e1-b9ce-7aadddec6091";

describe("toSiteFiles", () => {
  it("maps the favicon and keeps the texts as they are", () => {
    expect(
      toSiteFiles({
        settings: {
          favicon: { id: faviconId, type: "image/svg+xml" },
          robots_txt: "User-agent: *\nAllow: /\n",
          llms_txt: "# EIS",
        },
      }),
    ).toEqual({
      favicon: { id: faviconId, url: `/api/assets/${faviconId}`, type: "image/svg+xml" },
      robotsTxt: "User-agent: *\nAllow: /\n",
      llmsTxt: "# EIS",
    });
  });

  it("returns nulls for empty texts, a missing favicon and missing settings", () => {
    expect(toSiteFiles({ settings: { favicon: null, robots_txt: "  ", llms_txt: null } })).toEqual({
      favicon: null,
      robotsTxt: null,
      llmsTxt: null,
    });
    expect(toSiteFiles({ settings: null })).toEqual({ favicon: null, robotsTxt: null, llmsTxt: null });
  });

  it("drops a favicon with an id that is not an asset id", () => {
    expect(
      toSiteFiles({ settings: { favicon: { id: "../x", type: null }, robots_txt: null, llms_txt: null } }).favicon,
    ).toBeNull();
  });
});
