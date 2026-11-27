import { defineBlock } from "../../../lib/define-block";

import { blockCardsGridSchema } from "./block-cards-grid.schema";
import { BlockCardsGrid } from "./block-cards-grid";

export const blockCardsGrid = defineBlock({
  key: "block-cards-grid",
  schema: blockCardsGridSchema,
  View: BlockCardsGrid,
});
