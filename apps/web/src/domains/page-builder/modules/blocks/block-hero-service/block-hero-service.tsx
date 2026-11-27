import { BlockHeroServiceView } from "./views/block-hero-service.view";

import type { BlockHeroServiceData } from "./block-hero-service.schema";

export const BlockHeroService = (data: BlockHeroServiceData) => {
  return <BlockHeroServiceView {...data} />;
};
