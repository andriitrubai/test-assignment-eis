import { BlockListImageView } from "./views/block-list-image.view";

import type { BlockListImageData } from "./block-list-image.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockListImage = (data: BlockListImageData & BlockViewProps) => {
  return <BlockListImageView {...data} />;
};
