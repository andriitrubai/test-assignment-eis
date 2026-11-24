import type { CSSProperties } from "react";
import { css } from "../../../styled-system/css";

const frameStyle = css({
  position: "relative",
  display: "block",
  width: "24",
  height: "16",
  overflow: "hidden",
  borderRadius: "md",
  backgroundImage: "linear-gradient(135deg, #3b82f6 0 33%, #f59e0b 33% 66%, #10b981 66%)",
});

const layerStyle = css({ position: "absolute", inset: "2", borderRadius: "sm", backgroundColor: "white/30" });

export type StylePreviewProps = {
  style: CSSProperties;
};

export const StylePreview = ({ style }: StylePreviewProps) => (
  <span aria-hidden="true" className={frameStyle}>
    <span className={layerStyle} style={style} />
  </span>
);
