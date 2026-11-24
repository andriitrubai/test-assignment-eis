import { definePreset } from "@pandacss/dev";
import { breakpoints } from "./breakpoints";
import { conditions } from "./conditions";
import { button } from "./recipes/button";
import { themes } from "./themes";
import { tokens } from "./tokens/primitives";
import { semanticTokens } from "./tokens/semantic";

export const ddsPreset = definePreset({
  name: "@eis/dds-core",
  conditions,
  theme: {
    breakpoints,
    tokens,
    semanticTokens,
    recipes: { button },
  },
  themes,
  staticCss: {
    themes: Object.keys(themes),
  },
});
