import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "src/infra/directus/schema.graphql",
  documents: ["src/**/directus-*.graphql"],
  ignoreNoDocuments: true,
  generates: {
    "src/infra/directus/generated/graphql.ts": {
      plugins: ["typescript-operations", "typed-document-node"],
      config: {
        useTypeImports: true,
        enumsAsTypes: true,
        defaultScalarType: "unknown",
        scalars: {
          Date: "string",
          GraphQLBigInt: "string",
          GraphQLStringOrFloat: "string | number",
          JSON: "unknown",
        },
      },
    },
  },
};

export default config;
