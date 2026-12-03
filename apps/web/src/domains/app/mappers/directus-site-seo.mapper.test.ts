import { describe, expect, it } from "vitest";

import { toSiteSeo } from "./directus-site-seo.mapper";

describe("toSiteSeo", () => {
  it("maps the SEO fields and the trimmed title suffix", () => {
    expect(
      toSiteSeo({
        settings: { seo_translations: [{ seo: { title: "EIS", meta_description: "About" }, title_suffix: " | EIS " }] },
      }),
    ).toEqual({
      title: "EIS",
      description: "About",
      imageUrl: null,
      noIndex: false,
      noFollow: false,
      titleSuffix: "| EIS",
    });
  });

  it.each([
    ["an empty suffix", { settings: { seo_translations: [{ seo: null, title_suffix: "  " }] } }],
    ["no suffix", { settings: { seo_translations: [{ seo: null, title_suffix: null }] } }],
    ["no translation", { settings: { seo_translations: [] } }],
    ["no settings", { settings: null }],
  ])("returns a null suffix for %s", (_, response) => {
    expect(toSiteSeo(response).titleSuffix).toBeNull();
  });
});
