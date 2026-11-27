import * as z from "zod";

import { contentImageSchema, contentLinkSchema } from "@/infra/content";

export const blockCardsGridItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  image: contentImageSchema.nullable(),
  link: contentLinkSchema.nullable(),
});

export const blockCardsGridSchema = z.object({
  title: z.string().min(1).nullable(),
  items: z.array(blockCardsGridItemSchema),
});

export type BlockCardsGridItemData = z.infer<typeof blockCardsGridItemSchema>;

export type BlockCardsGridData = z.infer<typeof blockCardsGridSchema>;
