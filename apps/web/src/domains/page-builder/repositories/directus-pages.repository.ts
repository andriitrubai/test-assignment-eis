import { PagePreviewDocument, PagesTreeDocument } from "@/infra/directus/generated/graphql";

import { toPageNodes, toPreviewPageNode } from "../mappers/directus-page-node.mapper";

import type { PagesRepository } from "./pages.repository";
import type { DirectusServer } from "@/infra/directus/index.server";

export const createDirectusPagesRepository = (query: DirectusServer["query"]): PagesRepository => {
  return {
    findPublishedNodes: async () => toPageNodes(await query(PagesTreeDocument, {})),
    findNodeById: async (id) => toPreviewPageNode(await query(PagePreviewDocument, { id })),
  };
};
