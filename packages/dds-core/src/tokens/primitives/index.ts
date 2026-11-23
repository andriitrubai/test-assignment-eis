import { defineTokens } from "@pandacss/dev";
import { colors } from "./colors.ts";
import { fontSizes } from "./font-sizes.ts";
import { fontWeights } from "./font-weights.ts";
import { fonts } from "./fonts.ts";
import { radii } from "./radii.ts";
import { sizes } from "./sizes.ts";
import { spacing } from "./spacing.ts";

export const tokens = defineTokens({
  colors,
  spacing,
  sizes,
  radii,
  fonts,
  fontSizes,
  fontWeights,
});
