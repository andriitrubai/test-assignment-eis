import { BlockTextCardsView } from "./views/block-text-cards.view";

import type { BlockTextCardsData } from "./block-text-cards.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockTextCards = (data: BlockTextCardsData & BlockViewProps) => {
  return <BlockTextCardsView {...data} />;
};
