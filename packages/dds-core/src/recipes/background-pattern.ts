import { defineSlotRecipe } from "@pandacss/dev";

const mobile = {
  slotEnd: { display: "none" },
  slotStart: { alignItems: "flex-start" },
  flex: { paddingInline: "4" },
};

const desktop = {
  slotEnd: { display: "flex" },
  slotStart: { alignItems: "center" },
  flex: { paddingInline: "18" },
};

export const backgroundPattern = defineSlotRecipe({
  className: "background-pattern",
  description: "Decorative layer of blurred boulders behind a section, filling its positioned parent",
  jsx: ["BackgroundPattern"],
  slots: ["root", "flex", "slotStart", "slotEnd", "boulderStart", "boulderEnd"],
  base: {
    root: {
      position: "absolute",
      inset: "0",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      paddingInline: "8",
      pointerEvents: "none",
      _highContrast: { display: "none" },
    },
    flex: {
      display: "flex",
      flexGrow: "1",
      flexWrap: "wrap",
      justifyContent: "center",
      columnGap: "36",
      rowGap: "56",
      width: "100%",
      maxWidth: "container.7xl",
    },
    slotStart: {
      display: "flex",
      flexDirection: "column",
      flex: "1",
      minWidth: "container.2xs",
      maxHeight: "[700px]",
    },
    slotEnd: {
      flexDirection: "column",
      flex: "1",
      justifyContent: "flex-end",
      alignItems: "flex-end",
      minWidth: "container.2xs",
      maxHeight: "[700px]",
    },
    boulderStart: {
      flexShrink: "0",
      overflow: "visible",
      filter: "blur({blurs.lg})",
    },
    boulderEnd: {
      flexShrink: "0",
      overflow: "visible",
      filter: "blur({blurs.lg})",
    },
  },
  variants: {
    pattern: {
      "3": {
        boulderStart: { fill: "boulder.secondary" },
        boulderEnd: { fill: "boulder.primary" },
      },
    },
    layout: {
      auto: {
        slotEnd: { display: { base: "none", xs: "flex" } },
        slotStart: { alignItems: { base: "flex-start", xs: "center" } },
        flex: { paddingInline: { base: "4", xs: "18" } },
      },
      mobile,
      desktop,
    },
  },
  defaultVariants: { pattern: "3", layout: "auto" },
  staticCss: [{ layout: ["*"] }],
});
