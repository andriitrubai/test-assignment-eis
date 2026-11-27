import { BlockContentView } from "./views/block-content.view";

import type { BlockContentData } from "./block-content.schema";

export const BlockContent = (data: BlockContentData) => {
  return <BlockContentView {...data} />;
};
