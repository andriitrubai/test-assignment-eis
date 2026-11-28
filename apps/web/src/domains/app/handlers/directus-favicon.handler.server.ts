import "server-only";

import { proxyDirectusAsset } from "@/infra/directus/index.server";

import { getSiteFiles } from "../services/site-files.service.server";

export const handleFaviconRequest = async (request: Request): Promise<Response> => {
  const { favicon } = await getSiteFiles();

  return favicon === null ? new Response(null, { status: 404 }) : proxyDirectusAsset(request, favicon.id);
};
