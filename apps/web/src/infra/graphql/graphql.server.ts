import "server-only";

import { ApolloClient as StandaloneApolloClient, HttpLink, InMemoryCache as StandaloneCache } from "@apollo/client";
import { ApolloClient, InMemoryCache, registerApolloClient } from "@apollo/client-integration-nextjs";

import { GraphqlError, toGraphqlError } from "./graphql.error";

import type { OperationVariables, TypedDocumentNode } from "@apollo/client";

export type GraphqlHeaders = Record<string, string>;

export type GraphqlQuery = <Data, Variables extends OperationVariables>(
  document: TypedDocumentNode<Data, Variables>,
  variables: Variables,
) => Promise<Data>;

type QueryClient = Pick<StandaloneApolloClient, "query">;

const runQuery = async <Data, Variables extends OperationVariables>(
  client: QueryClient,
  document: TypedDocumentNode<Data, Variables>,
  variables: Variables,
): Promise<Data> => {
  try {
    const { data } = await client.query<Data, Variables>({ query: document, variables });

    if (data === undefined) {
      throw new GraphqlError("unknown", "The GraphQL response has no data");
    }

    return data;
  } catch (error) {
    throw toGraphqlError(error);
  }
};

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

  const query: GraphqlQuery = (document, variables) => runQuery(getClient(), document, variables);

  return { query, PreloadQuery };
};

export const createGraphqlQuery = (endpoint: string, headers: GraphqlHeaders): GraphqlQuery => {
  const client = new StandaloneApolloClient({
    cache: new StandaloneCache(),
    link: new HttpLink({ uri: endpoint, headers }),
    defaultOptions: { query: { fetchPolicy: "no-cache" } },
  });

  return (document, variables) => runQuery(client, document, variables);
};

export const isGraphqlUnauthorized = (error: unknown): boolean => {
  return error instanceof GraphqlError && error.kind === "http" && error.status === 401;
};

export type GraphqlServer = ReturnType<typeof createGraphqlServer>;
