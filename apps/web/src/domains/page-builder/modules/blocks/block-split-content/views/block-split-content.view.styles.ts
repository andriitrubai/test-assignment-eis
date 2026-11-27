import { css } from "@eis/dds-core/css";

export const blockSplitContentViewStyles = {
  layout: css({
    display: "grid",
    gridTemplateColumns: { base: "1fr", lg: "[606fr 578fr]" },
    alignItems: "start",
    rowGap: "8",
    columnGap: "12",
  }),
  title: css({
    minWidth: "0",
    textWrap: "wrap",
  }),
  content: css({
    minWidth: "0",
  }),
};
