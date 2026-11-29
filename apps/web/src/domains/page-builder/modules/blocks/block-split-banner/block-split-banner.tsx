import { BlockSplitBannerView } from "./views/block-split-banner.view";

import type { BlockSplitBannerData } from "./block-split-banner.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockSplitBanner = (data: BlockSplitBannerData & BlockViewProps) => {
  return <BlockSplitBannerView {...data} />;
};
