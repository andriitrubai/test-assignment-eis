import { cx } from "@eis/dds-core/css";
import { richText } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextInlineProps } from "./rich-text.types";

export const RichTextStrike = createComponent<RichTextInlineProps>()({
  element: "s",
  polymorphic: false,
  Render: (Component, { className, ...props }) => <Component className={cx(richText().strike, className)} {...props} />,
});

RichTextStrike.displayName = "RichText.Strike";
