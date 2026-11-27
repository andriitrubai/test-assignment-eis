import { BlockPlaceholder } from "../../block-placeholder/index";

import type { BlockServicesCatalogData } from "../block-services-catalog.schema";

export const BlockServicesCatalogView = ({ title, ...data }: BlockServicesCatalogData) => {
  return <BlockPlaceholder blockKey="block-services-catalog" heading="h2" title={title} data={data} />;
};
