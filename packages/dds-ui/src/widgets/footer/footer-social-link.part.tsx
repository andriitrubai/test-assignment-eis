"use client";

import { cloneElement, isValidElement, type ReactElement } from "react";
import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import type { Icon } from "@eis/dds-assets";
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
          {composeRenderProps(children, (content) =>
            isValidElement(content)
              ? cloneElement(content as ReactElement<Pick<Icon.ArrowRight.Props, "size">>, { size: "20" })
              : content,
          )}
        </Component>
      </li>
    );
  },
});

FooterSocialLink.displayName = "Footer.SocialLink";
