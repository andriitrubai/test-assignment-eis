import { defineBlock } from "../../../lib/define-block";

import { blockCardsGrid2Schema } from "./block-cards-grid2.schema";
import { BlockCardsGrid2 } from "./block-cards-grid2";

export const blockCardsGrid2 = defineBlock({
  key: "block-cards-grid2",
  schema: blockCardsGrid2Schema,
  View: BlockCardsGrid2,
});
