import "server-only";

import { serverEnv } from "@/infra/env/index.server";
import { createGraphqlServer } from "@/infra/graphql/index.server";

import { toWebsiteAuthHeaders } from "./directus-auth.server";
import { toDirectusGraphqlUrl } from "./directus-endpoints";

import type { GraphqlServer } from "@/infra/graphql/index.server";

export type DirectusServer = GraphqlServer;

export const directusServer: DirectusServer = createGraphqlServer(
  () => toDirectusGraphqlUrl(serverEnv.directusUrl),
  toWebsiteAuthHeaders,
);
