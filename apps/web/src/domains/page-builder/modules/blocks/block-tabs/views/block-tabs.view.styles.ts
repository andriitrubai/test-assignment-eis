import { css } from "@eis/dds-core/css";

export const blockTabsViewStyles = {
  title: css({ maxWidth: "container.4xl", textWrap: "wrap" }),
  lead: css({ maxWidth: "container.3xl" }),
  text: css({ maxWidth: "container.lg" }),
  tabs: css({ display: "flex", flexDirection: "column", alignItems: "center", gap: { base: "8", lg: "12" } }),
  list: css({
    alignSelf: { base: "flex-start", lg: "center" },
    marginInline: { lg: "-1.5" },
    rowGap: { lg: "[calc({spacing.2.5} + {spacing.3})]" },
  }),
  panel: css({ alignSelf: "stretch" }),
  group: css({ display: "flex", flexDirection: "column", gap: "8" }),
  groupTitle: css({ textWrap: "wrap" }),
  content: css({ display: "flex", flexDirection: "column", gap: "4" }),
  grid: css({
    display: "grid",
    gridTemplateColumns: { base: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
    gap: "4",
  }),
  card: css({
    display: "flex",
    flexDirection: "column",
    gap: "8",
    padding: { base: "6", lg: "9" },
    bg: "bg.surface",
    borderRadius: "md",
  }),
  cardContent: css({
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "6",
    maxWidth: "container.md",
  }),
  cardText: css({ display: "flex", flexDirection: "column", gap: "4" }),
  cardTitle: css({ textWrap: "wrap" }),
  image: css({ objectFit: "cover" }),
  linkIcon: css({ boxSize: { base: "4", lg: "4.5" } }),
  section: css({ display: "flex", flexDirection: "column", gap: "5", paddingBlock: "9" }),
  files: css({ display: "flex", flexDirection: "column", gap: "4" }),
  links: css({ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "4" }),
};
