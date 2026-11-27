import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { richText } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextLinkProps } from "./rich-text.types";

export const RichTextLink = createComponent<RichTextLinkProps>()({
  element: "a",
  Render: (Component, { external = false, className, children, ...props }) => {
    const styles = richText();

    return (
      <Component className={cx(styles.link, className)} {...props}>
        {children}
        {external && (
          <span className={styles.linkIcon} aria-hidden="true">
            <Icon.LinkExternal size="20" />
          </span>
        )}
      </Component>
    );
  },
});

RichTextLink.displayName = "RichText.Link";
