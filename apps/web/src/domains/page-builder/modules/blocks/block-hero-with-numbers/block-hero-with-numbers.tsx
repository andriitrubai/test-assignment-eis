import { BlockHeroWithNumbersView } from "./views/block-hero-with-numbers.view";

import type { BlockHeroWithNumbersData } from "./block-hero-with-numbers.schema";

export const BlockHeroWithNumbers = (data: BlockHeroWithNumbersData) => {
  return <BlockHeroWithNumbersView {...data} />;
};
