import type { BlockKey } from "../models/block.model";

const collectionPattern = /^block(_[a-z0-9]+)+$/;

export const toBlockKey = (collection: string): BlockKey => {
  if (!collectionPattern.test(collection)) {
    throw new Error(`"${collection}" is not a block collection name.`);
  }

  return collection.replaceAll("_", "-") as BlockKey;
};
