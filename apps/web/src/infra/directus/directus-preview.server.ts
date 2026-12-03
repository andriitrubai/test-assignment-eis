import "server-only";

import { serverEnv } from "@/infra/env/index.server";
import { createGraphqlQuery } from "@/infra/graphql/index.server";
import { toBearerHeaders } from "@/shared/lib/http";

import { toDirectusGraphqlUrl } from "./directus-endpoints";

import type { DirectusServer } from "./directus.server";

export type DirectusPreviewAuth = {
  token: string;
  clientIp: string;
  userAgent: string;
};

export const directusPreviewClientIpHeader = "x-preview-client-ip";

export const directusPreviewUserAgentHeader = "x-preview-user-agent";

export const toDirectusPreviewHeaders = (auth: DirectusPreviewAuth): Record<string, string> => {
  return {
    ...toBearerHeaders(auth.token),
    [directusPreviewClientIpHeader]: auth.clientIp,
    [directusPreviewUserAgentHeader]: auth.userAgent,
  };
};

export const createDirectusPreviewQuery = (auth: DirectusPreviewAuth): DirectusServer["query"] => {
  return createGraphqlQuery(toDirectusGraphqlUrl(serverEnv.directusUrl), toDirectusPreviewHeaders(auth));
};
