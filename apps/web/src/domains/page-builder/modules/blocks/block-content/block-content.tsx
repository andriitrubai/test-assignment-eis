import { BlockContentView } from "./views/block-content.view";

import type { BlockContentData } from "./block-content.schema";
import type { BlockViewProps } from "../../../models/block-definition.model";

export const BlockContent = (data: BlockContentData & BlockViewProps) => {
  return <BlockContentView {...data} />;
};
