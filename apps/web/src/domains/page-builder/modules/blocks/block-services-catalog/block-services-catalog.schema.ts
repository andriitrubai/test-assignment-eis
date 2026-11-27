import * as z from "zod";

import { serviceStatuses, serviceTargetGroups, serviceTypes } from "./lib/services-catalog-options";

export const blockServicesCatalogServiceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1).nullable(),
  href: z.string().startsWith("/"),
  icon: z.string().min(1).nullable(),
  status: z.enum(serviceStatuses),
  serviceType: z.enum(serviceTypes),
  targetGroup: z.enum(serviceTargetGroups),
  meta: z.array(z.string().min(1)),
});

export const blockServicesCatalogSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1).nullable(),
  services: z.array(blockServicesCatalogServiceSchema),
});

export type BlockServicesCatalogServiceData = z.infer<typeof blockServicesCatalogServiceSchema>;

export type BlockServicesCatalogData = z.infer<typeof blockServicesCatalogSchema>;
