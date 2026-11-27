import { cx } from "@eis/dds-core/css";
import { richText } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextRootProps } from "./rich-text.types";

export const RichTextRoot = createComponent<RichTextRootProps>()({
  element: "div",
  Render: (Component, { preset, color, lists, className, ...props }) => (
    <Component
      data-rich-text-lists={lists === "group" ? "group" : undefined}
      className={cx(richText({ preset, color, lists }).root, className)}
      {...props}
    />
  ),
});

RichTextRoot.displayName = "RichText.Root";
