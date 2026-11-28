import { describe, expect, it, vi } from "vitest";

import {
  hasServicesCatalog,
  toBlockServicesCatalogData,
  toServicesCatalogServices,
  withServicesCatalog,
} from "./directus-block-services-catalog.mapper";

import type {
  DirectusBlockPageContext,
  DirectusServicesCatalogResponse,
} from "../../../../types/directus-page-blocks.types";

type DirectusServicePage = DirectusServicesCatalogResponse["pages"][number];

type DirectusServiceDetails = NonNullable<DirectusServicePage["service_details"]>;

const details: DirectusServiceDetails = {
  status: "closed",
  service_type: "finding_financing",
  target_group: "large_company",
  icon: "Icon.Ai",
  translations: [
    {
      short_description: "Laenukäendus ettevõtetele.",
      key_info: "Käenduse summa kuni: 25 mln €\nKäenduse ulatus kuni: 80%",
    },
  ],
};

const page: DirectusServicePage = {
  id: "4",
  translations: [{ title: " Laenukäendus " }],
  service_details: details,
};

const paths: Record<string, string> = { "4": "/laenukaeendus", "5": "/tark-tellija" };

const context: DirectusBlockPageContext = {
  locale: "et",
  resolvePagePath: (pageId) => paths[pageId] ?? null,
  pageTrail: [],
  serviceDetails: null,
};

describe("toBlockServicesCatalogData", () => {
  it("maps the title and the content and leaves the services empty", () => {
    expect(toBlockServicesCatalogData({ title: "Leia teenus.", content: " " }, context)).toEqual({
      title: "Leia teenus.",
      content: null,
      services: [],
    });
  });
});

describe("toServicesCatalogServices", () => {
  it("maps a service page with its details, translation and path", () => {
    const resolvePagePath = vi.fn(context.resolvePagePath);

    expect(toServicesCatalogServices({ pages: [page] }, { ...context, resolvePagePath })).toEqual([
      {
        id: "4",
        title: "Laenukäendus",
        description: "Laenukäendus ettevõtetele.",
        href: "/laenukaeendus",
        icon: "Icon.Ai",
        status: "closed",
        serviceType: "finding_financing",
        targetGroup: "large_company",
        meta: ["Käenduse summa kuni: 25 mln €", "Käenduse ulatus kuni: 80%"],
      },
    ]);
    expect(resolvePagePath).toHaveBeenCalledWith("4", "et");
  });

  it.each([
    [
      "Windows line breaks",
      "Suurim toetus: 35 000 €\r\nOmafinantseering: 30-50%",
      ["Suurim toetus: 35 000 €", "Omafinantseering: 30-50%"],
    ],
    [
      "blank and padded lines",
      "\n  Õppevideod \n\n   \nPraktilised materjalid\n",
      ["Õppevideod", "Praktilised materjalid"],
    ],
    ["a single line", "Õppevideod", ["Õppevideod"]],
    ["an empty value", "  \n ", []],
    ["no value", null, []],
  ])("maps the key info with %s to meta lines", (_case, keyInfo, meta) => {
    const [service] = toServicesCatalogServices(
      {
        pages: [
          {
            ...page,
            service_details: {
              ...details,
              translations: [{ short_description: "Laenukäendus ettevõtetele.", key_info: keyInfo }],
            },
          },
        ],
      },
      context,
    );

    expect(service?.meta).toEqual(meta);
  });

  it("keeps a service without a description or an icon", () => {
    const [service] = toServicesCatalogServices(
      { pages: [{ ...page, service_details: { ...details, icon: null, translations: [] } }] },
      context,
    );

    expect(service).toMatchObject({ description: null, icon: null, meta: [] });
  });

  it.each([
    ["no translation in the locale", { ...page, translations: [] }],
    ["no path in the locale", { ...page, id: "9" }],
    ["no details", { ...page, service_details: null }],
    ["an unknown status", { ...page, service_details: { ...details, status: "paused" } }],
    ["an unknown type", { ...page, service_details: { ...details, service_type: null } }],
    ["an unknown target group", { ...page, service_details: { ...details, target_group: "all" } }],
  ])("leaves out a service with %s", (_reason, value) => {
    expect(toServicesCatalogServices({ pages: [value] }, context)).toEqual([]);
  });
});

describe("withServicesCatalog", () => {
  const catalog = { id: "2", key: "block-services-catalog" as const, data: { title: "Teenused", services: [] } };
  const hero = { id: "1", key: "block-hero" as const, data: { title: "Hero" } };
  const services = toServicesCatalogServices({ pages: [page] }, context);

  it("tells whether the blocks hold the catalog", () => {
    expect(hasServicesCatalog([hero, catalog])).toBe(true);
    expect(hasServicesCatalog([hero])).toBe(false);
  });

  it("puts the services into the catalog block only", () => {
    expect(withServicesCatalog([hero, catalog], services)).toEqual([
      hero,
      { ...catalog, data: { title: "Teenused", services } },
    ]);
  });
});
