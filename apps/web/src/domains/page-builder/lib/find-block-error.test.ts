import * as z from "zod";
import { describe, expect, it } from "vitest";

import { createBlockRegistry } from "./block-registry";
import { defineBlock } from "./define-block";
import { findBlockError } from "./find-block-error";

const registry = createBlockRegistry([
  defineBlock({ key: "block-text", schema: z.object({ title: z.string() }), View: ({ title }) => title }),
]);

describe("findBlockError", () => {
  it("gives null when every block is valid", () => {
    expect(findBlockError(registry, [])).toBeNull();
    expect(findBlockError(registry, [{ id: "1", key: "block-text", data: { title: "A" } }])).toBeNull();
  });

  it("gives the error of the first block that fails", () => {
    const error = findBlockError(registry, [
      { id: "1", key: "block-text", data: { title: "A" } },
      { id: "2", key: "block-text", data: { title: null } },
      { id: "3", key: "block-hero", data: {} },
    ]);

    expect(error?.kind).toBe("invalid");
    expect(error?.blockId).toBe("2");
  });

  it("gives the error of a block without a definition", () => {
    expect(findBlockError(registry, [{ id: "3", key: "block-hero", data: {} }])?.kind).toBe("unknown");
  });
});
