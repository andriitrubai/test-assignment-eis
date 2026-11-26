import { definePreset } from "@pandacss/dev";
import { conditions } from "../conditions";
import { keyframes } from "../keyframes";
import { plugins } from "../plugins";
import { recipes, slotRecipes } from "../recipes";
import { layerStyles, textStyles } from "../styles";
import { themes } from "../themes";
import { breakpoints, semanticTokens, tokens } from "../tokens";

export const ddsPreset = definePreset({
  name: "@eis/dds-core",
  plugins,
  conditions,
  globalCss: {
    html: {
      "--global-font-body": "fonts.sans",
      WebkitFontSmoothing: "antialiased",
      MozOsxFontSmoothing: "grayscale",
    },
  },
  theme: {
    breakpoints,
    tokens,
    semanticTokens,
    textStyles,
    layerStyles,
    keyframes,
    recipes,
    slotRecipes,
  },
  themes,
  staticCss: {
    themes: Object.keys(themes),
    recipes: {
      icon: [{ size: ["*"], responsive: true }],
    },
  },
});
