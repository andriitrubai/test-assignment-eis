import { BlockError } from "../errors/block.error";

import type { BlockIssue } from "../errors/block.error";
import type { BlockRegistry, BlockView } from "../models/block-definition.model";
import type { Block, ParsedBlock } from "../models/block.model";

const rootPath = "(root)";

const toIssuePath = (path: readonly PropertyKey[]): string => {
  return path.length === 0 ? rootPath : path.map((segment) => String(segment)).join(".");
};

export const parseBlock = (registry: BlockRegistry, block: Block): ParsedBlock => {
  const definition = registry.get(block.key);

  if (definition === null) {
    throw new BlockError("unknown", block);
  }

  const result = definition.schema.safeParse(block.data);

  if (!result.success) {
    const issues: BlockIssue[] = result.error.issues.map((issue) => ({
      path: toIssuePath(issue.path),
      message: issue.message,
    }));

    throw new BlockError("invalid", block, issues);
  }

  return {
    id: block.id,
    key: definition.key,
    View: definition.View as BlockView<object>,
    data: result.data,
  };
};
