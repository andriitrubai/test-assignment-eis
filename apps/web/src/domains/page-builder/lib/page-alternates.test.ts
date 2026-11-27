import { describe, expect, it } from "vitest";

import { getPageAlternates } from "./page-alternates";

describe("getPageAlternates", () => {
  it("builds the canonical URL and the language alternates with locale prefixes", () => {
    const page = { id: "2", title: "Services", paths: { et: "/teenused", en: "/services" } };

    expect(getPageAlternates(page, "en")).toEqual({
      canonical: "/en/services",
      languages: { et: "/teenused", en: "/en/services", "x-default": "/teenused" },
    });
  });

  it("lists only the locales the page has a path in", () => {
    const page = { id: "3", title: "Services", paths: { en: "/services" } };

    expect(getPageAlternates(page, "en")).toEqual({
      canonical: "/en/services",
      languages: { en: "/en/services" },
    });
  });

  it("keeps the homepage at the root of each locale", () => {
    const page = { id: "1", title: "Avaleht", paths: { et: "/", en: "/" } };

    expect(getPageAlternates(page, "et")).toEqual({
      canonical: "/",
      languages: { et: "/", en: "/en", "x-default": "/" },
    });
  });
});
