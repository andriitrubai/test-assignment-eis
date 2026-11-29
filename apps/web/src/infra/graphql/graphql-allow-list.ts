import { Kind, parse, print, visit } from "graphql";

import type { DocumentNode } from "graphql";

export type GraphqlAllowList = {
  isAllowed: (query: string) => boolean;
};

const isOperationDocument = (value: unknown): value is DocumentNode => {
  return (
    typeof value === "object" &&
    value !== null &&
    "kind" in value &&
    value.kind === Kind.DOCUMENT &&
    "definitions" in value &&
    Array.isArray(value.definitions) &&
    value.definitions.some((definition: { kind: string }) => definition.kind === Kind.OPERATION_DEFINITION)
  );
};

const dropTypename = (document: DocumentNode): DocumentNode => {
  return visit(document, {
    Field: (node) => (node.name.value === "__typename" ? null : undefined),
  });
};

export const normalizeGraphqlQuery = (query: string | DocumentNode): string => {
  return print(dropTypename(typeof query === "string" ? parse(query) : query));
};

export const printGraphqlDocument = (document: DocumentNode): string => print(document);

export const createGraphqlAllowList = (documents: readonly unknown[]): GraphqlAllowList => {
  const allowed = new Set(documents.filter(isOperationDocument).map(normalizeGraphqlQuery));

  return {
    isAllowed: (query) => {
      try {
        return allowed.has(normalizeGraphqlQuery(query));
      } catch {
        return false;
      }
    },
  };
};
