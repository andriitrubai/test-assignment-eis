import { cx } from "@eis/dds-core/css";
import { aspectRatio } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { AspectRatioRootProps } from "./aspect-ratio.types";

export const AspectRatioRoot = createComponent<AspectRatioRootProps>()({
  element: "div",
  Render: (Component, { ratio, portrait, className, ...props }) => (
    <Component className={cx(aspectRatio({ ratio, portrait }), className)} {...props} />
  ),
});

AspectRatioRoot.displayName = "AspectRatio";
