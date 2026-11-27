import * as z from "zod";

import { contentLinkSchema } from "@/infra/content";

export const blockCardsGrid2ItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  link: contentLinkSchema.nullable(),
});

export const blockCardsGrid2Schema = z.object({
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
  columnsCount: z.union([z.literal(2), z.literal(3), z.literal(4)]),
  items: z.array(blockCardsGrid2ItemSchema),
});

export type BlockCardsGrid2ItemData = z.infer<typeof blockCardsGrid2ItemSchema>;

export type BlockCardsGrid2Data = z.infer<typeof blockCardsGrid2Schema>;
