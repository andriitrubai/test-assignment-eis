import { readdirSync } from "node:fs";
import { join } from "node:path";
import nextPlugin from "@next/eslint-plugin-next";
import baseConfig from "../../eslint.config";

const figmaImports = {
  group: ["**/__figma__", "**/__figma__/**", "**/*.figma"],
};

const directusImports = {
  group: ["@/infra/directus", "@/infra/directus/**", "**/directus", "**/directus/**"],
  message:
    "Only directus-* files, src/bootstrap, src/app/api/graphql and src/app/api/assets may import infra/directus.",
};

const graphqlClientImports = {
  group: ["@apollo/*", "@apollo/*/**", "graphql/**", "@graphql-typed-document-node/*"],
  message: "Only src/infra/graphql and directus-* files may import Apollo and GraphQL packages.",
};

const graphqlPackage = {
  name: "graphql",
  message: graphqlClientImports.message,
};

const domains = readdirSync(join(import.meta.dirname, "src/domains"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const otherDomainImports = (domain: string) => ({
  group: domains
    .filter((other) => other !== domain)
    .flatMap((other) => [
      `@/domains/${other}`,
      `@/domains/${other}/**`,
      `**/domains/${other}`,
      `**/domains/${other}/**`,
      `**/../${other}`,
      `**/../${other}/**`,
    ]),
  message: "A domain does not import another domain. The caller passes the dependency in.",
});

const restrictImports = (files: string[], patterns: object[]) => ({
  files,
  ignores: ["**/*.stories.tsx"],
  rules: {
    "no-restricted-imports": [
      "error",
      { patterns, paths: patterns.includes(graphqlClientImports) ? [graphqlPackage] : [] },
    ],
  },
});

export default [
  ...baseConfig,
  {
    plugins: { "@next/next": nextPlugin },
    settings: { next: { rootDir: import.meta.dirname } },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
    },
  },
  {
    files: ["src/**/*.ts", "src/**/*.tsx"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "separate-type-imports" },
      ],
      "@typescript-eslint/consistent-type-exports": ["error", { fixMixedExportsWithInlineTypeSpecifier: false }],
      "@typescript-eslint/no-namespace": "off",
    },
  },
  restrictImports(["src/**/*.ts", "src/**/*.tsx"], [figmaImports, directusImports, graphqlClientImports]),
  restrictImports(["src/infra/graphql/**/*.ts", "src/infra/graphql/**/*.tsx"], [figmaImports, directusImports]),
  restrictImports(["src/**/directus-*.ts", "src/**/directus-*.tsx"], [figmaImports]),
  restrictImports(
    [
      "src/infra/directus/**/*.ts",
      "src/infra/directus/**/*.tsx",
      "src/bootstrap/**/*.ts",
      "src/bootstrap/**/*.tsx",
      "src/app/api/graphql/**/*.ts",
      "src/app/api/assets/**/*.ts",
    ],
    [figmaImports, graphqlClientImports],
  ),
  ...domains
    .filter(() => domains.length > 1)
    .flatMap((domain) => [
      restrictImports(
        [`src/domains/${domain}/**/*.ts`, `src/domains/${domain}/**/*.tsx`],
        [figmaImports, directusImports, graphqlClientImports, otherDomainImports(domain)],
      ),
      restrictImports(
        [`src/domains/${domain}/**/directus-*.ts`, `src/domains/${domain}/**/directus-*.tsx`],
        [figmaImports, otherDomainImports(domain)],
      ),
    ]),
  { ignores: [".next/**", "next-env.d.ts", "src/infra/directus/generated/**"] },
];
