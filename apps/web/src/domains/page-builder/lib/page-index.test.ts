import { describe, expect, it } from "vitest";

import { buildPageIndex, toPagePath } from "./page-index";

import type { PageNode } from "../models/page-tree.model";
import type { Locale } from "next-intl";

const locales: readonly Locale[] = ["et", "en"];

const home: PageNode = {
  id: "1",
  parentId: null,
  type: "home",
  updatedAt: null,
  translations: {
    et: { title: "Avaleht", slug: "ettevote-eestis" },
    en: { title: "Home", slug: "company-in-estonia" },
  },
};

const services: PageNode = {
  id: "2",
  parentId: null,
  type: "regular_page",
  updatedAt: null,
  translations: {
    et: { title: "Teenused", slug: "teenused" },
    en: { title: "Services", slug: "services" },
  },
};

const grants: PageNode = {
  id: "3",
  parentId: "2",
  type: "regular_page",
  updatedAt: null,
  translations: {
    et: { title: "Toetused", slug: "toetused" },
    en: { title: "Grants", slug: "grants" },
  },
};

describe("toPagePath", () => {
  it("joins segments under the root", () => {
    expect(toPagePath([])).toBe("/");
    expect(toPagePath(["services", "grants"])).toBe("/services/grants");
  });
});

describe("buildPageIndex", () => {
  it("puts the homepage at the root in every locale and ignores its slug", () => {
    const index = buildPageIndex([home], locales);

    expect(index.find("et", "/")).toMatchObject({ id: "1", paths: { et: "/", en: "/" } });
    expect(index.find("en", "/company-in-estonia")).toBeNull();
  });

  it("builds a nested path from the slugs of the ancestors", () => {
    const index = buildPageIndex([home, services, grants], locales);

    expect(index.find("et", "/teenused/toetused")?.id).toBe("3");
    expect(index.find("en", "/services/grants")).toMatchObject({
      paths: { et: "/teenused/toetused", en: "/services/grants" },
      titles: { et: "Toetused", en: "Grants" },
    });
  });

  it("leaves out the homepage segment for a child of the homepage", () => {
    const child: PageNode = { ...services, parentId: "1" };

    expect(buildPageIndex([home, child], locales).find("en", "/services")?.id).toBe("2");
  });

  it("builds the path of a service page under a regular page", () => {
    const service: PageNode = { ...grants, type: "service_page" };
    const index = buildPageIndex([home, services, service], locales);

    expect(index.find("en", "/services/grants")?.id).toBe("3");
  });

  it("puts only the first homepage at the root and gives the others and their children no path", () => {
    const secondHome: PageNode = {
      ...home,
      id: "7",
      translations: { en: { title: "Second home", slug: "second-home" } },
    };
    const child: PageNode = { ...services, parentId: "7" };
    const index = buildPageIndex([home, secondHome, child], locales);

    expect(index.find("en", "/")?.id).toBe("1");
    expect(index.find("en", "/second-home")).toBeNull();
    expect(index.find("en", "/services")).toBeNull();
    expect(index.findRedirect("en", "/second-home")).toBeNull();
    expect(index.pages.map((page) => page.id)).toEqual(["1"]);
  });

  it("does not find a path of another locale", () => {
    const index = buildPageIndex([services], locales);

    expect(index.find("en", "/teenused")).toBeNull();
  });

  it("gives a page no path in a locale it has no translation in", () => {
    const etOnly: PageNode = { ...services, translations: { et: { title: "Teenused", slug: "teenused" } } };
    const page = buildPageIndex([etOnly], locales).find("et", "/teenused");

    expect(page?.paths).toEqual({ et: "/teenused" });
    expect(page?.titles).toEqual({ et: "Teenused" });
  });

  it("gives a child no path in a locale its parent lacks", () => {
    const etOnlyParent: PageNode = { ...services, translations: { et: { title: "Teenused", slug: "teenused" } } };
    const index = buildPageIndex([etOnlyParent, grants], locales);

    expect(index.find("et", "/teenused/toetused")?.paths).toEqual({ et: "/teenused/toetused" });
    expect(index.find("en", "/services/grants")).toBeNull();
  });

  it("leaves out a page whose parent is not in the tree", () => {
    const index = buildPageIndex([grants], locales);

    expect(index.pages).toEqual([]);
  });

  it("leaves out a page without a slug", () => {
    const noSlug: PageNode = { ...services, translations: { en: { title: "Services", slug: null } } };

    expect(buildPageIndex([noSlug], locales).pages).toEqual([]);
  });

  it("leaves out pages that form a parent cycle", () => {
    const first: PageNode = { ...services, id: "a", parentId: "b" };
    const second: PageNode = { ...grants, id: "b", parentId: "a" };

    expect(buildPageIndex([first, second], locales).pages).toEqual([]);
  });

  it("keeps the first page when two pages share a path", () => {
    const duplicate: PageNode = { ...services, id: "9" };
    const index = buildPageIndex([services, duplicate], locales);

    expect(index.find("en", "/services")?.id).toBe("2");
    expect(index.pages.map((page) => page.id)).toEqual(["2"]);
  });

  it("lists every page with at least one path", () => {
    const index = buildPageIndex([home, services, grants], locales);

    expect(index.pages.map((page) => page.id)).toEqual(["1", "2", "3"]);
  });

  it("redirects the slug path of the homepage to the root", () => {
    const index = buildPageIndex([home, services], locales);

    expect(index.findRedirect("et", "/ettevote-eestis")).toBe("/");
    expect(index.findRedirect("en", "/company-in-estonia")).toBe("/");
  });

  it("redirects the slug path of a child of the homepage to its path without the homepage slug", () => {
    const child: PageNode = { ...services, parentId: "1" };
    const index = buildPageIndex([home, child], locales);

    expect(index.findRedirect("en", "/company-in-estonia/services")).toBe("/services");
  });

  it("has no redirect for a path of a page, an unknown path or another locale", () => {
    const index = buildPageIndex([home, services], locales);

    expect(index.findRedirect("en", "/services")).toBeNull();
    expect(index.findRedirect("en", "/nope")).toBeNull();
    expect(index.findRedirect("en", "/ettevote-eestis")).toBeNull();
  });

  it("does not redirect a path that another page owns", () => {
    const taken: PageNode = {
      ...services,
      translations: { en: { title: "Company", slug: "company-in-estonia" } },
    };
    const index = buildPageIndex([home, taken], locales);

    expect(index.find("en", "/company-in-estonia")?.id).toBe("2");
    expect(index.findRedirect("en", "/company-in-estonia")).toBeNull();
  });

  it("has no redirect for a homepage without a slug", () => {
    const noSlug: PageNode = { ...home, translations: { en: { title: "Home", slug: null } } };

    expect(buildPageIndex([noSlug], locales).findRedirect("en", "/")).toBeNull();
  });
});

