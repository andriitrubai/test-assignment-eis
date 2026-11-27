import { cx } from "@eis/dds-core/css";
import { richText } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextListProps } from "./rich-text.types";

export const RichTextList = createComponent<RichTextListProps>()({
  element: "ul",
  polymorphic: ["ul", "ol"],
  Render: (Component, { className, ...props }) => {
    const tag: string = Component;

    return (
      <Component
        data-rich-text-list=""
        data-ordered={tag === "ol" || undefined}
        className={cx(richText().list, className)}
        {...props}
      />
    );
  },
});

RichTextList.displayName = "RichText.List";
