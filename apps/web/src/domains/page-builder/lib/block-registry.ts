import type { AnyBlockDefinition, BlockRegistry } from "../models/block-definition.model";

export const createBlockRegistry = (definitions: readonly AnyBlockDefinition[]): BlockRegistry => {
  const byKey = new Map<string, AnyBlockDefinition>();

  for (const definition of definitions) {
    if (byKey.has(definition.key)) {
      throw new Error(`The block "${definition.key}" is defined more than once.`);
    }

    byKey.set(definition.key, definition);
  }

  return {
    keys: definitions.map((definition) => definition.key),
    get: (key) => byKey.get(key) ?? null,
  };
};
