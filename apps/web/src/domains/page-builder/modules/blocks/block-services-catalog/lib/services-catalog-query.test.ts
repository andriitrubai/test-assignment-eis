import { describe, expect, it } from "vitest";

import { blockServicesCatalogMocks } from "../block-services-catalog.mock";

import {
  emptyServicesCatalogQuery,
  filterServices,
  hasServicesCatalogFilters,
  paginateServices,
  parseServicesCatalogQuery,
  toServicesCatalogParams,
} from "./services-catalog-query";

const services = blockServicesCatalogMocks.figma.services;
const titles = (items: readonly { title: string }[]) => items.map((item) => item.title);

describe("parseServicesCatalogQuery", () => {
  it("reads the search, the known filter values once each and the page", () => {
    const params = new URLSearchParams(
      "q=%20laen%20&type=finding_financing&type=funding&type=finding_financing&target=sme&status=open&status=closed&page=2",
    );

    expect(parseServicesCatalogQuery(params)).toEqual({
      search: "laen",
      serviceTypes: ["finding_financing"],
      targetGroups: ["sme"],
      statuses: ["open", "closed"],
      page: 2,
    });
  });

  it.each(["", "page=0", "page=-3", "page=1.5", "page=abc"])("falls back to page 1 for %j", (value) => {
    expect(parseServicesCatalogQuery(new URLSearchParams(value)).page).toBe(1);
  });
});

describe("toServicesCatalogParams", () => {
  it("writes only what is set and keeps unrelated params", () => {
    const params = toServicesCatalogParams(
      { ...emptyServicesCatalogQuery, search: "laen", statuses: ["open"], page: 3 },
      new URLSearchParams("utm=x&type=sme&page=9"),
    );

    expect(params.toString()).toBe("utm=x&q=laen&status=open&page=3");
  });

  it("round-trips a query", () => {
    const query = {
      search: "digi",
      serviceTypes: ["skills_enhancement" as const],
      targetGroups: ["sme" as const, "startup" as const],
      statuses: [],
      page: 2,
    };

    expect(parseServicesCatalogQuery(toServicesCatalogParams(query))).toEqual(query);
  });
});

describe("hasServicesCatalogFilters", () => {
  it("is true when any filter group has a value", () => {
    expect(hasServicesCatalogFilters(emptyServicesCatalogQuery)).toBe(false);
    expect(hasServicesCatalogFilters({ ...emptyServicesCatalogQuery, search: "x" })).toBe(false);
    expect(hasServicesCatalogFilters({ ...emptyServicesCatalogQuery, statuses: ["open"] })).toBe(true);
  });
});

describe("filterServices", () => {
  it("keeps every service without a query", () => {
    expect(filterServices(services, emptyServicesCatalogQuery)).toHaveLength(services.length);
  });

  it("searches the title and the description without case and diacritics", () => {
    expect(titles(filterServices(services, { ...emptyServicesCatalogQuery, search: "ARIARENDUS" }))).toEqual([
      "Äriarendustoetus",
    ]);
    expect(titles(filterServices(services, { ...emptyServicesCatalogQuery, search: "mentorlus" }))).toEqual([
      "Digimentorlus turismi- ja loomesektorile",
    ]);
  });

  it("combines values of one group with OR and groups with AND", () => {
    const result = filterServices(services, {
      ...emptyServicesCatalogQuery,
      serviceTypes: ["knowledge_development", "skills_enhancement"],
      statuses: ["closed"],
    });

    expect(titles(result)).toEqual(["Digimentorlus turismi- ja loomesektorile"]);
  });

  it("gives nothing when no service matches", () => {
    expect(filterServices(services, { ...emptyServicesCatalogQuery, statuses: ["coming_soon"] })).toEqual([]);
  });
});

describe("paginateServices", () => {
  it("cuts pages of the given size", () => {
    expect(paginateServices(services, 2, 4)).toMatchObject({ page: 2, totalPages: 2 });
    expect(paginateServices(services, 2, 4).items).toHaveLength(2);
  });

  it("clamps the page into the available range and keeps one page for no services", () => {
    expect(paginateServices(services, 9, 4).page).toBe(2);
    expect(paginateServices([], 3)).toEqual({ items: [], page: 1, totalPages: 1 });
  });
});
