"use client";

import { ssrEnv } from "@/infra/env";
import { createGraphqlClientProvider } from "@/infra/graphql/index.client";
import { runtime } from "@/shared/lib/runtime";

import { directusGraphqlProxyPath, toDirectusGraphqlUrl } from "./directus-endpoints";

export const DirectusClientProvider = createGraphqlClientProvider({
  resolveEndpoint: () => (runtime.isServer() ? toDirectusGraphqlUrl(ssrEnv.directusUrl) : directusGraphqlProxyPath),
});
