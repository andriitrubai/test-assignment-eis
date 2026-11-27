import { describe, expect, it } from "vitest";

import { blockTabsMocks } from "./block-tabs.mock";
import { blockTabsSchema } from "./block-tabs.schema";

const group = blockTabsMocks.figmaTabs.groups[0];

describe("blockTabsSchema", () => {
  it.each(Object.entries(blockTabsMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockTabsSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...blockTabsMocks.minimal, title: "" },
    { ...blockTabsMocks.minimal, groups: [] },
    { ...blockTabsMocks.minimal, groups: [{ ...group, label: "" }] },
    { ...blockTabsMocks.minimal, groups: [{ ...group, items: [{ type: "text", content: "" }] }] },
    { ...blockTabsMocks.minimal, groups: [{ ...group, items: [{ type: "video", url: "", title: null }] }] },
    {
      ...blockTabsMocks.minimal,
      groups: [{ ...group, items: [{ type: "files", title: null, content: null, files: [] }] }],
    },
    { ...blockTabsMocks.minimal, groups: [{ ...group, items: [{ type: "links", title: null, links: [] }] }] },
    { ...blockTabsMocks.minimal, groups: [{ ...group, items: [{ type: "image" }] }] },
  ])("rejects %j", (value) => {
    expect(blockTabsSchema.safeParse(value).success).toBe(false);
  });
});
