import * as z from "zod";

import { contentButtonSchema, contentImageSchema } from "@/infra/content";

import { scaffoldIconLinkSchema, scaffoldLabeledLinkSchema } from "../scaffold-link.schema";

const id = z.string().min(1);

export const appNavbarGroupSchema = z.object({
  label: z.string().min(1).nullable(),
  links: z.array(scaffoldLabeledLinkSchema),
});

export const appNavbarItemSchema = z.object({
  id,
  label: z.string().min(1),
  groups: z.array(appNavbarGroupSchema),
});

export const appNavbarDirectionSchema = z.object({
  id,
  label: z.string().min(1),
  action: contentButtonSchema.nullable(),
  items: z.array(appNavbarItemSchema),
});

export const appNavbarSchema = z.object({
  logo: contentImageSchema.nullable(),
  directions: z.array(appNavbarDirectionSchema),
  topLinks: z.array(scaffoldIconLinkSchema),
});

export type AppNavbarGroupData = z.infer<typeof appNavbarGroupSchema>;

export type AppNavbarItemData = z.infer<typeof appNavbarItemSchema>;

export type AppNavbarDirectionData = z.infer<typeof appNavbarDirectionSchema>;

export type AppNavbarData = z.infer<typeof appNavbarSchema>;
