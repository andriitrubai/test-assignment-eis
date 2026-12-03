import { css } from "@eis/dds-core/css";

export const blockHeroViewStyles = {
  root: css({
    bg: "bg.main",
    overflowX: "clip",
    overflowY: "visible",
  }),
  layout: css({
    display: "flex",
    flexDirection: { base: "column", lg: "row" },
    alignItems: { base: "stretch", lg: "center" },
    gap: { base: "12", lg: "14" },
  }),
  content: css({
    position: "relative",
    zIndex: "1",
    display: "flex",
    flexDirection: "column",
    flex: { base: "none", lg: "1" },
    minWidth: "0",
  }),
  text: css({
    display: "flex",
    flexDirection: "column",
    gap: "6",
    paddingBottom: "8",
  }),
  lead: css({
    maxWidth: "container.xl",
  }),
  title: css({
    textWrap: "wrap",
  }),
  dot: css({
    color: "fg.highlight",
  }),
  search: css({
    display: "flex",
    flexDirection: "column",
    gap: { base: "3", lg: "3.5" },
    paddingTop: { base: "6", lg: "0" },
  }),
  field: css({
    display: "flex",
    flexDirection: "column",
    gap: "3",
  }),
  topics: css({
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "2",
  }),
  topic: css({
    cursor: "pointer",
    _focusVisible: { outlineWidth: "2", outlineStyle: "solid", outlineColor: "ui.brand.main", outlineOffset: "0.5" },
  }),
};
