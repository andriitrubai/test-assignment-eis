import { defineBlock } from "../../../lib/define-block";

import { blockTextCardsSchema } from "./block-text-cards.schema";
import { BlockTextCards } from "./block-text-cards";

export const blockTextCards = defineBlock({
  key: "block-text-cards",
  schema: blockTextCardsSchema,
  View: BlockTextCards,
});
