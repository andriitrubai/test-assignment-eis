import * as z from "zod";

import { contentButtonSchema } from "@/infra/content";

import { serviceStatuses, serviceTypes } from "../block-services-catalog/lib/services-catalog-options";

export const blockHeroServiceCrumbSchema = z.object({
  title: z.string().min(1),
  href: z.string().startsWith("/"),
});

export const blockHeroServiceSchema = z.object({
  breadcrumbs: z.array(blockHeroServiceCrumbSchema),
  serviceType: z.enum(serviceTypes).nullable(),
  serviceStatus: z.enum(serviceStatuses).nullable(),
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
  buttons: z.array(contentButtonSchema),
});

export type BlockHeroServiceCrumbData = z.infer<typeof blockHeroServiceCrumbSchema>;

export type BlockHeroServiceData = z.infer<typeof blockHeroServiceSchema>;
