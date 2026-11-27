import { BlockTextCardsView } from "./views/block-text-cards.view";

import type { BlockTextCardsData } from "./block-text-cards.schema";

export const BlockTextCards = (data: BlockTextCardsData) => {
  return <BlockTextCardsView {...data} />;
};
