import { BlockPlaceholder } from "../../block-placeholder/index";

import type { BlockCardsGridData } from "../block-cards-grid.schema";

export const BlockCardsGridView = ({ title, ...data }: BlockCardsGridData) => {
  return <BlockPlaceholder blockKey="block-cards-grid" heading="h2" title={title} data={data} />;
};
