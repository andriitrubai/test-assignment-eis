"use client";

import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useDDSUIContext } from "../../providers";
import type { FooterLinkProps } from "./footer.types";

export const FooterLink = createComponent<FooterLinkProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { className, ...props }) => {
    const { link: Anchor } = useDDSUIContext("Footer.Link");

    return (
      <Component
        className={composeRenderProps(className, (value) => cx(footer().link, value))}
        render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
        {...props}
      />
    );
  },
});

FooterLink.displayName = "Footer.Link";
