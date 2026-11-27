import { css, cva } from "@eis/dds-core/css";

export const blockListImageViewStyles = {
  root: css({
    bg: "bg.main",
  }),
  layout: css({
    display: "flex",
    flexDirection: "column",
    gap: { base: "12", xs: "16" },
  }),
  heading: css({
    display: "flex",
    flexDirection: "column",
    gap: { base: "6", lg: "8" },
  }),
  title: css({
    maxWidth: "container.4xl",
  }),
  paragraphs: css({
    gap: "layout.stack-gap.md",
  }),
  body: css({
    position: "relative",
  }),
  content: css({
    position: "relative",
    rowGap: { base: "12", xs: "layout.section-padding-y.md" },
    columnGap: "layout.stack-gap.md",
  }),
  media: cva({
    base: {
      borderRadius: "md",
    },
    variants: {
      direction: {
        ltr: {},
        rtl: { order: { lg: "-1" } },
      },
    },
  }),
};
