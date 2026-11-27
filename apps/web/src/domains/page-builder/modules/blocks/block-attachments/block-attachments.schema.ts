import * as z from "zod";

import { contentLinkSchema } from "@/infra/content";

export const blockAttachmentsFileSchema = z.object({
  type: z.literal("file"),
  name: z.string().min(1),
  href: z.string().startsWith("/"),
  format: z.string().min(1).nullable(),
  size: z.number().int().nonnegative().nullable(),
  date: z.iso.datetime().nullable(),
});

export const blockAttachmentsLinkSchema = z.object({
  type: z.literal("link"),
  label: z.string().min(1),
  link: contentLinkSchema.nullable(),
});

export const blockAttachmentsItemSchema = z.discriminatedUnion("type", [
  blockAttachmentsFileSchema,
  blockAttachmentsLinkSchema,
]);

export const blockAttachmentsSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
  items: z.array(blockAttachmentsItemSchema),
});

export type BlockAttachmentsFileData = z.infer<typeof blockAttachmentsFileSchema>;

export type BlockAttachmentsLinkData = z.infer<typeof blockAttachmentsLinkSchema>;

export type BlockAttachmentsItemData = z.infer<typeof blockAttachmentsItemSchema>;

export type BlockAttachmentsData = z.infer<typeof blockAttachmentsSchema>;
