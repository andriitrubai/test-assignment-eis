import { describe, expect, it } from "vitest";

import { buildPageIndex } from "./page-index";
import { findTranslatedPathIn, resolvePageIn, toRequestPath } from "./page-resolve";

import type { PageNode } from "../models/page-tree.model";
import type { Locale } from "next-intl";

const locales: readonly Locale[] = ["et", "en"];

const home: PageNode = {
  id: "1",
  parentId: null,
  type: "home",
  updatedAt: null,
  translations: { et: { title: "Avaleht", slug: "avaleht" }, en: { title: "Home", slug: "home" } },
};

const services: PageNode = {
  id: "2",
  parentId: null,
  type: "regular_page",
  updatedAt: null,
  translations: { et: { title: "Teenused", slug: "teenused" }, en: { title: "Services", slug: "services" } },
};

const etOnly: PageNode = {
  id: "3",
  parentId: null,
  type: "regular_page",
  updatedAt: null,
  translations: { et: { title: "Õigusabi", slug: "õigusabi" } },
};

const index = buildPageIndex([home, services, etOnly], locales);

describe("toRequestPath", () => {
  it("maps a missing or empty slug to the root", () => {
    expect(toRequestPath(undefined)).toBe("/");
    expect(toRequestPath([])).toBe("/");
  });

  it("joins the segments and decodes them", () => {
    expect(toRequestPath(["teenused", "toetused"])).toBe("/teenused/toetused");
    expect(toRequestPath(["%C3%B5igusabi"])).toBe("/õigusabi");
  });

  it("keeps a segment that is not valid percent-encoding", () => {
    expect(toRequestPath(["100%"])).toBe("/100%");
  });
});

describe("resolvePageIn", () => {
  it("resolves the homepage with the title of the locale", () => {
    expect(resolvePageIn(index, "en", "/")).toEqual({ id: "1", title: "Home", paths: { et: "/", en: "/" } });
    expect(resolvePageIn(index, "et", "/")?.title).toBe("Avaleht");
  });

  it("resolves a page by its path in the locale", () => {
    expect(resolvePageIn(index, "et", "/teenused")?.id).toBe("2");
  });

  it("returns null for an unknown path and for a path of another locale", () => {
    expect(resolvePageIn(index, "en", "/nope")).toBeNull();
    expect(resolvePageIn(index, "en", "/teenused")).toBeNull();
  });
});

describe("findTranslatedPathIn", () => {
  it("returns the path in the requested locale for a path of another locale", () => {
    expect(findTranslatedPathIn(index, locales, "en", "/teenused")).toBe("/services");
    expect(findTranslatedPathIn(index, locales, "et", "/services")).toBe("/teenused");
  });

  it("returns the root when the page has no translation in the requested locale", () => {
    expect(findTranslatedPathIn(index, locales, "en", "/õigusabi")).toBe("/");
  });

  it("follows the slug path of the homepage in another locale", () => {
    expect(findTranslatedPathIn(index, locales, "en", "/avaleht")).toBe("/");
    expect(findTranslatedPathIn(index, locales, "et", "/home")).toBe("/");
  });

  it("follows the slug path of a page under the homepage in another locale", () => {
    const child: PageNode = { ...services, parentId: "1" };
    const nested = buildPageIndex([home, child, etOnly], locales);

    expect(findTranslatedPathIn(nested, locales, "en", "/avaleht/teenused")).toBe("/services");
  });

  it("returns null when no locale has the path", () => {
    expect(findTranslatedPathIn(index, locales, "en", "/nope")).toBeNull();
  });
});
