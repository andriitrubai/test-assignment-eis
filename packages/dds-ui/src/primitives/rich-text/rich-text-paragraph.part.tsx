import { cx } from "@eis/dds-core/css";
import { richText } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextParagraphProps } from "./rich-text.types";

export const RichTextParagraph = createComponent<RichTextParagraphProps>()({
  element: "p",
  polymorphic: false,
  Render: (Component, { className, ...props }) => (
    <Component className={cx(richText().paragraph, className)} {...props} />
  ),
});

RichTextParagraph.displayName = "RichText.Paragraph";
