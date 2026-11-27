import { css } from "@eis/dds-core/css";

export const blockAttachmentsViewStyles = {
  title: css({ maxWidth: "container.4xl", textWrap: "wrap" }),
  lead: css({ maxWidth: "container.3xl" }),
  list: css({ display: "flex", flexDirection: "column", alignItems: "center", gap: "8" }),
  grid: css({
    display: "flex",
    flexDirection: "column",
    gap: "4",
    alignSelf: "stretch",
    xs: {
      display: "grid",
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
      gridTemplateRows: "repeat(var(--block-attachments-rows), auto)",
      gridAutoFlow: "column",
      columnGap: "8",
      rowGap: "4",
    },
  }),
  collapsed: css({ display: "none", xs: { display: "flex" } }),
  showAll: css({ xs: { display: "none" } }),
};
