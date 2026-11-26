import * as z from "zod";

const side = z.number().int().positive().nullable();

export const contentImageSchema = z.object({
  src: z.string().min(1),
  width: side,
  height: side,
});

export type ContentImage = z.infer<typeof contentImageSchema>;
