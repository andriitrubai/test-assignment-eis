import type { BlockRegistry } from "../../../models/block-definition.model";
import type { Block } from "../../../models/block.model";

export type BlocksRendererProps = {
  blocks: readonly Block[];
  registry: BlockRegistry;
};
