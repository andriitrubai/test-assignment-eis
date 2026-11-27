import { BlockPlaceholderView } from "./views/block-placeholder.view";

import type { BlockPlaceholderProps } from "./block-placeholder.types";

export const BlockPlaceholder = (props: BlockPlaceholderProps) => {
  return <BlockPlaceholderView {...props} />;
};
