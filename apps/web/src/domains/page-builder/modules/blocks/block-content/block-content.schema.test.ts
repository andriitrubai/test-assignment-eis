import { describe, expect, it } from "vitest";

import { blockContentMocks } from "./block-content.mock";
import { blockContentSchema } from "./block-content.schema";

const { minimal } = blockContentMocks;

describe("blockContentSchema", () => {
  it.each(Object.entries(blockContentMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockContentSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...minimal, title: "" },
    { ...minimal, items: null },
    { ...minimal, sidebarItems: null },
    { ...minimal, items: [{ type: "rich", id: "", content: null }] },
    { ...minimal, items: [{ type: "video", id: "1", content: null }] },
    { ...minimal, items: [{ type: "richCollapsible", id: "1", title: "", content: null }] },
    { ...minimal, items: [{ type: "alert", id: "1", alertType: "", content: null }] },
    { ...minimal, sidebarItems: [{ type: "keyValue", id: "1", title: "Staatus", value: "" }] },
    { ...minimal, sidebarItems: [{ type: "button", id: "1", button: { label: "" }, description: null }] },
  ])("rejects %j", (value) => {
    expect(blockContentSchema.safeParse(value).success).toBe(false);
  });
});
