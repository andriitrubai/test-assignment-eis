import type { Configuration } from "lint-staged";

const config: Configuration = {
  "*": "prettier --write --ignore-unknown",
  "*.{ts,tsx,cts,mts,js,jsx,cjs,mjs}": "eslint --max-warnings=0 --no-warn-ignored",
};

export default config;
