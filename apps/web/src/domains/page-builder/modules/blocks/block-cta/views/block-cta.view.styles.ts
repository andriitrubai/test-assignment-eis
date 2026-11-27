import { css } from "@eis/dds-core/css";

export const blockCtaViewStyles = {
  card: css({
    display: "flex",
    flexDirection: { base: "column", lg: "row" },
    alignItems: { base: "stretch", lg: "center" },
    gap: { base: "6", lg: "layout.stack-gap.md" },
    paddingBlock: "component.card-extended.padding-y",
    paddingInline: "component.card-extended.padding-x",
    background: "bg.surface",
    color: "fg.main",
    borderRadius: "lg",
  }),
  heading: css({
    flexGrow: { base: "0", lg: "1" },
    flexBasis: { base: "auto", lg: "1/2" },
    minWidth: "0",
    maxWidth: "container.3xl",
    paddingInlineEnd: { base: "0", lg: "8" },
  }),
  title: css({
    textWrap: "wrap",
  }),
  body: css({
    display: "flex",
    flexDirection: "column",
    flexGrow: { base: "0", lg: "1" },
    flexBasis: { base: "auto", lg: "1/2" },
    minWidth: "0",
    gap: { base: "8", lg: "6" },
  }),
  buttons: css({
    rowGap: "3",
  }),
};
