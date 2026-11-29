import { describe, expect, it } from "vitest";

import { createGraphqlAllowList, normalizeGraphqlQuery, printGraphqlDocument } from "./graphql-allow-list";

import type { DocumentNode } from "graphql";

const document = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Known" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "settings" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [{ kind: "Field", name: { kind: "Name", value: "robots_txt" } }],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode;

const allowList = createGraphqlAllowList([document, { kind: "FragmentDefinition" }, "text", null]);

describe("createGraphqlAllowList", () => {
  it("allows a registered operation as printed by a client", () => {
    expect(allowList.isAllowed(printGraphqlDocument(document))).toBe(true);
  });

  it("allows a registered operation with __typename fields and other formatting", () => {
    expect(allowList.isAllowed("query Known{settings{__typename robots_txt}}")).toBe(true);
  });

  it("rejects introspection", () => {
    expect(allowList.isAllowed("{ __schema { types { name } } }")).toBe(false);
    expect(allowList.isAllowed('{ __type(name: "Query") { name } }')).toBe(false);
  });

  it("rejects an arbitrary query, a mutation and a query with an extra field", () => {
    expect(allowList.isAllowed("{ pages { id } }")).toBe(false);
    expect(allowList.isAllowed("mutation { delete_pages_item(id: 1) { id } }")).toBe(false);
    expect(allowList.isAllowed("query Known{settings{robots_txt id}}")).toBe(false);
  });

  it("rejects a query that does not parse", () => {
    expect(allowList.isAllowed("{ pages ")).toBe(false);
  });
});

describe("normalizeGraphqlQuery", () => {
  it("ignores __typename and formatting", () => {
    expect(normalizeGraphqlQuery("{ a { __typename b } }")).toBe(normalizeGraphqlQuery("{a{b}}"));
  });
});
