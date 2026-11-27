import * as z from "zod";

import { contentButtonSchema, contentLinkSchema } from "@/infra/content";

export const blockTextCardsItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  link: contentLinkSchema.nullable(),
});

export const blockTextCardsSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
  items: z.array(blockTextCardsItemSchema),
  buttons: z.array(contentButtonSchema),
});

export type BlockTextCardsItemData = z.infer<typeof blockTextCardsItemSchema>;

export type BlockTextCardsData = z.infer<typeof blockTextCardsSchema>;
