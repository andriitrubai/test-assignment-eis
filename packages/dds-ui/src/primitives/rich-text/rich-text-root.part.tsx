import { cx } from "@eis/dds-core/css";
import { richText } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextRootProps } from "./rich-text.types";

export const RichTextRoot = createComponent<RichTextRootProps>()({
  element: "div",
  Render: (Component, { preset, color, className, ...props }) => (
    <Component className={cx(richText({ preset, color }).root, className)} {...props} />
  ),
});

RichTextRoot.displayName = "RichText.Root";
