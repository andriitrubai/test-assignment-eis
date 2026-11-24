import { css } from "../../../styled-system/css";

export type TextProperty = "fontFamily" | "fontSize" | "fontWeight" | "lineHeight" | "letterSpacing";

const textStyle = css({ display: "block", color: "gray.900", whiteSpace: "nowrap" });

const lineHeightStyle = css({ display: "block", maxWidth: "48", color: "gray.900", backgroundColor: "blue.50" });

export type TextPreviewProps = {
  property: TextProperty;
  value: string;
  sample?: string;
};

export const TextPreview = ({ property, value, sample = "Aa Bb 123" }: TextPreviewProps) =>
  property === "lineHeight" ? (
    <span aria-hidden="true" className={lineHeightStyle} style={{ lineHeight: value }}>
      {sample} {sample} {sample}
    </span>
  ) : (
    <span aria-hidden="true" className={textStyle} style={{ [property]: value }}>
      {sample}
    </span>
  );
