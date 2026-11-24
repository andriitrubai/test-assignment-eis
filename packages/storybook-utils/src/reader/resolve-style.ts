import type { CSSProperties } from "react";
import { formatValue } from "./format-value";
import type { TokenIndex } from "./index-tokens";
import { resolveReferences } from "./resolve-references";

const propertyCategories: Record<string, string> = {
  fontFamily: "fonts",
  fontWeight: "fontWeights",
  fontSize: "fontSizes",
  lineHeight: "lineHeights",
  letterSpacing: "letterSpacings",
  color: "colors",
  backgroundColor: "colors",
  borderColor: "colors",
  borderRadius: "radii",
  borderWidth: "borderWidths",
  boxShadow: "shadows",
  opacity: "opacity",
};

export const resolveStyle = (properties: Record<string, unknown>, index: TokenIndex): CSSProperties =>
  Object.fromEntries(
    Object.entries(properties).map(([property, value]) => {
      if (typeof value === "number") return [property, value];
      const text = formatValue(value);
      const category = propertyCategories[property];
      const cssVar = category === undefined ? undefined : index.get(`${category}.${text}`);
      return [property, cssVar === undefined ? resolveReferences(text, index) : `var(${cssVar})`];
    }),
  );
