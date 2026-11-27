import { BlockCardsGrid2View } from "./views/block-cards-grid2.view";

import type { BlockCardsGrid2Data } from "./block-cards-grid2.schema";

export const BlockCardsGrid2 = (data: BlockCardsGrid2Data) => {
  return <BlockCardsGrid2View {...data} />;
};
