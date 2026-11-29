import * as z from "zod";

import { contentButtonSchema, contentImageSchema } from "@/infra/content";

export const blockHeroSchema = z.object({
  supTitle: z.string().min(1).nullable(),
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
  image: contentImageSchema.nullable(),
  showSearchBar: z.boolean(),
  buttons: z.array(contentButtonSchema),
  popular: z.array(z.string()).optional(),
});

export type BlockHeroData = z.infer<typeof blockHeroSchema>;
