import { defineSemanticTokens } from "@pandacss/dev";

export const colors = defineSemanticTokens.colors({
  bg: {
    subtle: { value: "{colors.neutral.50}" },
  },
  fg: {
    onAccent: { value: "{colors.white}" },
  },
  accent: {
    DEFAULT: { value: "{colors.blue.600}" },
    hover: { value: "{colors.blue.700}" },
  },
  focusRing: { value: "{colors.blue.500}" },
});
