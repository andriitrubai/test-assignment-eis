import { css } from "@eis/dds-core/css";

export const blockHeroWithNumbersViewStyles = {
  hero: css({
    marginTop: { lg: "16" },
    paddingTop: { base: "20", lg: "layout.section-padding-y.sm" },
    paddingBottom: { base: "20", lg: "layout.section-padding-y.sm" },
    overflow: "clip",
  }),
  row: css({
    display: "flex",
    flexDirection: { base: "column", lg: "row" },
    justifyContent: "center",
    alignItems: "stretch",
    gap: { base: "4", lg: "0" },
  }),
  card: css({
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    gap: { base: "8", lg: "12" },
    flex: { lg: "1" },
    minWidth: "0",
    maxWidth: { lg: "layout.content-max-width.extended" },
    paddingInline: "component.card-extended.padding-x",
    paddingBlock: "component.card-extended.padding-y-sm",
    bg: "bg.surface",
    borderRadius: "lg",
    overflow: "clip",
  }),
  glow: css({
    position: "absolute",
    top: "[-179px]",
    left: "[calc(100% - 271px)]",
    width: "[736px]",
    height: "[507px]",
    borderRadius: "full",
    bg: "boulder.secondary",
    filter: "[blur({blurs.lg})]",
    pointerEvents: "none",
    _highContrast: { display: "none" },
  }),
  text: css({
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: "6",
  }),
  title: css({
    textWrap: "wrap",
  }),
  lead: css({
    maxWidth: "container.3xl",
  }),
  buttons: css({
    position: "relative",
    rowGap: "3",
  }),
  media: css({
    display: { lg: "flex" },
    flexDirection: { lg: "column" },
    flexShrink: "0",
    width: { base: "[100%]", lg: "[558px]" },
    bg: { base: "bg.main", lg: "ds.transparent" },
  }),
  image: css({
    position: "relative",
    flexGrow: { lg: "1" },
    aspectRatio: "3-2",
    borderRadius: "lg",
    overflow: "clip",
  }),
  photo: css({
    objectFit: "cover",
  }),
  numbers: css({
    paddingTop: { base: "layout.section-padding-y.lg", lg: "layout.section-padding-y.md" },
    paddingBottom: "layout.section-padding-y.md",
  }),
  facts: css({
    display: "flex",
    flexDirection: { base: "column", lg: "row" },
    gap: "8",
    margin: "0",
    padding: "0",
    listStyle: "none",
  }),
  fact: css({
    display: "flex",
    flexDirection: "column",
    gap: "2",
    flex: { lg: "1" },
    minWidth: "0",
    "&:not(:first-child)": { minHeight: { base: "28", lg: "auto" } },
  }),
  value: css({
    textStyle: "display.md",
    color: "fg.main",
    margin: "0",
  }),
  separatorHorizontal: css({
    display: { base: "flex", lg: "none" },
  }),
  separatorVertical: css({
    display: { base: "none", lg: "flex" },
  }),
};
