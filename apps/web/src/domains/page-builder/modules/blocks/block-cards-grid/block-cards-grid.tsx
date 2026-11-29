import { BlockCardsGridView } from "./views/block-cards-grid.view";

import type { BlockCardsGridData } from "./block-cards-grid.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockCardsGrid = (data: BlockCardsGridData & BlockViewProps) => {
  return <BlockCardsGridView {...data} />;
};
