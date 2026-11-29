import { describe, expect, it } from "vitest";

import { isSiteSearchLocale, toSiteSearchResponse } from "./site-search";

const resolvePagePath = (pageId: string, locale: string) =>
  pageId === "4" ? (locale === "et" ? "/teenused/laenukaeendus" : "/services/loan-guarantee") : null;

describe("toSiteSearchResponse", () => {
  it("maps results to localized page paths and drops pages without a path", () => {
    const body = {
      lang: "et",
      query: "laen",
      popular: [" Laenukäendus ", ""],
      results: [
        { pageId: 4, title: "Laenukäendus", description: "Tagatis.", type: "service_page" },
        { pageId: 99, title: "Peidus", description: "", type: "regular_page" },
      ],
    };

    expect(toSiteSearchResponse(body, "et", resolvePagePath)).toEqual({
      popular: ["Laenukäendus"],
      results: [
        { title: "Laenukäendus", description: "Tagatis.", href: "/teenused/laenukaeendus", type: "service_page" },
      ],
    });
  });

  it("uses the path of the requested locale and an empty description for null", () => {
    const body = { popular: [], results: [{ pageId: 4, title: "Loan", description: null, type: "service_page" }] };

    expect(toSiteSearchResponse(body, "en", resolvePagePath).results).toEqual([
      { title: "Loan", description: "", href: "/services/loan-guarantee", type: "service_page" },
    ]);
  });

  it("returns an empty response for an unexpected body", () => {
    expect(toSiteSearchResponse({ results: "x" }, "et", resolvePagePath)).toEqual({ popular: [], results: [] });
    expect(toSiteSearchResponse(null, "et", resolvePagePath)).toEqual({ popular: [], results: [] });
  });
});

describe("isSiteSearchLocale", () => {
  it("accepts only the site locales", () => {
    expect(isSiteSearchLocale("et")).toBe(true);
    expect(isSiteSearchLocale("en")).toBe(true);
    expect(isSiteSearchLocale("ru")).toBe(false);
    expect(isSiteSearchLocale(null)).toBe(false);
  });
});
