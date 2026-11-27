import * as z from "zod";

import { contentLinkSchema } from "./content-link.schema";

export const contentButtonSchema = z.object({
  label: z.string().min(1),
  appearance: z.enum(["primary", "secondary"]),
  iconLeft: z.string().min(1).nullable(),
  iconRight: z.string().min(1).nullable(),
  link: contentLinkSchema.nullable(),
});

export type ContentButton = z.infer<typeof contentButtonSchema>;
