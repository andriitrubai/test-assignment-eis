import { parseBlock } from "../../../lib/parse-block";

import { BlocksRendererView } from "./views/blocks-renderer.view";

import type { BlocksRendererProps } from "./blocks-renderer.types";

export const BlocksRenderer = ({ blocks, registry }: BlocksRendererProps) => {
  return <BlocksRendererView blocks={blocks.map((block) => parseBlock(registry, block))} />;
};
