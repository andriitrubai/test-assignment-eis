import "server-only";

import { siteBlockRegistry } from "../../registry/site-block-registry";
import { getPageBlocks } from "../../services/page-blocks.service.server";
import { BlocksRenderer } from "../blocks/blocks-renderer/index";

import type { PageContentProps } from "./page-content.types";

export const PageContent = async ({ page, locale, preview }: PageContentProps) => {
  const blocks = await getPageBlocks(page.id, locale, preview);

  return <BlocksRenderer blocks={blocks} registry={siteBlockRegistry} />;
};
