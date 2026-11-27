import { cx } from "@eis/dds-core/css";
import { richText } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextInlineProps } from "./rich-text.types";

export const RichTextUnderline = createComponent<RichTextInlineProps>()({
  element: "u",
  polymorphic: false,
  Render: (Component, { className, ...props }) => (
    <Component className={cx(richText().underline, className)} {...props} />
  ),
});

RichTextUnderline.displayName = "RichText.Underline";
