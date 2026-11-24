import type { TokenIndex } from "./index-tokens";

export const resolveReferences = (value: string, index: TokenIndex) =>
  value.replace(/\{([^{}]+)\}/g, (reference, token: string) => {
    const cssVar = index.get(token);
    return cssVar === undefined ? reference : `var(${cssVar})`;
  });
