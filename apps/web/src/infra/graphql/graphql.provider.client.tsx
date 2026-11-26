import "client-only";

import { HttpLink } from "@apollo/client";
import { ApolloClient, ApolloNextAppProvider, InMemoryCache } from "@apollo/client-integration-nextjs";

import type { App } from "@/infra/types";

export type GraphqlClientProviderOptions = {
  resolveEndpoint: () => string;
};

export const createGraphqlClientProvider = ({ resolveEndpoint }: GraphqlClientProviderOptions): App.Provider => {
  const makeClient = () => {
    return new ApolloClient({
      cache: new InMemoryCache(),
      link: new HttpLink({ uri: resolveEndpoint() }),
    });
  };

  const GraphqlClientProvider: App.Provider = ({ children }) => {
    return <ApolloNextAppProvider makeClient={makeClient}>{children}</ApolloNextAppProvider>;
  };

  return GraphqlClientProvider;
};
