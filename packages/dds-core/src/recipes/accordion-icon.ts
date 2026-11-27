import { defineSlotRecipe } from "@pandacss/dev";

export const accordionIcon = defineSlotRecipe({
  className: "accordion-icon",
  description: "Expand/Collapse icon: a plus that turns into a minus when the accordion item is open",
  jsx: ["Accordion.Icon"],
  slots: ["root", "horizontal", "vertical"],
  base: {
    root: {
      display: "inline-block",
      flexShrink: "0",
      boxSize: "6",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
    },
    horizontal: {
      vectorEffect: "non-scaling-stroke",
      transformOrigin: "center",
      transformBox: "view-box",
      transitionProperty: "transform",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      "[data-open] > &": { transform: "scaleX(0.875)" },
    },
    vertical: {
      vectorEffect: "non-scaling-stroke",
      transformOrigin: "center",
      transformBox: "view-box",
      transitionProperty: "transform, opacity",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      "[data-open] > &": { transform: "scaleY(0.125)", opacity: "0" },
    },
  },
});
