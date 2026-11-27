import { describe, expect, it } from "vitest";

import { blockContactFormMocks } from "./block-contact-form.mock";
import { blockContactFormSchema } from "./block-contact-form.schema";

describe("blockContactFormSchema", () => {
  it.each(Object.entries(blockContactFormMocks))("accepts the %s mock", (_, mock) => {
    expect(blockContactFormSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...blockContactFormMocks.full, title: "" },
    { ...blockContactFormMocks.full, formTitle: "" },
    { ...blockContactFormMocks.full, items: [{ title: "Klienditeenindus", description: "", links: [] }] },
    {
      ...blockContactFormMocks.full,
      items: [{ title: "x", description: "y", links: [{ label: "", link: null, iconLeft: null, iconRight: null }] }],
    },
  ])("rejects invalid data %#", (data) => {
    expect(blockContactFormSchema.safeParse(data).success).toBe(false);
  });
});
