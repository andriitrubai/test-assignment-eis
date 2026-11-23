import { definePreset } from "@pandacss/dev";
import { button } from "./recipes/button.ts";
import { tokens } from "./tokens/primitives/index.ts";
import { semanticTokens } from "./tokens/semantic/index.ts";

export const ddsPreset = definePreset({
  name: "@eis/dds-core",
  theme: {
    tokens,
    semanticTokens,
    recipes: { button },
  },
});
