import { css } from "@eis/dds-core/css";

export const blockHeroServiceViewStyles = {
  section: css({
    overflowX: "clip",
    overflowY: "visible",
  }),
  layout: css({
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: { base: "8", lg: "12" },
  }),
  main: css({
    position: "relative",
    alignSelf: "stretch",
  }),
  text: css({
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: "10",
  }),
  content: css({
    display: "flex",
    flexDirection: "column",
    gap: "6",
    maxWidth: "container.4xl",
  }),
  tags: css({
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "2",
  }),
  title: css({
    textWrap: "wrap",
  }),
  lead: css({
    maxWidth: "[693px]",
  }),
  pattern: css({
    position: "absolute",
    top: "0",
    right: "0",
    width: { base: "[377px]", lg: "[389px]" },
    height: "[160px]",
    pointerEvents: "none",
  }),
  boulderPrimary: css({
    position: "absolute",
    top: "[-21px]",
    left: "[294px]",
    width: "[240px]",
    height: "[147px]",
    fill: "boulder.primary",
    overflow: "visible",
    filter: "[blur({blurs.lg})]",
    _highContrast: { display: "none" },
  }),
  boulderSecondary: css({
    display: { base: "none", lg: "block" },
    position: "absolute",
    top: "[97px]",
    left: "[31px]",
    width: "24",
    height: "14",
    fill: "boulder.secondary",
    overflow: "visible",
    filter: "[blur(16px)]",
    _highContrast: { display: "none" },
  }),
};
