import "server-only";

import { HttpLink } from "@apollo/client";
import { ApolloClient, InMemoryCache, registerApolloClient } from "@apollo/client-integration-nextjs";

import { GraphqlError, toGraphqlError } from "./graphql.error";

import type { OperationVariables, TypedDocumentNode } from "@apollo/client";

export type GraphqlHeaders = Record<string, string>;

export const createGraphqlServer = (
  resolveEndpoint: () => string,
  resolveHeaders: () => GraphqlHeaders = () => ({}),
) => {
  const { getClient, PreloadQuery } = registerApolloClient(() => {
    return new ApolloClient({
      cache: new InMemoryCache(),
      link: new HttpLink({ uri: resolveEndpoint(), headers: resolveHeaders() }),
    });
  });

  const execute = async <Data, Variables extends OperationVariables>(
    document: TypedDocumentNode<Data, Variables>,
    variables: Variables,
  ): Promise<Data> => {
    try {
      const { data } = await getClient().query<Data, Variables>({ query: document, variables });

      if (data === undefined) {
        throw new GraphqlError("unknown", "The GraphQL response has no data");
      }

      return data;
    } catch (error) {
      throw toGraphqlError(error);
    }
  };

  return { query: execute, PreloadQuery };
};

export type GraphqlServer = ReturnType<typeof createGraphqlServer>;
