import type { BlockDefinition, BlockSchema } from "../models/block-definition.model";
import type { BlockKey } from "../models/block.model";

export const defineBlock = <const TKey extends BlockKey, TSchema extends BlockSchema>(
  definition: BlockDefinition<TKey, TSchema>,
): BlockDefinition<TKey, TSchema> => definition;
