import { describe, expect, it } from "vitest";

import { createPagePathResolver } from "./page-path";

import type { Page } from "../models/page.model";

const pages: Page[] = [
  { id: "1", updatedAt: null, titles: { et: "Avaleht", en: "Home" }, paths: { et: "/", en: "/" } },
  { id: "2", updatedAt: null, titles: { et: "Teenused" }, paths: { et: "/teenused" } },
  { id: "3", updatedAt: null, titles: {}, paths: {} },
];

describe("createPagePathResolver", () => {
  const resolve = createPagePathResolver({ pages });

  it("gives the path of a page in a locale", () => {
    expect(resolve("1", "et")).toBe("/");
    expect(resolve("1", "en")).toBe("/");
    expect(resolve("2", "et")).toBe("/teenused");
  });

  it("gives null for a page without a path in the locale", () => {
    expect(resolve("2", "en")).toBeNull();
    expect(resolve("3", "et")).toBeNull();
  });

  it("gives null for a page that is not in the index", () => {
    expect(resolve("404", "et")).toBeNull();
    expect(createPagePathResolver({ pages: [] })("1", "et")).toBeNull();
  });
});
