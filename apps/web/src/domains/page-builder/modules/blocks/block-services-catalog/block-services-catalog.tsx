import { BlockServicesCatalogView } from "./views/block-services-catalog.view";

import type { BlockServicesCatalogData } from "./block-services-catalog.schema";

export const BlockServicesCatalog = (data: BlockServicesCatalogData) => {
  return <BlockServicesCatalogView {...data} />;
};
