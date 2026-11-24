import { cva } from "../../../styled-system/css";

const swatch = cva({
  base: {
    position: "relative",
    display: "inline-block",
    flexShrink: 0,
    overflow: "hidden",
    borderRadius: "md",
    borderWidth: "1px",
    borderColor: "gray.200",
    backgroundColor: "white",
    backgroundImage: "conic-gradient(#e4e4e7 25%, #fff 0 50%, #e4e4e7 0 75%, #fff 0)",
    backgroundSize: "12px 12px",
  },
  variants: {
    size: {
      sm: { width: "6", height: "6" },
      md: { width: "10", height: "10" },
      lg: { width: "full", height: "16" },
    },
  },
  defaultVariants: { size: "md" },
});

export type SwatchProps = {
  color: string;
  size?: "sm" | "md" | "lg";
  label?: string;
};

export const Swatch = ({ color, size, label }: SwatchProps) => (
  <span className={swatch({ size })} title={label}>
    <span aria-hidden="true" style={{ position: "absolute", inset: 0, background: color }} />
  </span>
);
