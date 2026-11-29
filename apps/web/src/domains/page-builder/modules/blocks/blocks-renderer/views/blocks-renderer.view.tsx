import type { ParsedBlock } from "../../../../models/block.model";

type BlocksRendererViewProps = {
  blocks: readonly ParsedBlock[];
};

export const BlocksRendererView = ({ blocks }: BlocksRendererViewProps) => {
  return (
    <>
      {blocks.map(({ id, key, View, data }, index) => (
        <View key={`${key}:${id}`} {...data} sectionHeadingLevel={index === 0 ? 1 : 2} />
      ))}
    </>
  );
};
