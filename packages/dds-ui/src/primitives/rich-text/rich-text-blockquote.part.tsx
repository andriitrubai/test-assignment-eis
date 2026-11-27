import { cx } from "@eis/dds-core/css";
import { richText } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextBlockquoteProps } from "./rich-text.types";

export const RichTextBlockquote = createComponent<RichTextBlockquoteProps>()({
  element: "blockquote",
  polymorphic: false,
  Render: (Component, { className, ...props }) => (
    <Component className={cx(richText().blockquote, className)} {...props} />
  ),
});

RichTextBlockquote.displayName = "RichText.Blockquote";
