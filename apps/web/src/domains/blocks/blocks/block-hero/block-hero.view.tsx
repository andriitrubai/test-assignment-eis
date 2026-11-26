import { BlockPlaceholder } from "../../ui/block-placeholder";

import type { BlockHeroData } from "./block-hero.schema";

export const BlockHeroView = ({ title, ...data }: BlockHeroData) => {
  return <BlockPlaceholder blockKey="block-hero" heading="h1" title={title} data={data} />;
};
