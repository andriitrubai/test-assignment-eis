export const directusGraphqlPath = "/graphql";

export const directusGraphqlProxyPath = "/api/graphql";

export const toDirectusGraphqlUrl = (directusUrl: URL): string => {
  return new URL(directusGraphqlPath, directusUrl).href;
};
