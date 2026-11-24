import { toCssVar } from "./css-var";
import { flattenTree } from "./flatten-tree";
import { isRecord } from "./is-record";

export type TokenRow = {
  token: string;
  path: string;
  segments: string[];
  cssVar: string;
  value: unknown;
  conditions: Record<string, unknown>;
  description?: string;
};

const isConditional = (value: unknown): value is Record<string, unknown> =>
  isRecord(value) && ("base" in value || Object.keys(value).every((key) => key.startsWith("_")));

export const readTokens = (category: string, tree: object): TokenRow[] =>
  flattenTree(tree).map(({ segments, value, description }) => {
    const { base, ...conditions } = isConditional(value) ? value : { base: value };
    const path = segments.join(".");
    return {
      token: `${category}.${path}`,
      path,
      segments,
      cssVar: toCssVar(category, segments),
      value: base,
      conditions,
      ...(description === undefined ? {} : { description }),
    };
  });
