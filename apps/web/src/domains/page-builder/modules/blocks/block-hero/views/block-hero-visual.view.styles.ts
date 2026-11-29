import { css } from "@eis/dds-core/css";

export const blockHeroVisualViewStyles = {
  root: css({
    position: "relative",
    flex: { base: "none", lg: "1" },
    width: "[100%]",
    minWidth: "0",
    height: { base: "[415.38px]", lg: "[588px]" },
    overflow: "none",
  }),
  blobs: css({
    position: "absolute",
    top: "0",
    height: "[100%]",
    overflow: "visible",
    pointerEvents: "none",
    _highContrast: { display: "none" },
  }),
  blobsDesktop: css({
    display: { base: "none", lg: "block" },
    left: "0",
    width: "[100%]",
  }),
  blobsMobile: css({
    display: { base: "block", lg: "none" },
    left: "[calc(50% - 180.5px)]",
    width: "[361px]",
  }),
  primary: css({ fill: "boulder.primary" }),
  strong: css({ fill: "boulder.strong" }),
  secondary: css({ fill: "boulder.secondary" }),
  mask: css({
    position: "absolute",
    left: { base: "[calc(50% - 264.86px)]", lg: "0" },
    top: { base: "[-6.28px]", lg: "[-165.71px]" },
    width: { base: "[531px]", lg: "[1162px]" },
    height: { base: "[428px]", lg: "[808px]" },
    bg: "ui.neutral-subtle-alpha.main",
    clipPath: {
      base: "path('M398.957 426.841L93.1051 382.038C54.3984 376.368 21.9918 349.648 8.81834 312.545L6.18548 305.128C-3.07583 279.043 -1.90015 250.325 9.46341 225.05L65.7104 99.9431C77.95 72.7195 100.928 51.8796 129.069 42.4787L239.958 5.43564C282.679 -8.83514 329.62 5.61604 357.047 41.482L508.739 239.862C536.2 275.772 538.097 325.307 513.473 363.364L503.127 379.354C480.521 414.291 439.851 432.831 398.957 426.841Z')",
      lg: "path('M949.343 78.84C924.439 53.8446 894.876 34.0166 862.343 20.4889C829.81 6.96111 794.935 -0.00114988 759.72 3.58131e-06H402.228C367.007 -0.00576371 332.138 6.9542 299.599 20.482C267.063 34.0097 237.502 53.8406 212.605 78.84L78.5401 213.395C28.2517 263.87 0 332.328 0 403.71C0 475.092 28.2517 543.549 78.5401 594.025L212.605 728.628C262.902 779.086 331.112 807.432 402.228 807.421H893.827C964.943 807.421 1033.15 779.069 1083.44 728.605C1133.73 678.135 1161.99 609.689 1162 538.313V403.531C1161.98 332.149 1133.73 263.697 1083.45 213.216L949.343 78.84Z')",
    },
  }),
  image: css({
    objectFit: "cover",
  }),
};
