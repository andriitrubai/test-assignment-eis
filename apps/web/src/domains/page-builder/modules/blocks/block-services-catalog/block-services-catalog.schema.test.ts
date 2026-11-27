import { describe, expect, it } from "vitest";

import { blockServicesCatalogMocks } from "./block-services-catalog.mock";
import { blockServicesCatalogSchema } from "./block-services-catalog.schema";

const [service] = blockServicesCatalogMocks.full.services;

describe("blockServicesCatalogSchema", () => {
  it.each(Object.entries(blockServicesCatalogMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockServicesCatalogSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...blockServicesCatalogMocks.empty, title: "" },
    { ...blockServicesCatalogMocks.empty, title: null },
    { ...blockServicesCatalogMocks.empty, content: "" },
    { ...blockServicesCatalogMocks.empty, services: null },
    { ...blockServicesCatalogMocks.empty, services: [{ ...service, title: "" }] },
    { ...blockServicesCatalogMocks.empty, services: [{ ...service, href: "no-slash" }] },
    { ...blockServicesCatalogMocks.empty, services: [{ ...service, status: "paused" }] },
    { ...blockServicesCatalogMocks.empty, services: [{ ...service, serviceType: "funding" }] },
    { ...blockServicesCatalogMocks.empty, services: [{ ...service, targetGroup: "everyone" }] },
    { ...blockServicesCatalogMocks.empty, services: [{ ...service, meta: null }] },
  ])("rejects %j", (value) => {
    expect(blockServicesCatalogSchema.safeParse(value).success).toBe(false);
  });
});
