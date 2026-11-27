import { BlockCardsGridView } from "./views/block-cards-grid.view";

import type { BlockCardsGridData } from "./block-cards-grid.schema";

export const BlockCardsGrid = (data: BlockCardsGridData) => {
  return <BlockCardsGridView {...data} />;
};
