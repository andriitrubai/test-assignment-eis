import { describe, expect, it } from "vitest";

import { toPageSitemapEntries } from "./page-sitemap";

import type { Page } from "../models/page.model";
import type { Locale } from "next-intl";

const locales: readonly Locale[] = ["et", "en"];
const origin = new URL("https://example.ee");

describe("toPageSitemapEntries", () => {
  it("returns one entry per page and locale with absolute URLs", () => {
    const pages: Page[] = [
      { id: "1", updatedAt: null, titles: { et: "Avaleht", en: "Home" }, paths: { et: "/", en: "/" } },
      {
        id: "2",
        updatedAt: "2026-11-25T15:14:20.811Z",
        titles: { et: "Teenused", en: "Services" },
        paths: { et: "/teenused", en: "/services" },
      },
    ];

    expect(toPageSitemapEntries(pages, locales, origin).map((entry) => entry.url)).toEqual([
      "https://example.ee/",
      "https://example.ee/en",
      "https://example.ee/teenused",
      "https://example.ee/en/services",
    ]);
  });

  it("adds the language alternates of the page to each entry", () => {
    const pages: Page[] = [
      {
        id: "2",
        updatedAt: "2026-11-25T15:14:20.811Z",
        titles: { et: "Teenused", en: "Services" },
        paths: { et: "/teenused", en: "/services" },
      },
    ];

    expect(toPageSitemapEntries(pages, locales, origin)[1]).toEqual({
      url: "https://example.ee/en/services",
      lastModified: "2026-11-25T15:14:20.811Z",
      languages: {
        et: "https://example.ee/teenused",
        en: "https://example.ee/en/services",
        "x-default": "https://example.ee/teenused",
      },
    });
  });

  it("skips a locale the page has no path in", () => {
    const pages: Page[] = [{ id: "3", updatedAt: null, titles: { et: "Abi" }, paths: { et: "/abi" } }];

    expect(toPageSitemapEntries(pages, locales, origin)).toEqual([
      {
        url: "https://example.ee/abi",
        lastModified: null,
        languages: { et: "https://example.ee/abi", "x-default": "https://example.ee/abi" },
      },
    ]);
  });

  it("returns nothing for an empty index", () => {
    expect(toPageSitemapEntries([], locales, origin)).toEqual([]);
  });
});
