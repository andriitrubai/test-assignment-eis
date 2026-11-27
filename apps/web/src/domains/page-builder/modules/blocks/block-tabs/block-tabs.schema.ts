import * as z from "zod";

import { contentImageSchema, contentLinkSchema } from "@/infra/content";

import { blockAttachmentsFileSchema } from "../block-attachments/block-attachments.schema";

export const blockTabsLabeledLinkSchema = z.object({
  label: z.string().min(1),
  link: contentLinkSchema.nullable(),
});

export const blockTabsTextSchema = z.object({
  type: z.literal("text"),
  content: z.string().min(1),
});

export const blockTabsVideoSchema = z.object({
  type: z.literal("video"),
  url: z.string().min(1),
  title: z.string().min(1).nullable(),
  description: z.string().min(1).nullable(),
  image: contentImageSchema.nullable(),
  link: blockTabsLabeledLinkSchema.nullable(),
});

export const blockTabsFileCardSchema = z.object({
  type: z.literal("file"),
  file: blockAttachmentsFileSchema,
});

export const blockTabsFilesSchema = z.object({
  type: z.literal("files"),
  title: z.string().min(1).nullable(),
  content: z.string().min(1).nullable(),
  files: z.array(blockAttachmentsFileSchema).min(1),
});

export const blockTabsLinksSchema = z.object({
  type: z.literal("links"),
  title: z.string().min(1).nullable(),
  links: z.array(blockTabsLabeledLinkSchema).min(1),
});

export const blockTabsItemSchema = z.discriminatedUnion("type", [
  blockTabsTextSchema,
  blockTabsVideoSchema,
  blockTabsFileCardSchema,
  blockTabsFilesSchema,
  blockTabsLinksSchema,
]);

export const blockTabsGroupSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1).nullable(),
  items: z.array(blockTabsItemSchema),
});

export const blockTabsSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1).nullable(),
  groups: z.array(blockTabsGroupSchema).min(1),
});

export type BlockTabsLabeledLinkData = z.infer<typeof blockTabsLabeledLinkSchema>;

export type BlockTabsVideoData = z.infer<typeof blockTabsVideoSchema>;

export type BlockTabsItemData = z.infer<typeof blockTabsItemSchema>;

export type BlockTabsGroupData = z.infer<typeof blockTabsGroupSchema>;

export type BlockTabsData = z.infer<typeof blockTabsSchema>;
