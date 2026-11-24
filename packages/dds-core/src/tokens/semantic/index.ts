import { defineSemanticTokens } from "@pandacss/dev";
import { bay } from "../../themes";
import { colors } from "./colors";
import { sizes, spacing } from "./layout";
import { shadows } from "./shadows";
import { fontSizes, fontWeights, fonts, letterSpacings, lineHeights } from "./typography";

export const semanticTokens = defineSemanticTokens({
  colors: {
    ...colors,
    ...bay.semanticTokens.colors,
  },
  fonts,
  fontWeights,
  fontSizes,
  lineHeights,
  letterSpacings,
  spacing,
  sizes,
  shadows,
});
