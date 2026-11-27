import { cx } from "@eis/dds-core/css";
import { richText } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextInlineProps } from "./rich-text.types";

export const RichTextStrong = createComponent<RichTextInlineProps>()({
  element: "strong",
  polymorphic: false,
  Render: (Component, { className, ...props }) => <Component className={cx(richText().strong, className)} {...props} />,
});

RichTextStrong.displayName = "RichText.Strong";
