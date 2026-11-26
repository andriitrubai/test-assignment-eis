import * as z from "zod";

import { scaffoldIconLinkSchema, scaffoldSocialLinkSchema } from "../scaffold-link.schema";

const title = z.string().min(1);

const html = z.string().min(1).nullable();

export const appFooterColumnSchema = z.object({
  title,
  links: z.array(scaffoldIconLinkSchema),
});

export const appFooterSchema = z.object({
  about: z.object({
    title,
    description: html,
    contacts: z.array(scaffoldIconLinkSchema),
  }),
  columns: z.array(appFooterColumnSchema),
  socialLinks: z.array(scaffoldSocialLinkSchema),
  copyright: html,
  legalLinks: z.array(scaffoldIconLinkSchema),
});

export type AppFooterColumnData = z.infer<typeof appFooterColumnSchema>;

export type AppFooterData = z.infer<typeof appFooterSchema>;
