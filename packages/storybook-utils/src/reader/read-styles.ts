import { flattenTree } from "./flatten-tree";
import { isRecord } from "./is-record";

export type StyleRow = {
  name: string;
  segments: string[];
  properties: Record<string, unknown>;
  description?: string;
};

export const readStyles = (tree: object): StyleRow[] =>
  flattenTree(tree).map(({ segments, value, description }) => ({
    name: segments.join("."),
    segments,
    properties: isRecord(value) ? value : {},
    ...(description === undefined ? {} : { description }),
  }));
