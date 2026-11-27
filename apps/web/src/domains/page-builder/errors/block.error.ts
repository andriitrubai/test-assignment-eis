import type { Block } from "../models/block.model";

export type BlockErrorKind = "unknown" | "invalid";

export type BlockIssue = { path: string; message: string };

const describeBlock = (block: Pick<Block, "id" | "key">): string => `The block "${block.key}" (id ${block.id})`;

const toMessage = (kind: BlockErrorKind, block: Pick<Block, "id" | "key">, issues: readonly BlockIssue[]): string => {
  if (kind === "unknown") {
    return `${describeBlock(block)} has no definition in the registry.`;
  }

  const details = issues.map((issue) => `${issue.path}: ${issue.message}`).join("; ");

  return `${describeBlock(block)} has invalid data. ${details}`;
};

export class BlockError extends Error {
  readonly kind: BlockErrorKind;

  readonly blockId: string;

  readonly blockKey: string;

  readonly issues: readonly BlockIssue[];

  constructor(kind: BlockErrorKind, block: Pick<Block, "id" | "key">, issues: readonly BlockIssue[] = []) {
    super(toMessage(kind, block, issues));
    this.name = "BlockError";
    this.kind = kind;
    this.blockId = block.id;
    this.blockKey = block.key;
    this.issues = issues;
  }
}
