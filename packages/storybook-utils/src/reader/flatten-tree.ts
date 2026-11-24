import { isRecord } from "./is-record";

export type TreeEntry = {
  segments: string[];
  value: unknown;
  description?: string;
};

const leafKeys = new Set(["value", "description", "type", "deprecated", "extensions"]);

export const flattenTree = (tree: object, parent: readonly string[] = []): TreeEntry[] =>
  Object.entries(tree).flatMap(([key, node]) => {
    if (!isRecord(node)) return [];
    const segments = key === "DEFAULT" ? [...parent] : [...parent, key];
    const isLeaf = "value" in node;
    const own: TreeEntry[] = isLeaf
      ? [
          {
            segments,
            value: node["value"],
            ...(typeof node["description"] === "string" ? { description: node["description"] } : {}),
          },
        ]
      : [];
    const children = Object.fromEntries(
      Object.entries(node).filter(([childKey]) => !isLeaf || !leafKeys.has(childKey)),
    );
    return [...own, ...flattenTree(children, segments)];
  });
