import { definePreset } from "@pandacss/dev";
import { breakpoints } from "./breakpoints";
import { conditions } from "./conditions";
import { plugins } from "./plugins";
import { recipes } from "./recipes";
import { layerStyles, textStyles } from "./styles";
import { themes } from "./themes";
import { tokens } from "./tokens/primitives";
import { semanticTokens } from "./tokens/semantic";

export const ddsPreset = definePreset({
  name: "@eis/dds-core",
  plugins,
  conditions,
  theme: {
    breakpoints,
    tokens,
    semanticTokens,
    textStyles,
    layerStyles,
    recipes,
  },
  themes,
  staticCss: {
    themes: Object.keys(themes),
  },
});
