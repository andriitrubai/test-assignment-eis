import { describe, expect, it } from "vitest";

import { blockHeroServiceMocks } from "./block-hero-service.mock";
import { blockHeroServiceSchema } from "./block-hero-service.schema";

describe("blockHeroServiceSchema", () => {
  it.each(Object.entries(blockHeroServiceMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockHeroServiceSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...blockHeroServiceMocks.minimal, title: "" },
    { ...blockHeroServiceMocks.minimal, content: "" },
    { ...blockHeroServiceMocks.minimal, serviceType: "grant" },
    { ...blockHeroServiceMocks.minimal, serviceStatus: "sme" },
    { ...blockHeroServiceMocks.minimal, breadcrumbs: [{ title: "Home", href: "home" }] },
    { ...blockHeroServiceMocks.minimal, buttons: null },
  ])("rejects %j", (value) => {
    expect(blockHeroServiceSchema.safeParse(value).success).toBe(false);
  });
});
