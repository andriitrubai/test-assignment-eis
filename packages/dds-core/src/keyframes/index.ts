import { defineKeyframes } from "@pandacss/dev";

export const keyframes = defineKeyframes({
  "panel-in": {
    from: { opacity: "0", transform: "translateY(-8px)" },
    to: { opacity: "1", transform: "translateY(0)" },
  },
  "panel-out": {
    from: { opacity: "1", transform: "translateY(0)" },
    to: { opacity: "0", transform: "translateY(-8px)" },
  },
  "fade-in": {
    from: { opacity: "0" },
    to: { opacity: "1" },
  },
  "fade-out": {
    from: { opacity: "1" },
    to: { opacity: "0" },
  },
  "sheet-in": {
    from: { transform: "translateY(100%)" },
    to: { transform: "translateY(0)" },
  },
  "sheet-out": {
    from: { transform: "translateY(0)" },
    to: { transform: "translateY(100%)" },
  },
});
