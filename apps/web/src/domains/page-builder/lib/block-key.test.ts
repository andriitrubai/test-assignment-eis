import { describe, expect, it } from "vitest";

import { toBlockKey } from "./block-key";

describe("toBlockKey", () => {
  it("turns a collection name into a kebab-case key", () => {
    expect(toBlockKey("block_hero")).toBe("block-hero");
    expect(toBlockKey("block_hero_with_numbers")).toBe("block-hero-with-numbers");
    expect(toBlockKey("block_cards_grid2")).toBe("block-cards-grid2");
  });

  it.each(["pages", "block", "block_", "Block_Hero", "block-hero", "my_block_hero", ""])(
    "rejects %j, which is not a block collection name",
    (collection) => {
      expect(() => toBlockKey(collection)).toThrow(`"${collection}" is not a block collection name.`);
    },
  );
});
