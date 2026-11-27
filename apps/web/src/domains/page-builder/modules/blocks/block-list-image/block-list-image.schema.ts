import * as z from "zod";

import { contentImageSchema } from "@/infra/content";

export const blockListImageDirections = ["ltr", "rtl"] as const;

export const blockListImageItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().min(1).nullable(),
});

export const blockListImageSchema = z.object({
  title: z.string().min(1),
  content1: z.string().min(1).nullable(),
  content2: z.string().min(1).nullable(),
  direction: z.enum(blockListImageDirections),
  image: contentImageSchema.nullable(),
  items: z.array(blockListImageItemSchema),
});

export type BlockListImageDirection = (typeof blockListImageDirections)[number];

export type BlockListImageItemData = z.infer<typeof blockListImageItemSchema>;

export type BlockListImageData = z.infer<typeof blockListImageSchema>;
