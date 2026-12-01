import { z } from "zod";

export const configSchema = z.object({
  production: z
    .object({
      ignore_collections: z.array(z.string()).default([]).optional(),
      ignore_fields: z.record(z.string(), z.array(z.string())).default({}).optional(),
      apply_data_for: z.array(z.string()).default([]).optional(),
    })
    .optional(),
  development: z
    .object({
      ignore_collections: z.array(z.string()).default([]).optional(),
      ignore_fields: z.record(z.string(), z.array(z.string())).default({}).optional(),
      apply_data_for: z.array(z.string()).default([]).optional(),
    })
    .optional(),
});

export type ConfigSchema = z.infer<typeof configSchema>;
