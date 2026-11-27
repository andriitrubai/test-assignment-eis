import * as z from "zod";
import { describe, expect, it } from "vitest";

import { BlockError } from "../errors/block.error";

import { createBlockRegistry } from "./block-registry";
import { defineBlock } from "./define-block";
import { parseBlock } from "./parse-block";

import type { Block } from "../models/block.model";

const cards = defineBlock({
  key: "block-cards",
  schema: z.object({
    title: z.string(),
    columns: z.number().default(3),
    items: z.array(z.object({ title: z.string() })),
  }),
  View: ({ title }) => title,
});

const registry = createBlockRegistry([cards]);

const catchBlockError = (block: Block): BlockError => {
  try {
    parseBlock(registry, block);
  } catch (error) {
    if (error instanceof BlockError) {
      return error;
    }

    throw error;
  }

  throw new Error("parseBlock did not throw.");
};

describe("parseBlock", () => {
  it("returns the view and the parsed data of a valid block", () => {
    const parsed = parseBlock(registry, {
      id: "7",
      key: "block-cards",
      data: { title: "Services", items: [{ title: "Loan guarantee" }] },
    });

    expect(parsed).toEqual({
      id: "7",
      key: "block-cards",
      View: cards.View,
      data: { title: "Services", columns: 3, items: [{ title: "Loan guarantee" }] },
    });
  });

  it("drops the fields the schema does not name", () => {
    const parsed = parseBlock(registry, {
      id: "7",
      key: "block-cards",
      data: { title: "Services", items: [], date_created: "2026-11-25" },
    });

    expect(parsed.data).toEqual({ title: "Services", columns: 3, items: [] });
  });

  it("throws an unknown error for a key the registry does not hold", () => {
    const error = catchBlockError({ id: "9", key: "block-hero", data: {} });

    expect(error.kind).toBe("unknown");
    expect(error.blockId).toBe("9");
    expect(error.blockKey).toBe("block-hero");
    expect(error.issues).toEqual([]);
    expect(error.message).toBe('The block "block-hero" (id 9) has no definition in the registry.');
  });

  it("throws an invalid error with the path of every issue", () => {
    const error = catchBlockError({
      id: "7",
      key: "block-cards",
      data: { title: 5, items: [{ title: "First" }, {}] },
    });

    expect(error.kind).toBe("invalid");
    expect(error.blockId).toBe("7");
    expect(error.blockKey).toBe("block-cards");
    expect(error.issues.map((issue) => issue.path)).toEqual(["title", "items.1.title"]);
    expect(error.message).toContain('The block "block-cards" (id 7) has invalid data. title: ');
    expect(error.message).toContain("; items.1.title: ");
  });

  it("names the root when the data is not an object", () => {
    const error = catchBlockError({ id: "7", key: "block-cards", data: null });

    expect(error.kind).toBe("invalid");
    expect(error.issues.map((issue) => issue.path)).toEqual(["(root)"]);
  });
});
