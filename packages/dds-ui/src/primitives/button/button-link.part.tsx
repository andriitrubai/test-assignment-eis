"use client";

import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { css, cx } from "@eis/dds-core/css";
import { button } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useDDSUIContext } from "../../providers";
import { ButtonContent } from "./button-content.part";
import type { ButtonLinkProps } from "./button.types";

const anchor = css({ textDecoration: "none" });

export const ButtonLink = createComponent<ButtonLinkProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { tone, variant, size, iconOnly, iconLeft, iconRight, className, children, ...props }) => {
    const { link: Anchor } = useDDSUIContext("ButtonLink");
    const styles = button({ tone, variant, size, iconOnly });

    return (
      <Component
        className={composeRenderProps(className, (value) => cx(styles.root, anchor, value))}
        render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
        {...props}
      >
        <ButtonContent styles={styles} size={size} iconOnly={iconOnly} iconLeft={iconLeft} iconRight={iconRight}>
          {children}
        </ButtonContent>
      </Component>
    );
  },
});

ButtonLink.displayName = "ButtonLink";
