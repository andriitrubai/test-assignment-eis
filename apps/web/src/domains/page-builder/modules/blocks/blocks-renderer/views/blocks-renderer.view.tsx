import type { ParsedBlock } from "../../../../models/block.model";

type BlocksRendererViewProps = {
  blocks: readonly ParsedBlock[];
};

export const BlocksRendererView = ({ blocks }: BlocksRendererViewProps) => {
  return (
    <>
      {blocks.map(({ id, key, View, data }) => (
        <View key={`${key}:${id}`} {...data} />
      ))}
    </>
  );
};
