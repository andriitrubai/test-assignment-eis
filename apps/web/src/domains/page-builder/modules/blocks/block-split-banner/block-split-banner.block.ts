import { defineBlock } from "../../../lib/define-block";

import { blockSplitBannerSchema } from "./block-split-banner.schema";
import { BlockSplitBanner } from "./block-split-banner";

export const blockSplitBanner = defineBlock({
  key: "block-split-banner",
  schema: blockSplitBannerSchema,
  View: BlockSplitBanner,
});
