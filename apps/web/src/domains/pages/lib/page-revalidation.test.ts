import { describe, expect, it } from "vitest";

import { isAllPagesRevalidation, toPageId, toRoutePath } from "./page-revalidation";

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

describe("toRoutePath", () => {
  it("prefixes the locale and maps the homepage to the locale root", () => {
    expect(toRoutePath("et", "/teenused")).toBe("/et/teenused");
    expect(toRoutePath("en", "/")).toBe("/en");
  });
});
