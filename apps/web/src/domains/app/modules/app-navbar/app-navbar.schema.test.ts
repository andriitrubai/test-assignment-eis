import { describe, expect, it } from "vitest";

import { appNavbarMocks } from "./app-navbar.mock";
import { appNavbarSchema } from "./app-navbar.schema";

const [direction] = appNavbarMocks.full.directions;

describe("appNavbarSchema", () => {
  it.each(Object.entries(appNavbarMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(appNavbarSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...appNavbarMocks.minimal, directions: null },
    { ...appNavbarMocks.minimal, topLinks: [{ label: "", iconLeft: null, iconRight: null, link: null }] },
    { ...appNavbarMocks.minimal, directions: [{ ...direction, label: null }] },
    { ...appNavbarMocks.minimal, directions: [{ ...direction, id: "" }] },
    { ...appNavbarMocks.minimal, directions: [{ ...direction, items: [{ id: "1", label: "", groups: [] }] }] },
    {
      ...appNavbarMocks.minimal,
      directions: [{ ...direction, items: [{ id: "1", label: "Meist", groups: [{ label: "", links: [] }] }] }],
    },
    {
      ...appNavbarMocks.minimal,
      directions: [
        {
          ...direction,
          items: [{ id: "1", label: "Meist", groups: [{ label: null, links: [{ label: "Kontakt" }] }] }],
        },
      ],
    },
  ])("rejects %j", (value) => {
    expect(appNavbarSchema.safeParse(value).success).toBe(false);
  });
});
