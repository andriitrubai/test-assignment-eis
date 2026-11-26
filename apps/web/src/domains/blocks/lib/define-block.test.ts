import * as z from "zod";
import { describe, expect, expectTypeOf, it } from "vitest";

import { defineBlock } from "./define-block";

import type { BlockView } from "../models/block-definition.model";

const schema = z.object({
  title: z.string(),
  direction: z.enum(["left", "right"]),
});

type Data = z.infer<typeof schema>;

const View = (data: Data) => data.title;

describe("defineBlock", () => {
  it("returns the definition it was given", () => {
    const definition = { key: "block-sample", schema, View } as const;

    expect(defineBlock(definition)).toBe(definition);
  });

  it("keeps the key as a literal and types the view by the schema", () => {
    const definition = defineBlock({ key: "block-sample", schema, View });

    expectTypeOf(definition.key).toEqualTypeOf<"block-sample">();
    expectTypeOf(definition.View).toEqualTypeOf<BlockView<Data>>();
  });

  it("rejects a view whose props differ from the schema", () => {
    const Mismatched = (data: { subtitle: string }) => data.subtitle;

    expectTypeOf(defineBlock<"block-sample", typeof schema>)
      .parameter(0)
      .not.toExtend<{ View: typeof Mismatched }>();
    expectTypeOf(Mismatched).not.toExtend<BlockView<Data>>();
  });

  it("rejects a key without the block prefix", () => {
    expectTypeOf<"sample">().not.toExtend<Parameters<typeof defineBlock>[0]["key"]>();
  });
});
