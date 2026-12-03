"use client";

import { isRouteHref, toLocalizedHref } from "./routing-href";
import { Link } from "./routing-navigation";
import { NewTabHint, useNewTabLabel } from "./routing-new-tab-hint";

import type { DDSUILinkProps } from "@eis/dds-ui";

const externalHrefPattern = /^https?:\/\//i;

const toExternalTarget = (href: string, target: string | undefined, rel: string | undefined) =>
  externalHrefPattern.test(href) && target === undefined
    ? { target: "_blank", rel: rel ?? "noopener noreferrer" }
    : { target, rel };

export const RoutingLink = ({ href, target, rel, children, "aria-label": ariaLabel, ...props }: DDSUILinkProps) => {
  const newTabLabel = useNewTabLabel();
  const isPlainHref = href.startsWith("/") && !isRouteHref(href);
  const targetProps = isPlainHref ? { target, rel } : toExternalTarget(href, target, rel);
  const opensNewTab = targetProps.target === "_blank";
  const label = opensNewTab && ariaLabel !== undefined ? `${ariaLabel} (${newTabLabel})` : ariaLabel;
  const content = (
    <>
      {children}
      {opensNewTab && ariaLabel === undefined && <NewTabHint />}
    </>
  );

  return isPlainHref ? (
    <a href={href} {...targetProps} aria-label={label} {...props}>
      {content}
    </a>
  ) : (
    <Link {...toLocalizedHref(href)} {...targetProps} aria-label={label} {...props}>
      {content}
    </Link>
  );
};
