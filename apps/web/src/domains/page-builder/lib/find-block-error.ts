import { BlockError } from "../errors/block.error";

import { parseBlock } from "./parse-block";

import type { BlockRegistry } from "../models/block-definition.model";
import type { Block } from "../models/block.model";

export const findBlockError = (registry: BlockRegistry, blocks: readonly Block[]): BlockError | null => {
  for (const block of blocks) {
    try {
      parseBlock(registry, block);
    } catch (error) {
      if (error instanceof BlockError) {
        return error;
      }

      throw error;
    }
  }

  return null;
};
