import * as z from "zod";

import { contentLinkSchema } from "@/infra/content";

const icon = z.string().min(1);

export const scaffoldLabeledLinkSchema = z.object({
  label: z.string().min(1),
  link: contentLinkSchema.nullable(),
});

export const scaffoldIconLinkSchema = scaffoldLabeledLinkSchema.extend({
  iconLeft: icon.nullable(),
  iconRight: icon.nullable(),
});

export const scaffoldSocialLinkSchema = scaffoldLabeledLinkSchema.extend({
  icon,
});

export type ScaffoldLabeledLink = z.infer<typeof scaffoldLabeledLinkSchema>;

export type ScaffoldIconLink = z.infer<typeof scaffoldIconLinkSchema>;

export type ScaffoldSocialLink = z.infer<typeof scaffoldSocialLinkSchema>;
