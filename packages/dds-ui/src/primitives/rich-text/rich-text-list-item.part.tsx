import { cx } from "@eis/dds-core/css";
import { richText } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextListItemProps } from "./rich-text.types";

export const RichTextListItem = createComponent<RichTextListItemProps>()({
  element: "li",
  polymorphic: false,
  Render: (Component, { className, children, ...props }) => {
    const styles = richText();

    return (
      <Component className={cx(styles.listItem, className)} {...props}>
        <span data-rich-text-marker="" className={styles.marker} aria-hidden="true" />
        <span className={styles.listItemContent}>{children}</span>
      </Component>
    );
  },
});

RichTextListItem.displayName = "RichText.ListItem";
