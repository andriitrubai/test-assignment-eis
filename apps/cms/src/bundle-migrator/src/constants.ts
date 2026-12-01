import { Accountability } from "@directus/types";

import { ConfigSchema } from "./schemas/config-schema";

export const snapshotFolder = "/directus/snapshot";

export const snapshotConfigPath = "/directus/snapshot.config.json";

export const typesOutputPath = "/directus/generated/schema.ts";

export const includeCollectionsDataOnProd = [
  "directus_roles",
  "directus_permissions",
  "directus_dashboards",
  "directus_panels",
  "directus_flows",
  "directus_operations",
];

export const defaultSnapshotConfig: ConfigSchema = {
  production: {
    ignore_collections: [],
    ignore_fields: {},
    apply_data_for: [],
  },
  development: {
    ignore_collections: [],
    ignore_fields: {},
    apply_data_for: [],
  },
};

export const adminAccountability: Accountability = {
  admin: true,
  role: null,
  user: null,
  roles: [],
  app: true,
  ip: null,
};
