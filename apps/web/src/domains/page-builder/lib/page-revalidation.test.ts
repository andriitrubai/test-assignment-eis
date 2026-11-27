import { describe, expect, it } from "vitest";

import {
  isAllPagesRevalidation,
  isSiteRevalidationRequest,
  toPageId,
  toPageRevalidationTarget,
} from "./page-revalidation";

import type { Locale } from "next-intl";

const locales: readonly Locale[] = ["et", "en"];

describe("isAllPagesRevalidation", () => {
  it("accepts only an object with all set to true", () => {
    expect(isAllPagesRevalidation({ all: true })).toBe(true);
    expect(isAllPagesRevalidation({ all: true, id: "2" })).toBe(true);
    expect(isAllPagesRevalidation({ all: false })).toBe(false);
    expect(isAllPagesRevalidation({ all: "true" })).toBe(false);
    expect(isAllPagesRevalidation(null)).toBe(false);
  });
});

describe("toPageId", () => {
  it("accepts a positive integer id as a string or a number", () => {
    expect(toPageId({ id: "2" })).toBe("2");
    expect(toPageId({ id: 2 })).toBe("2");
  });

  it("rejects anything that is not a page id", () => {
    expect(toPageId({ id: "0" })).toBeNull();
    expect(toPageId({ id: 0 })).toBeNull();
    expect(toPageId({ id: -1 })).toBeNull();
    expect(toPageId({ id: 1.5 })).toBeNull();
    expect(toPageId({ id: "01" })).toBeNull();
    expect(toPageId({ id: "2/teenused" })).toBeNull();
    expect(toPageId({ id: "" })).toBeNull();
    expect(toPageId({})).toBeNull();
    expect(toPageId(null)).toBeNull();
    expect(toPageId("2")).toBeNull();
  });
});

describe("toPageRevalidationTarget", () => {
  it("builds the route path with the locale prefix", () => {
    expect(toPageRevalidationTarget({ locale: "en", path: "/services/grants" }, locales)).toEqual({
      locale: "en",
      path: "/services/grants",
      routePath: "/en/services/grants",
    });
  });

  it("prefixes the default locale too", () => {
    expect(toPageRevalidationTarget({ locale: "et", path: "/teenused" }, locales)?.routePath).toBe("/et/teenused");
  });

  it("maps the homepage to the locale root", () => {
    expect(toPageRevalidationTarget({ locale: "en", path: "/" }, locales)?.routePath).toBe("/en");
  });

  it("drops a trailing slash", () => {
    expect(toPageRevalidationTarget({ locale: "en", path: "/services/" }, locales)?.routePath).toBe("/en/services");
  });

  it("keeps non-ASCII characters of a slug", () => {
    expect(toPageRevalidationTarget({ locale: "et", path: "/õigusabi" }, locales)?.routePath).toBe("/et/õigusabi");
  });

  it("rejects an unknown or missing locale", () => {
    expect(toPageRevalidationTarget({ locale: "ru", path: "/" }, locales)).toBeNull();
    expect(toPageRevalidationTarget({ path: "/" }, locales)).toBeNull();
    expect(toPageRevalidationTarget({ locale: 1, path: "/" }, locales)).toBeNull();
  });

  it.each([
    ["no leading slash", "services"],
    ["an empty path", ""],
    ["a double slash", "//evil.example"],
    ["a parent segment", "/a/../b"],
    ["a dot segment", "/a/./b"],
    ["a query", "/a?b=1"],
    ["a hash", "/a#b"],
    ["a backslash", "/a\\b"],
    ["whitespace", "/a b"],
    ["a path over the length limit", `/${"a".repeat(1001)}`],
  ])("rejects %s", (_, path) => {
    expect(toPageRevalidationTarget({ locale: "en", path }, locales)).toBeNull();
  });

  it("rejects a path that is not a string and a body that is not an object", () => {
    expect(toPageRevalidationTarget({ locale: "en", path: 1 }, locales)).toBeNull();
    expect(toPageRevalidationTarget({ locale: "en" }, locales)).toBeNull();
    expect(toPageRevalidationTarget(null, locales)).toBeNull();
    expect(toPageRevalidationTarget("/en", locales)).toBeNull();
  });
});

describe("isSiteRevalidationRequest", () => {
  it("is true for a body with the scope site only", () => {
    expect(isSiteRevalidationRequest({ scope: "site" })).toBe(true);
    expect(isSiteRevalidationRequest({ scope: "page" })).toBe(false);
    expect(isSiteRevalidationRequest({ locale: "et", path: "/" })).toBe(false);
    expect(isSiteRevalidationRequest(null)).toBe(false);
    expect(isSiteRevalidationRequest("site")).toBe(false);
  });
});
