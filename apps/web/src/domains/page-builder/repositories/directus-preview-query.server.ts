import "server-only";

import { createDirectusPreviewQuery } from "@/infra/directus/index.server";
import { isGraphqlUnauthorized } from "@/infra/graphql/index.server";

import { PagePreviewExpiredError } from "../lib/page-preview-session";

import type { PagePreviewAuth } from "../lib/page-preview-session";
import type { DirectusServer } from "@/infra/directus/index.server";

export const createPreviewQuery = (auth: PagePreviewAuth): DirectusServer["query"] => {
  const query = createDirectusPreviewQuery(auth);

  return async (document, variables) => {
    try {
      return await query(document, variables);
    } catch (error) {
      throw isGraphqlUnauthorized(error) ? new PagePreviewExpiredError() : error;
    }
  };
};
