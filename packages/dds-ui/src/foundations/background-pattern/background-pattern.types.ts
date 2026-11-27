import type { BackgroundPatternVariant } from "@eis/dds-core/recipes";

export type BackgroundPatternRootProps = {
  pattern?: BackgroundPatternVariant["pattern"];
  mobile?: boolean;
};

export type BackgroundPatternBoulderProps = {
  shape: "tammispea" | "tollukivi";
};
