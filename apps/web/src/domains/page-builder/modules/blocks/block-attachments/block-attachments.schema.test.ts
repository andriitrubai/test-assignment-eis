import { describe, expect, it } from "vitest";

import { blockAttachmentsMocks } from "./block-attachments.mock";
import { blockAttachmentsSchema } from "./block-attachments.schema";

const file = blockAttachmentsMocks.figma.items[0];

describe("blockAttachmentsSchema", () => {
  it.each(Object.entries(blockAttachmentsMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(blockAttachmentsSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    { ...blockAttachmentsMocks.minimal, title: "" },
    { ...blockAttachmentsMocks.minimal, content: "" },
    { ...blockAttachmentsMocks.minimal, items: null },
    { ...blockAttachmentsMocks.minimal, items: [{ ...file, href: "https://cms.example/assets/1" }] },
    { ...blockAttachmentsMocks.minimal, items: [{ ...file, size: -1 }] },
    { ...blockAttachmentsMocks.minimal, items: [{ ...file, date: "3.11.2025" }] },
    { ...blockAttachmentsMocks.minimal, items: [{ type: "link", label: "", link: null }] },
    { ...blockAttachmentsMocks.minimal, items: [{ type: "image", name: "Photo" }] },
  ])("rejects %j", (value) => {
    expect(blockAttachmentsSchema.safeParse(value).success).toBe(false);
  });
});