describe("findTrail", () => {
  const index = buildPageIndex([home, services, grants], locales);

  it("starts with the homepage and follows the parents down to the page", () => {
    expect(index.findTrail("et", "3")).toEqual([
      { title: "Avaleht", href: "/" },
      { title: "Teenused", href: "/teenused" },
      { title: "Toetused", href: "/teenused/toetused" },
    ]);
    expect(index.findTrail("en", "2")).toEqual([
      { title: "Home", href: "/" },
      { title: "Services", href: "/services" },
    ]);
  });

  it("does not repeat the homepage for a child of the homepage or for the homepage itself", () => {
    const child: PageNode = { ...services, parentId: "1" };
    const nested = buildPageIndex([home, child], locales);

    expect(nested.findTrail("en", "2")).toEqual([
      { title: "Home", href: "/" },
      { title: "Services", href: "/services" },
    ]);
    expect(nested.findTrail("en", "1")).toEqual([{ title: "Home", href: "/" }]);
  });

  it("leaves out the homepage when it has no translation in the locale", () => {
    const etHome: PageNode = { ...home, translations: { et: home.translations.et } };

    expect(buildPageIndex([etHome, services], locales).findTrail("en", "2")).toEqual([
      { title: "Services", href: "/services" },
    ]);
  });

  it("is empty for an unknown page or a page without a path in the locale", () => {
    const etOnly: PageNode = { ...grants, id: "4", translations: { et: grants.translations.et } };
    const partial = buildPageIndex([home, services, etOnly], locales);

    expect(partial.findTrail("en", "99")).toEqual([]);
    expect(partial.findTrail("en", "4")).toEqual([]);
  });
});
