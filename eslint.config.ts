import { type FixupConfigArray, fixupConfigRules } from "@eslint/compat";
import nx from "@nx/eslint-plugin";
import prettier from "eslint-config-prettier/flat";
import checkFile from "eslint-plugin-check-file";
import storybook from "eslint-plugin-storybook";

export default [
  ...nx.configs["flat/base"],
  ...nx.configs["flat/typescript"],
  ...nx.configs["flat/javascript"],
  ...fixupConfigRules(nx.configs["flat/react"] as FixupConfigArray),
  {
    ignores: [
      "**/dist",
      "apps/cms/generated/**",
      "apps/cms/extensions/**",
      "**/build",
      "**/out-tsc",
      "**/.next",
      "**/storybook-static",
      "**/styled-system",
      "**/vite.config.*.timestamp*",
      "**/vitest.config.*.timestamp*",
      "**/test-output",
      "**/.figma",
    ],
  },
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.cts", "**/*.mts", "**/*.js", "**/*.jsx", "**/*.cjs", "**/*.mjs"],
    rules: {
      "@nx/enforce-module-boundaries": [
        "error",
        {
          enforceBuildableLibDependency: true,
          allow: ["^.*/eslint(\\.base)?\\.config(\\.[cm]?[jt]s)?$", "^.*/generated/schema$"],
          depConstraints: [
            {
              sourceTag: "type:app",
              onlyDependOnLibsWithTags: [
                "type:ui",
                "type:assets",
                "type:tokens",
                "type:fonts",
                "type:utils",
                "type:storybook-utils",
                "type:test-utils",
              ],
            },
            {
              sourceTag: "type:ui",
              onlyDependOnLibsWithTags: [
                "type:assets",
                "type:tokens",
                "type:fonts",
                "type:utils",
                "type:storybook-utils",
                "type:test-utils",
              ],
            },
            {
              sourceTag: "type:assets",
              onlyDependOnLibsWithTags: ["type:tokens", "type:utils", "type:storybook-utils"],
            },
            { sourceTag: "type:tokens", onlyDependOnLibsWithTags: ["type:fonts", "type:storybook-utils"] },
            { sourceTag: "type:fonts", onlyDependOnLibsWithTags: [] },
            { sourceTag: "type:utils", onlyDependOnLibsWithTags: [] },
            { sourceTag: "type:storybook-utils", onlyDependOnLibsWithTags: [] },
            { sourceTag: "type:test-utils", onlyDependOnLibsWithTags: ["type:storybook-utils"] },
            { sourceTag: "type:storybook-host", onlyDependOnLibsWithTags: [] },
            { sourceTag: "type:cms", onlyDependOnLibsWithTags: ["type:cms-common"] },
            { sourceTag: "type:cms-common", onlyDependOnLibsWithTags: [] },
            { sourceTag: "type:e2e", onlyDependOnLibsWithTags: [] },
          ],
        },
      ],
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.cts", "**/*.mts", "**/*.js", "**/*.jsx", "**/*.cjs", "**/*.mjs"],
    plugins: { "check-file": checkFile },
    rules: {
      "check-file/filename-naming-convention": [
        "error",
        { "**/*.{ts,tsx,cts,mts,js,jsx,cjs,mjs}": "KEBAB_CASE" },
        { ignoreMiddleExtensions: true },
      ],
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.cts", "**/*.mts", "**/*.js", "**/*.jsx", "**/*.cjs", "**/*.mjs"],
    ignores: ["**/src/app/**"],
    plugins: { "check-file": checkFile },
    rules: {
      "check-file/folder-naming-convention": [
        "error",
        { "**/": "KEBAB_CASE" },
        { ignoreWords: [".storybook", "__figma__"] },
      ],
    },
  },
  {
    files: ["**/src/app/**/*.{ts,tsx,js,jsx}"],
    plugins: { "check-file": checkFile },
    rules: {
      "check-file/folder-naming-convention": ["error", { "**/": "NEXT_JS_APP_ROUTER_CASE" }],
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.cts", "**/*.mts"],
    rules: {
      "@typescript-eslint/naming-convention": [
        "error",
        { selector: "default", format: ["camelCase"], leadingUnderscore: "allow" },
        { selector: "variable", format: ["camelCase", "PascalCase"] },
        { selector: "function", format: ["camelCase", "PascalCase"] },
        { selector: "parameter", format: ["camelCase", "PascalCase"], leadingUnderscore: "allow" },
        { selector: "import", format: ["camelCase", "PascalCase"] },
        { selector: "typeLike", format: ["PascalCase"] },
        { selector: "enumMember", format: ["PascalCase"] },
        { selector: ["objectLiteralProperty", "objectLiteralMethod", "typeProperty"], format: null },
      ],
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.cts", "**/*.mts", "**/*.js", "**/*.jsx", "**/*.cjs", "**/*.mjs"],
    rules: {
      "no-restricted-imports": ["error", { patterns: ["**/__figma__", "**/__figma__/**", "**/*.figma"] }],
    },
  },
  {
    files: ["packages/dds-ui/src/foundations/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            "**/primitives",
            "**/primitives/**",
            "**/widgets",
            "**/widgets/**",
            "**/__figma__",
            "**/__figma__/**",
            "**/*.figma",
          ],
        },
      ],
    },
  },
  {
    files: ["packages/dds-ui/src/primitives/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: ["**/widgets", "**/widgets/**", "**/__figma__", "**/__figma__/**", "**/*.figma"] },
      ],
    },
  },
  {
    files: ["**/*.stories.tsx", "**/*.figma.tsx"],
    ignores: ["packages/dds-ui/src/foundations/**"],
    rules: {
      "no-restricted-imports": "off",
    },
  },
  {
    files: ["packages/dds-ui/src/foundations/**/*.stories.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: ["**/primitives", "**/primitives/**", "**/widgets", "**/widgets/**"] },
      ],
    },
  },
  {
    files: ["packages/dds-ui/src/primitives/**/*.stories.tsx"],
    rules: {
      "no-restricted-imports": ["error", { patterns: ["**/widgets", "**/widgets/**"] }],
    },
  },
  {
    files: ["**/namespace.ts", "**/index.namespace.ts"],
    rules: {
      "@typescript-eslint/no-namespace": "off",
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.cts", "**/*.mts", "**/*.js", "**/*.jsx", "**/*.cjs", "**/*.mjs"],
    rules: {
      "func-style": ["error", "expression"],
      "prefer-arrow-callback": "error",
    },
  },
  {
    files: ["**/*.tsx", "**/*.jsx"],
    rules: {
      "react/function-component-definition": [
        "error",
        { namedComponents: "arrow-function", unnamedComponents: "arrow-function" },
      ],
    },
  },
  {
    settings: { react: { version: "19.3" } },
  },
  prettier,
  ...storybook.configs["flat/recommended"],
  {
    files: ["**/.storybook/main.ts"],
    rules: { "storybook/no-uninstalled-addons": "off" },
  },
];
