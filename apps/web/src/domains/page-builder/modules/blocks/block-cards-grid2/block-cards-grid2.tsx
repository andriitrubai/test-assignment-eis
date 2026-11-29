import { BlockCardsGrid2View } from "./views/block-cards-grid2.view";

import type { BlockCardsGrid2Data } from "./block-cards-grid2.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockCardsGrid2 = (data: BlockCardsGrid2Data & BlockViewProps) => {
  return <BlockCardsGrid2View {...data} />;
};
