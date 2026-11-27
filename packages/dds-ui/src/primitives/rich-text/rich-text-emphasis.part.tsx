import { cx } from "@eis/dds-core/css";
import { richText } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextInlineProps } from "./rich-text.types";

export const RichTextEmphasis = createComponent<RichTextInlineProps>()({
  element: "em",
  polymorphic: false,
  Render: (Component, { className, ...props }) => (
    <Component className={cx(richText().emphasis, className)} {...props} />
  ),
});

RichTextEmphasis.displayName = "RichText.Emphasis";
