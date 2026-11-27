"use client";

import { Button as AriaButton, Link as AriaLink, composeRenderProps } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { link } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useDDSUIContext } from "../../providers";
import type { LinkRootProps } from "./link.types";

export const LinkRoot = createComponent<LinkRootProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { size = "md", icon, iconPosition = "end", children, className, ...props }) => {
    const { link: Anchor } = useDDSUIContext("Link");
    const styles = link({ withIcon: icon !== undefined });

    const content = (
      <>
        {icon && iconPosition === "start" && <span className={styles.icon}>{icon}</span>}
        <Typography.Text
          component="span"
          size={size === "sm" ? "sm" : "base"}
          weight="bold"
          lineClamp="1"
          className={styles.label}
        >
          {children}
        </Typography.Text>
        {icon && iconPosition === "end" && <span className={styles.icon}>{icon}</span>}
      </>
    );

    if (props.href === undefined) {
      const { onPress, isDisabled, id, slot, autoFocus } = props;

      return (
        <AriaButton
          id={id}
          slot={slot}
          autoFocus={autoFocus}
          isDisabled={isDisabled}
          onPress={onPress}
          aria-label={props["aria-label"]}
          aria-labelledby={props["aria-labelledby"]}
          aria-describedby={props["aria-describedby"]}
          className={cx(styles.root, typeof className === "string" ? className : undefined)}
        >
          {content}
        </AriaButton>
      );
    }

    return (
      <Component
        className={composeRenderProps(className, (value) => cx(styles.root, value))}
        render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
        {...props}
      >
        {content}
      </Component>
    );
  },
});

LinkRoot.displayName = "Link";
