import type { ReactNode } from "react";
import type { VideoPlayerVariantProps } from "@eis/dds-core/recipes";

export type VideoPlayerProps = Pick<VideoPlayerVariantProps, "mobile"> & {
  image?: ReactNode;
  playLabel: string;
  children?: never;
};
