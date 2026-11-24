import { defineTokens } from "@pandacss/dev";

export const radii = defineTokens.radii({
  none: { value: "0rem" },
  xs: {
    value: "0.25rem",
    description: "Use for checkboxes and other extra-small elements where sm does not work.",
  },
  sm: { value: "0.625rem", description: "Use: inputs, form element, tooltips etc" },
  md: { value: "1rem", description: "Use: cards" },
  lg: { value: "2rem", description: "Use: only extended cards" },
  full: { value: "9999px", description: "Use: buttons and other round element" },
});
