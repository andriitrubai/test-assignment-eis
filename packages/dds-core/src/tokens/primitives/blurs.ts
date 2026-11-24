import { defineTokens } from "@pandacss/dev";

export const blurs = defineTokens.blurs({
  sm: { value: "4px", description: "Use: image blur" },
  md: {
    value: "32px",
    description: "Use for heroes and other decorative sections to create depth.",
  },
  lg: {
    value: "64px",
    description: "Use for heroes and other decorative sections to create depth.",
  },
  xl: {
    value: "128px",
    description: "Use: blur behind common section or for heroes and other decorative sections to create depth.",
  },
});
