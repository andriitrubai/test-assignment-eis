import { defineBlock } from "../../lib/define-block";

import { blockCardsGridSchema } from "./block-cards-grid.schema";
import { BlockCardsGridView } from "./block-cards-grid.view";

export const blockCardsGrid = defineBlock({
  key: "block-cards-grid",
  schema: blockCardsGridSchema,
  View: BlockCardsGridView,
});
