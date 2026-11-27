import * as z from "zod";

import { contentLinkSchema } from "@/infra/content";

const icon = z.string().min(1);

export const appLabeledLinkSchema = z.object({
  label: z.string().min(1),
  link: contentLinkSchema.nullable(),
});

export const appIconLinkSchema = appLabeledLinkSchema.extend({
  iconLeft: icon.nullable(),
  iconRight: icon.nullable(),
});

export const appSocialLinkSchema = appLabeledLinkSchema.extend({
  icon,
});

export type AppLabeledLink = z.infer<typeof appLabeledLinkSchema>;

export type AppIconLink = z.infer<typeof appIconLinkSchema>;

export type AppSocialLink = z.infer<typeof appSocialLinkSchema>;
