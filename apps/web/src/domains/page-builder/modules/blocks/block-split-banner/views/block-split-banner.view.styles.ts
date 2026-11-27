import { css } from "@eis/dds-core/css";

export const blockSplitBannerViewStyles = {
  layout: css({
    display: "flex",
    flexDirection: { base: "column", lg: "row" },
    borderRadius: "lg",
    overflow: "clip",
  }),
  layoutReversed: css({
    flexDirection: { lg: "row-reverse" },
  }),
  mediaOverlap: css({
    marginInlineStart: { lg: "-8" },
  }),
  mediaOverlapReversed: css({
    marginInlineEnd: { lg: "-8" },
  }),
  card: css({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: { base: "8", lg: "layout.stack-gap.md" },
    position: "relative",
    zIndex: "1",
    flexGrow: { base: "0", lg: "1" },
    flexShrink: "0",
    flexBasis: { base: "auto", lg: "1/2" },
    minWidth: "0",
    paddingBlock: "component.card-extended.padding-y",
    paddingInline: "component.card-extended.padding-x",
    background: "bg.surface",
    color: "fg.main",
    borderRadius: "lg",
    overflow: "clip",
  }),
  text: css({
    display: "flex",
    flexDirection: "column",
    gap: "6",
  }),
  title: css({
    textWrap: "wrap",
  }),
  buttons: css({
    rowGap: "3",
  }),
  media: css({
    position: "relative",
    flexGrow: { base: "0", lg: "1" },
    flexShrink: "0",
    flexBasis: { base: "auto", lg: "1/2" },
    minWidth: "0",
    marginBlockStart: { base: "-8", lg: "0" },
    aspectRatio: { base: "16 / 9", lg: "auto" },
    background: "ui.inverted-alpha.main",
  }),
  image: css({
    objectFit: "cover",
  }),
};
