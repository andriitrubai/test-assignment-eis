import { renderToStaticMarkup } from "react-dom/server";
import * as z from "zod";
import { describe, expect, it, vi } from "vitest";

import { BlockError } from "../../../errors/block.error";
import { createBlockRegistry } from "../../../lib/block-registry";
import { defineBlock } from "../../../lib/define-block";

import { BlocksRenderer } from "./blocks-renderer";

import type { Block } from "../../../models/block.model";

const heading = defineBlock({
  key: "block-heading",
  schema: z.object({ title: z.string() }),
  View: ({ title }) => <h2>{title}</h2>,
});

const list = defineBlock({
  key: "block-list",
  schema: z.object({ items: z.array(z.string()) }),
  View: ({ items }) => (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  ),
});

const registry = createBlockRegistry([heading, list]);

const render = (blocks: readonly Block[]): string => {
  return renderToStaticMarkup(<BlocksRenderer blocks={blocks} registry={registry} />);
};

describe("BlocksRenderer", () => {
  it("renders the blocks in the order it receives them", () => {
    const markup = render([
      { id: "1", key: "block-heading", data: { title: "First" } },
      { id: "2", key: "block-list", data: { items: ["a", "b"] } },
      { id: "3", key: "block-heading", data: { title: "Last" } },
    ]);

    expect(markup).toBe("<h2>First</h2><ul><li>a</li><li>b</li></ul><h2>Last</h2>");
  });

  it("renders nothing for an empty list", () => {
    expect(render([])).toBe("");
  });

  it("renders two blocks that share an id under different keys", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);

    const markup = render([
      { id: "1", key: "block-heading", data: { title: "Title" } },
      { id: "1", key: "block-list", data: { items: ["a"] } },
    ]);

    expect(markup).toBe("<h2>Title</h2><ul><li>a</li></ul>");
    expect(error).not.toHaveBeenCalled();

    error.mockRestore();
  });

  it("throws for a block with invalid data and renders no block", () => {
    const view = vi.fn(() => null);
    const spied = createBlockRegistry([defineBlock({ key: "block-heading", schema: heading.schema, View: view })]);

    const blocks: Block[] = [
      { id: "1", key: "block-heading", data: { title: "Valid" } },
      { id: "2", key: "block-heading", data: { title: null } },
    ];

    expect(() => renderToStaticMarkup(<BlocksRenderer blocks={blocks} registry={spied} />)).toThrow(BlockError);
    expect(view).not.toHaveBeenCalled();
  });

  it("throws for a block the registry does not hold", () => {
    expect(() => render([{ id: "4", key: "block-hero", data: {} }])).toThrow(
      'The block "block-hero" (id 4) has no definition in the registry.',
    );
  });
});
