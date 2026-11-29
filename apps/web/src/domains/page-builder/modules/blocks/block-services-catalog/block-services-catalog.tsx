import { BlockServicesCatalogView } from "./views/block-services-catalog.view";

import type { BlockServicesCatalogData } from "./block-services-catalog.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockServicesCatalog = (data: BlockServicesCatalogData & BlockViewProps) => {
  return <BlockServicesCatalogView {...data} />;
};
