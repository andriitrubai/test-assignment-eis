import { css } from "@eis/dds-core/css";

export const appShellViewStyles = {
  root: css({
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gridTemplateRows: "auto 1fr auto",
    minHeight: "[100dvh]",
  }),
  navbar: css({
    position: "sticky",
    top: "0",
    zIndex: 1,
  }),
  main: css({
    isolation: "isolate",
    outline: "none",
  }),
};
