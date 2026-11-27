import * as z from "zod";

import { contentButtonSchema } from "@/infra/content";

export const blockCtaSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
  buttons: z.array(contentButtonSchema),
});

export type BlockCtaData = z.infer<typeof blockCtaSchema>;
