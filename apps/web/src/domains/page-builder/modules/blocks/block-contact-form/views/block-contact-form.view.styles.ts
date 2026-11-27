import { css } from "@eis/dds-core/css";

export const blockContactFormViewStyles = {
  title: css({ maxWidth: "container.4xl", textWrap: "wrap" }),
  lead: css({ maxWidth: "container.3xl" }),
  layout: css({
    display: "grid",
    gridTemplateColumns: { base: "1fr", lg: "2fr 3fr" },
    alignItems: "start",
    gap: { base: "layout.stack-gap.xs", lg: "8" },
  }),
  items: css({
    display: "flex",
    flexDirection: "column",
    gap: { base: "layout.stack-gap.xs", lg: "8" },
    minWidth: "0",
  }),
  card: css({
    display: "flex",
    flexDirection: "column",
    minWidth: "0",
    padding: { base: "6", lg: "9" },
    background: "bg.surface",
    color: "fg.main",
    borderRadius: "md",
  }),
  itemContent: css({
    display: "flex",
    flexDirection: "column",
    gap: "6",
    maxWidth: { base: "none", lg: "container.sm" },
  }),
  itemText: css({
    display: "flex",
    flexDirection: "column",
    gap: { base: "2", lg: "4" },
  }),
  itemTitle: css({ textStyle: { base: "heading.sm", lg: "heading.lg" }, textWrap: "wrap" }),
  links: css({
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: "4",
    rowGap: "2",
  }),
  formCard: css({ gap: { base: "6", lg: "8" } }),
  formTitle: css({ textWrap: "wrap" }),
};
