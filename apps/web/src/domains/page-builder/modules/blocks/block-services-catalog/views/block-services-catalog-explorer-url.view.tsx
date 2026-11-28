"use client";

import { useSearchParams } from "next/navigation";

import { BlockServicesCatalogExplorerView } from "./block-services-catalog-explorer.view";

import type { BlockServicesCatalogExplorerViewProps } from "./block-services-catalog-explorer.view";

export const BlockServicesCatalogExplorerUrlView = (
  props: Omit<BlockServicesCatalogExplorerViewProps, "searchParams">,
) => {
  const searchParams = useSearchParams();

  return <BlockServicesCatalogExplorerView {...props} searchParams={searchParams} />;
};
