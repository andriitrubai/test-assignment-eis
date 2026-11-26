import { parseBlock } from "../lib/parse-block";

import type { BlockRegistry } from "../models/block-definition.model";
import type { Block } from "../models/block.model";

export type BlocksRendererProps = {
  blocks: readonly Block[];
  registry: BlockRegistry;
};

export const BlocksRenderer = ({ blocks, registry }: BlocksRendererProps) => {
  const parsedBlocks = blocks.map((block) => parseBlock(registry, block));

  return (
    <>
      {parsedBlocks.map(({ id, key, View, data }) => (
        <View key={`${key}:${id}`} {...data} />
      ))}
    </>
  );
};
