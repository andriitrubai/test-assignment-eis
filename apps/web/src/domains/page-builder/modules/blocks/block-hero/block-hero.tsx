import { BlockHeroView } from "./views/block-hero.view";

import type { BlockHeroData } from "./block-hero.schema";

export const BlockHero = (data: BlockHeroData) => {
  return <BlockHeroView {...data} popular={data.popular ?? []} />;
};
