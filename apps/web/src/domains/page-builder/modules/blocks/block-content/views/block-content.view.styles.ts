import { css } from "@eis/dds-core/css";

export const blockContentViewStyles = {
  section: css({
    paddingTop: { base: "layout.section-padding-y.lg", lg: "layout.section-padding-y.md" },
  }),
  layout: css({
    display: "flex",
    flexDirection: { base: "column", lg: "row" },
    gap: "12",
  }),
  main: css({
    display: "flex",
    flexDirection: "column",
    flex: "1",
    minWidth: "0",
    "& > * + *": { marginTop: "8" },
    "& > h2 + [data-kind=rich]": { marginTop: { base: "4", lg: "6" } },
    "& > h2 + [data-kind=rich]:has(> * > [data-rich-text-list]:first-child)": { marginTop: "8" },
    "& > [data-kind=alert] + [data-kind=accordion]": { marginTop: { base: "8", lg: "12" } },
  }),
  title: css({ textWrap: "wrap" }),
  rich: css({
    "[data-sidebar] &": { maxWidth: "container.3xl", "& [data-rich-text-list]": { maxWidth: "container.lg" } },
    "& [data-rich-text-list]": { textStyle: "text.xl" },
    "& [data-rich-text-marker]": { textStyle: "text.lg" },
  }),
  panel: css({ "[data-sidebar] &": { maxWidth: "container.2xl" } }),
  sidebar: css({
    order: { base: "-1", lg: "0" },
    alignSelf: { lg: "flex-start" },
    display: "flex",
    flexDirection: "column",
    gap: "12",
    flexShrink: "0",
    width: { lg: "container.sm" },
    padding: { base: "component.card-extended.padding-x", lg: "6" },
    borderRadius: "md",
    bg: "bg.surface-highlight",
  }),
  buttonWrap: css({
    display: "flex",
    flexDirection: "column",
    gap: "2",
  }),
  button: css({ width: "[100%]" }),
};
