import * as z from "zod";

import { appIconLinkSchema, appSocialLinkSchema } from "../../schemas/app-link.schema";

const title = z.string().min(1);

const html = z.string().min(1).nullable();

export const appFooterColumnSchema = z.object({
  title,
  links: z.array(appIconLinkSchema),
});

export const appFooterSchema = z.object({
  about: z.object({
    title,
    description: html,
    contacts: z.array(appIconLinkSchema),
  }),
  columns: z.array(appFooterColumnSchema),
  socialLinks: z.array(appSocialLinkSchema),
  copyright: html,
  legalLinks: z.array(appIconLinkSchema),
});

export type AppFooterColumnData = z.infer<typeof appFooterColumnSchema>;

export type AppFooterData = z.infer<typeof appFooterSchema>;
