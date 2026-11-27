import * as z from "zod";

import { contentButtonSchema, contentImageSchema } from "@/infra/content";

export const blockHeroWithNumbersCrumbSchema = z.object({
  title: z.string().min(1),
  href: z.string().startsWith("/"),
});

export const blockHeroWithNumbersItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
});

export const blockHeroWithNumbersSchema = z.object({
  breadcrumbs: z.array(blockHeroWithNumbersCrumbSchema),
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
  image: contentImageSchema.nullable(),
  buttons: z.array(contentButtonSchema),
  items: z.array(blockHeroWithNumbersItemSchema),
});

export type BlockHeroWithNumbersCrumbData = z.infer<typeof blockHeroWithNumbersCrumbSchema>;

export type BlockHeroWithNumbersItemData = z.infer<typeof blockHeroWithNumbersItemSchema>;

export type BlockHeroWithNumbersData = z.infer<typeof blockHeroWithNumbersSchema>;
