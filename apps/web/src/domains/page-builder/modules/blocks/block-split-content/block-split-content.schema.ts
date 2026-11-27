import * as z from "zod";

export const blockSplitContentSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
});

export type BlockSplitContentData = z.infer<typeof blockSplitContentSchema>;
