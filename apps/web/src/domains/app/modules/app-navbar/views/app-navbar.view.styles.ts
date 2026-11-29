import { css } from "@eis/dds-core/css";

export const appNavbarViewStyles = {
  logo: css({
    _highContrast: {
      forcedColorAdjust: "none",
      bg: "bg.main",
      padding: "1",
      borderRadius: "sm",
      boxSizing: "content-box",
    },
  }),
};
