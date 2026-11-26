import { describe, expect, it } from "vitest";

import { appFooterMocks } from "./app-footer.mock";
import { appFooterSchema } from "./app-footer.schema";

const { minimal } = appFooterMocks;

describe("appFooterSchema", () => {
  it.each(Object.entries(appFooterMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(appFooterSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...minimal, about: { ...minimal.about, title: "" } },
    { ...minimal, about: { ...minimal.about, description: "" } },
    { ...minimal, columns: [{ title: null, links: [] }] },
    { ...minimal, socialLinks: [{ label: "LinkedIn", icon: "", link: null }] },
    { ...minimal, copyright: undefined },
    {
      ...minimal,
      legalLinks: [{ label: "Küpsised", iconLeft: null, iconRight: null, link: { type: "page", href: "x" } }],
    },
  ])("rejects %j", (value) => {
    expect(appFooterSchema.safeParse(value).success).toBe(false);
  });
});
