import { definePreset } from "@pandacss/dev";
import { button } from "./recipes/button";
import { tokens } from "./tokens/primitives";
import { semanticTokens } from "./tokens/semantic";

export const ddsPreset = definePreset({
  name: "@eis/dds-core",
  theme: {
    tokens,
    semanticTokens,
    recipes: { button },
  },
});
