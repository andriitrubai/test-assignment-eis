import nextPlugin from "@next/eslint-plugin-next";
import baseConfig from "../../eslint.config.ts";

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
  { ignores: [".next/**", "next-env.d.ts"] },
];
