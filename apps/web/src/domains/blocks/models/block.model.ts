import type { BlockView } from "./block-definition.model";

export type BlockKey = `block-${string}`;

export type Block = {
  id: string;
  key: BlockKey;
  data: unknown;
};

export type ParsedBlock = {
  id: string;
  key: BlockKey;
  View: BlockView<object>;
  data: object;
};
