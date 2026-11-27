import { BlockListImageView } from "./views/block-list-image.view";

import type { BlockListImageData } from "./block-list-image.schema";

export const BlockListImage = (data: BlockListImageData) => {
  return <BlockListImageView {...data} />;
};
