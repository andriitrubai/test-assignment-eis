import { describe, expect, it } from "vitest";

import { isPagePreviewRedirect, toPagePreviewRenderPath } from "./page-preview-path";

const locales = ["et", "en"] as const;

const toRenderPath = (pathname: string, query = "") => {
  return toPagePreviewRenderPath(pathname, new URLSearchParams(query), locales, "et");
};

describe("toPagePreviewRenderPath", () => {
  it("maps the preview path to the render path in the default locale", () => {
    expect(toRenderPath("/api/preview/pages/12")).toBe("/api/preview/pages/12/et");
  });

  it("takes the locale from the query", () => {
    expect(toRenderPath("/api/preview/pages/12", "locale=en&redirect=1")).toBe("/api/preview/pages/12/en");
  });

  it("falls back to the default locale for an unknown locale", () => {
    expect(toRenderPath("/api/preview/pages/12", "locale=fr")).toBe("/api/preview/pages/12/et");
  });

  it("accepts a trailing slash", () => {
    expect(toRenderPath("/api/preview/pages/12/")).toBe("/api/preview/pages/12/et");
  });

  it("keeps the render path when it is requested directly", () => {
    expect(toRenderPath("/api/preview/pages/12/en", "locale=et")).toBe("/api/preview/pages/12/en");
  });

  it.each([
    "/api/preview/pages",
    "/api/preview/pages/0",
    "/api/preview/pages/abc",
    "/preview/pages/12",
    "/api/preview/pages/12/en/x",
  ])("ignores %s", (pathname) => {
    expect(toRenderPath(pathname)).toBeNull();
  });
});

describe("isPagePreviewRedirect", () => {
  it("is true only for redirect=1", () => {
    expect(isPagePreviewRedirect(new URLSearchParams("redirect=1&locale=en"))).toBe(true);
    expect(isPagePreviewRedirect(new URLSearchParams(""))).toBe(false);
    expect(isPagePreviewRedirect(new URLSearchParams("redirect=true"))).toBe(false);
    expect(isPagePreviewRedirect(new URLSearchParams("redirect=0"))).toBe(false);
  });
});
