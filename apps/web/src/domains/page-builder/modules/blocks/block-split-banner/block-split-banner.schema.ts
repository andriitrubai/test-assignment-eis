import * as z from "zod";

import { contentButtonSchema, contentImageSchema } from "@/infra/content";

export const blockSplitBannerSchema = z.object({
  direction: z.enum(["ltr", "rtl"]),
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
  image: contentImageSchema.nullable(),
  buttons: z.array(contentButtonSchema),
});

export type BlockSplitBannerData = z.infer<typeof blockSplitBannerSchema>;
