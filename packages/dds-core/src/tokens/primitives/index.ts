import { defineTokens } from "@pandacss/dev";
import { aspectRatios } from "./aspect-ratios";
import { blurs } from "./blurs";
import { borderWidths } from "./border-widths";
import { colors } from "./colors";
import { fontSizes } from "./font-sizes";
import { fontWeights } from "./font-weights";
import { fonts } from "./fonts";
import { gradients } from "./gradients";
import { lineHeights } from "./line-heights";
import { opacity } from "./opacity";
import { radii } from "./radii";
import { sizes } from "./sizes";
import { spacing } from "./spacing";

export const tokens = defineTokens({
  colors,
  spacing,
  sizes,
  radii,
  borderWidths,
  opacity,
  blurs,
  gradients,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  aspectRatios,
});

export { breakpoints } from "./breakpoints";
