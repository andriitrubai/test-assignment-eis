"use client";

import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { useDDSUIContext } from "../../providers";
import type { FooterSocialLinkProps } from "./footer.types";

export const FooterSocialLink = createComponent<FooterSocialLinkProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { className, children, ...props }) => {
    const { link: Anchor } = useDDSUIContext("Footer.SocialLink");

    return (
      <li>
        <Component
          className={composeRenderProps(className, (value) => cx(footer().socialLink, value))}
          render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
          {...props}
        >
          {children}
        </Component>
      </li>
    );
  },
});

FooterSocialLink.displayName = "Footer.SocialLink";
