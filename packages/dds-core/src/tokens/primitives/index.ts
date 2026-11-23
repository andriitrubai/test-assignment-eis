import { defineTokens } from "@pandacss/dev";
import { colors } from "./colors";
import { fontSizes } from "./font-sizes";
import { fontWeights } from "./font-weights";
import { fonts } from "./fonts";
import { radii } from "./radii";
import { sizes } from "./sizes";
import { spacing } from "./spacing";

export const tokens = defineTokens({
  colors,
  spacing,
  sizes,
  radii,
  fonts,
  fontSizes,
  fontWeights,
});
