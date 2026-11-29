"use client";

import { Button as AriaButton, composeRenderProps } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { button } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { ButtonContent } from "./button-content.part";
import type { ButtonRootProps } from "./button.types";

export const ButtonRoot = createComponent<ButtonRootProps>()({
  element: AriaButton,
  polymorphic: false,
  Render: (Component, { tone, variant, size, iconOnly, iconLeft, iconRight, className, children, ...props }) => {
    const styles = button({ tone, variant, size, iconOnly });

    return (
      <Component className={composeRenderProps(className, (value) => cx(styles.root, value))} {...props}>
        {({ isPending }) => (
          <ButtonContent
            styles={styles}
            size={size}
            iconOnly={iconOnly}
            iconLeft={iconLeft}
            iconRight={iconRight}
            isPending={isPending}
          >
            {children}
          </ButtonContent>
        )}
      </Component>
    );
  },
});

ButtonRoot.displayName = "Button";
