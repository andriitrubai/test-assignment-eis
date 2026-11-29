import { defineSlotRecipe } from "@pandacss/dev";

const horizontal = {
  root: {
    display: "grid",
    gridTemplateColumns: "[minmax(0, 1fr) {spacing.6} minmax(0, 1fr)]",
    minHeight: "[196px]",
  },
  image: { gridColumn: "2 / 4", gridRow: "1", minHeight: "[204px]", aspectRatio: "auto", marginBlockEnd: "0" },
  content: { gridColumn: "1 / 3", gridRow: "1", justifyContent: "space-between", gap: "0" },
  text: { paddingTop: "3" },
} as const;

const vertical = {
  root: { display: "flex", flexDirection: "column", minHeight: "[196px]" },
  image: { minHeight: "0", aspectRatio: "[343 / 204]", marginBlockEnd: "-6" },
  content: { flex: "1 1 auto", justifyContent: "flex-start", gap: "4" },
  text: { paddingTop: "0" },
} as const;

export const cardHorizontal = defineSlotRecipe({
  className: "card-horizontal",
  description: "Card with an image, an action cue, a headline and a description, laid out in a row or a column",
  jsx: ["CardHorizontal"],
  slots: ["root", "image", "content", "text", "headline", "description", "link"],
  base: {
    root: {
      position: "relative",
      display: "flex",
      borderRadius: "md",
      overflow: "hidden",
      color: "fg.main",
      textDecoration: "none",
      outline: "none",
    },
    image: {
      display: "flex",
      overflow: "hidden",
      contain: "size",
      bg: "ui.neutral-subtle-alpha.main",
      "& img": { width: "[100%]", height: "[100%]", objectFit: "cover" },
    },
    content: {
      display: "flex",
      flexDirection: "column",
      paddingBlock: "6",
      paddingInline: "component.default.padding-x",
      borderRadius: "md",
      bg: "bg.surface",
      transitionProperty: "background-color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
    },
    text: {
      display: "flex",
      flexDirection: "column",
      gap: "3",
    },
    headline: {
      whiteSpace: "pre-line",
      textWrap: "wrap",
    },
    description: {
      whiteSpace: "pre-line",
    },
    link: {
      color: "inherit",
      textDecoration: "none",
      outline: "none",
      _after: { content: '""', position: "absolute", inset: "0", zIndex: 1 },
    },
  },
  variants: {
    layout: {
      horizontal,
      vertical,
      responsive: {
        root: { ...vertical.root, lg: horizontal.root },
        image: { ...vertical.image, lg: horizontal.image },
        content: { ...vertical.content, lg: horizontal.content },
        text: { ...vertical.text, lg: horizontal.text },
      },
    },
    interactive: {
      true: {
        root: {
          cursor: "pointer",
          "&:has(:focus-visible)": {
            outlineStyle: "solid",
            outlineWidth: "2",
            outlineColor: "accessibility.focus-ring",
            outlineOffset: "0.5",
          },
        },
        content: {
          "[data-hovered] > &": { bg: "bg.surface-highlight" },
        },
      },
    },
  },
  defaultVariants: { layout: "horizontal" },
  staticCss: [{ interactive: ["*"] }],
});
