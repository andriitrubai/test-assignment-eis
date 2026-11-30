"use client";

import { isRouteHref, toLocalizedHref } from "./routing-href";
import { Link } from "./routing-navigation";

import type { DDSUILinkProps } from "@eis/dds-ui";

const externalHrefPattern = /^https?:\/\//i;

const toExternalTarget = (href: string, target: string | undefined, rel: string | undefined) =>
  externalHrefPattern.test(href) && target === undefined
    ? { target: "_blank", rel: rel ?? "noopener noreferrer" }
    : { target, rel };

export const RoutingLink = ({ href, target, rel, children, ...props }: DDSUILinkProps) =>
  href.startsWith("/") && !isRouteHref(href) ? (
    <a href={href} target={target} rel={rel} {...props}>
      {children}
    </a>
  ) : (
    <Link {...toLocalizedHref(href)} {...toExternalTarget(href, target, rel)} {...props}>
      {children}
    </Link>
  );
