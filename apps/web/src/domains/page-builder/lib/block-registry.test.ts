import * as z from "zod";
import { describe, expect, it } from "vitest";

import { createBlockRegistry } from "./block-registry";
import { defineBlock } from "./define-block";

const text = defineBlock({
  key: "block-text",
  schema: z.object({ title: z.string() }),
  View: ({ title }) => title,
});

const numbers = defineBlock({
  key: "block-numbers",
  schema: z.object({ items: z.array(z.number()) }),
  View: ({ items }) => items.join(", "),
});

describe("createBlockRegistry", () => {
  it("finds a definition by its key", () => {
    const registry = createBlockRegistry([text, numbers]);

    expect(registry.get("block-text")).toBe(text);
    expect(registry.get("block-numbers")).toBe(numbers);
  });

  it("answers null for a key it does not hold", () => {
    const registry = createBlockRegistry([text]);

    expect(registry.get("block-numbers")).toBeNull();
    expect(registry.get("toString")).toBeNull();
  });

  it("lists its keys in the order of the definitions", () => {
    expect(createBlockRegistry([numbers, text]).keys).toEqual(["block-numbers", "block-text"]);
    expect(createBlockRegistry([]).keys).toEqual([]);
  });

  it("refuses two definitions with one key", () => {
    const duplicate = defineBlock({
      key: "block-text",
      schema: z.object({ body: z.string() }),
      View: ({ body }) => body,
    });

    expect(() => createBlockRegistry([text, duplicate])).toThrow('The block "block-text" is defined more than once.');
  });
});
