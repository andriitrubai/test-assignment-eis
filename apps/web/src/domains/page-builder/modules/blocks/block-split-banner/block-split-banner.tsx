import { BlockSplitBannerView } from "./views/block-split-banner.view";

import type { BlockSplitBannerData } from "./block-split-banner.schema";

export const BlockSplitBanner = (data: BlockSplitBannerData) => {
  return <BlockSplitBannerView {...data} />;
};
