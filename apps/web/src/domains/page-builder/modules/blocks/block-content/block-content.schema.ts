import * as z from "zod";

import { contentButtonSchema } from "@/infra/content";

export const blockContentRichItemSchema = z.object({
  type: z.literal("rich"),
  id: z.string().min(1),
  content: z.string().min(1).nullable(),
});

export const blockContentCollapsibleItemSchema = z.object({
  type: z.literal("richCollapsible"),
  id: z.string().min(1),
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
});

export const blockContentAlertItemSchema = z.object({
  type: z.literal("alert"),
  id: z.string().min(1),
  alertType: z.string().min(1).nullable(),
  content: z.string().min(1).nullable(),
});

export const blockContentItemSchema = z.discriminatedUnion("type", [
  blockContentRichItemSchema,
  blockContentCollapsibleItemSchema,
  blockContentAlertItemSchema,
]);

export const blockContentKeyValueSchema = z.object({
  type: z.literal("keyValue"),
  id: z.string().min(1),
  title: z.string().min(1),
  value: z.string().min(1),
});

export const blockContentButtonSchema = z.object({
  type: z.literal("button"),
  id: z.string().min(1),
  button: contentButtonSchema.nullable(),
  description: z.string().min(1).nullable(),
});

export const blockContentSidebarItemSchema = z.discriminatedUnion("type", [
  blockContentKeyValueSchema,
  blockContentButtonSchema,
]);

export const blockContentSchema = z.object({
  title: z.string().min(1),
  items: z.array(blockContentItemSchema),
  sidebarItems: z.array(blockContentSidebarItemSchema),
});

export type BlockContentItemData = z.infer<typeof blockContentItemSchema>;

export type BlockContentCollapsibleItemData = z.infer<typeof blockContentCollapsibleItemSchema>;

export type BlockContentSidebarItemData = z.infer<typeof blockContentSidebarItemSchema>;

export type BlockContentData = z.infer<typeof blockContentSchema>;
