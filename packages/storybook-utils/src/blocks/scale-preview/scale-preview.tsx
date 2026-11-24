import type { CSSProperties } from "react";
import { css } from "../../../styled-system/css";

export type ScaleKind = "width" | "radius" | "border" | "opacity" | "blur" | "shadow" | "gradient";

const trackStyle = css({ display: "block", width: "64", overflow: "hidden" });

const barStyle = css({
  display: "block",
  height: "4",
  minWidth: "0.5",
  borderRadius: "sm",
  backgroundColor: "blue.500",
});

const boxStyle = css({
  display: "block",
  width: "16",
  height: "16",
  borderColor: "gray.800",
  backgroundColor: "blue.100",
});

const patternStyle = css({
  display: "block",
  width: "16",
  height: "16",
  backgroundImage: "linear-gradient(135deg, #3b82f6 0 33%, #f59e0b 33% 66%, #10b981 66%)",
});

const previewStyles: Record<ScaleKind, (value: string) => { className: string; style: CSSProperties }> = {
  width: (value) => ({ className: barStyle, style: { width: value } }),
  radius: (value) => ({ className: boxStyle, style: { borderRadius: value, borderWidth: 2, borderStyle: "solid" } }),
  border: (value) => ({ className: boxStyle, style: { borderWidth: value, borderStyle: "solid" } }),
  opacity: (value) => ({ className: patternStyle, style: { opacity: value } }),
  blur: (value) => ({ className: patternStyle, style: { filter: `blur(${value})` } }),
  shadow: (value) => ({ className: boxStyle, style: { boxShadow: value, backgroundColor: "#fff" } }),
  gradient: (value) => ({ className: boxStyle, style: { backgroundImage: value } }),
};

export type ScalePreviewProps = {
  kind: ScaleKind;
  value: string;
  ratio?: number;
};

export const ScalePreview = ({ kind, value, ratio }: ScalePreviewProps) => {
  const { className, style } = previewStyles[kind](
    kind === "width" && ratio !== undefined ? `${Math.min(Math.max(ratio, 0), 1) * 100}%` : value,
  );
  const preview = <span aria-hidden="true" className={className} style={style} />;
  return kind === "width" ? <span className={trackStyle}>{preview}</span> : preview;
};
