import { defineSlotRecipe } from "@pandacss/dev";

export const cardFile = defineSlotRecipe({
  className: "card-file",
  description: "File card with a name, a meta row and a download or link cue, in md and lg sizes",
  jsx: ["CardFile"],
  slots: ["root", "content", "text", "name", "cue"],
  base: {
    root: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      width: "100%",
      minWidth: "container.2xs",
      boxSizing: "border-box",
      padding: "6",
      borderRadius: "md",
      bg: "bg.surface",
      color: "fg.main",
      textDecoration: "none",
      outline: "none",
      transitionProperty: "background-color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
    },
    content: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      gap: "4",
      minWidth: "0",
    },
    text: {
      display: "flex",
      flexDirection: "column",
      flexGrow: "1",
      gap: "2.5",
      minWidth: "0",
    },
    name: {
      overflowWrap: "break-word",
      textWrap: "wrap",
    },
    cue: {},
  },
  variants: {
    size: {
      md: {
        root: { justifyContent: "center" },
      },
      lg: {
        root: { paddingTop: "20" },
        cue: {
          position: "absolute",
          top: "6",
          left: "component.default.padding-x",
        },
      },
    },
    interactive: {
      true: {
        root: {
          cursor: "pointer",
          _hover: { bg: "bg.surface-highlight" },
          _focusVisible: {
            outlineStyle: "solid",
            outlineWidth: "2",
            outlineColor: "accessibility.focus-ring",
            outlineOffset: "0.5",
          },
        },
      },
    },
  },
  defaultVariants: { size: "md" },
  staticCss: [{ interactive: ["*"] }],
});
