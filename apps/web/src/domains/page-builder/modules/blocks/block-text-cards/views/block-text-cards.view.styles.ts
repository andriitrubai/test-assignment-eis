import { css } from "@eis/dds-core/css";

export const blockTextCardsViewStyles = {
  root: css({ backgroundColor: "bg.main" }),
  heading: css({ paddingInlineEnd: { base: "0", xs: "8" } }),
  title: css({ maxWidth: "container.4xl" }),
  lead: css({ maxWidth: "container.2xl" }),
  buttons: css({ paddingBlockStart: "2" }),
  content: css({ paddingBlockStart: { base: "0", xs: "2" } }),
};
