import { defineSlotRecipe } from "@pandacss/dev";

export const richText = defineSlotRecipe({
  className: "rich-text",
  description:
    "Rich content from the CMS: paragraphs, headings, lists, blockquotes, inline formatting and links. The preset is the text style of the body; spacing follows the DDS Text rich page.",
  jsx: [
    "RichText.Root",
    "RichText.Paragraph",
    "RichText.Heading",
    "RichText.List",
    "RichText.ListItem",
    "RichText.Blockquote",
    "RichText.Strong",
    "RichText.Emphasis",
    "RichText.Underline",
    "RichText.Strike",
    "RichText.Link",
  ],
  slots: [
    "root",
    "paragraph",
    "heading",
    "list",
    "listItem",
    "marker",
    "listItemContent",
    "blockquote",
    "strong",
    "emphasis",
    "underline",
    "strike",
    "link",
    "linkIcon",
  ],
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: "6",
      minWidth: "0",
    },
    paragraph: {
      margin: "0",
    },
    heading: {
      color: "fg.main",
    },
    list: {
      display: "flex",
      flexDirection: "column",
      gap: "[1em]",
      margin: "0",
      padding: "0",
      listStyle: "none",
      counterReset: "rich-text-list",
    },
    listItem: {
      display: "flex",
      flexDirection: "row",
      gap: "2",
      counterIncrement: "rich-text-list",
    },
    marker: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "0",
      minWidth: "6",
      height: "[1lh]",
      _before: {
        content: '""',
        boxSize: "2",
        borderRadius: "full",
        bg: "currentColor",
      },
      "[data-ordered] > * > &": {
        justifyContent: "flex-start",
        minWidth: "[1.75em]",
        _before: {
          content: 'counter(rich-text-list, decimal-leading-zero) "."',
          boxSize: "auto",
          borderRadius: "none",
          bg: "transparent",
        },
      },
    },
    listItemContent: {
      display: "flex",
      flexDirection: "column",
      gap: "0.5",
      flex: "1",
      minWidth: "0",
    },
    blockquote: {
      position: "relative",
      margin: "0",
      paddingBlock: "2",
      paddingInlineStart: { base: "component.default.padding-x", xs: "6" },
      _before: {
        content: '""',
        position: "absolute",
        insetBlock: "2",
        insetInlineStart: "0",
        width: "0.5",
        bg: "border.main",
      },
    },
    strong: {
      fontWeight: "bold",
    },
    emphasis: {
      fontStyle: "italic",
    },
    underline: {
      textDecoration: "underline",
    },
    strike: {
      textDecoration: "line-through",
    },
    link: {
      color: "fg.main",
      textDecoration: "underline",
      textDecorationThickness: "[0.08em]",
      textUnderlineOffset: "[0.15em]",
      paddingBlock: "[calc((1lh - 1.167em) / 2)]",
      boxDecorationBreak: "clone",
      cursor: "pointer",
      borderRadius: "xs",
      outline: "none",
      transitionProperty: "color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      _hover: { color: "ui.brand.main", textDecoration: "none" },
      _active: { color: "ui.brand.main-pressed", textDecoration: "none" },
      _focusVisible: { boxShadow: "focus" },
    },
    linkIcon: {
      display: "inline-flex",
      verticalAlign: "middle",
      marginInlineStart: "0.5",
    },
  },
  variants: {
    preset: {
      xl: {
        root: {
          textStyle: "text.xl",
          "&[data-rich-text-lists=group] [data-ordered] > * > [data-rich-text-marker]": { minWidth: "8" },
        },
      },
      lg: {
        root: {
          textStyle: "text.lg",
          "&[data-rich-text-lists=group] [data-ordered] > * > [data-rich-text-marker]": { minWidth: "8" },
        },
      },
      base: {
        root: {
          textStyle: "text.base",
          "&[data-rich-text-lists=group] [data-ordered] > * > [data-rich-text-marker]": { minWidth: "7" },
        },
      },
      sm: {
        root: {
          textStyle: "text.sm",
          gap: "4",
          "&[data-rich-text-lists=group] [data-ordered] > * > [data-rich-text-marker]": { minWidth: "7" },
        },
      },
    },
    color: {
      main: { root: { color: "fg.main" } },
      muted: { root: { color: "fg.muted" } },
    },
    lists: {
      default: {},
      group: {
        root: {
          "& [data-rich-text-list]": { gap: "4.5" },
          "& [data-rich-text-marker]": { color: "fg.main" },
          "& [data-ordered] > * > [data-rich-text-marker]": {
            justifyContent: "flex-end",
            minWidth: "8",
          },
        },
      },
    },
    level: {
      2: {
        heading: {
          marginTop: { base: "6", xs: "8" },
          "&:first-child": { marginTop: "0" },
          "[data-rich-text-heading] + &": { marginTop: "0" },
        },
      },
      3: {
        heading: {
          marginTop: { base: "4", xs: "6" },
          "&:first-child": { marginTop: "0" },
          "[data-rich-text-heading] + &": { marginTop: "0" },
        },
      },
      4: {
        heading: {
          marginTop: { base: "3", xs: "4" },
          "&:first-child": { marginTop: "0" },
          "[data-rich-text-heading] + &": { marginTop: "0" },
        },
      },
    },
  },
  defaultVariants: { preset: "base", color: "main", level: 2, lists: "default" },
});
