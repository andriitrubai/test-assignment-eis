import { Navbar } from "@eis/dds-ui";

import { isExternalContentLink, toContentLinkHref } from "@/infra/content";

import { toAppNavbarIcon } from "../lib/app-navbar-icon";

import type { AppIconLink } from "../../../schemas/app-link.schema";
import type { AppNavbarIcons } from "../app-navbar.types";

type TopLinkViewProps = {
  link: AppIconLink;
  icons: AppNavbarIcons;
};

export const TopLinkView = ({ link, icons }: TopLinkViewProps) => {
  const href = toContentLinkHref(link.link);
  const icon = toAppNavbarIcon(icons, link.iconLeft ?? link.iconRight);

  return href === null ? (
    <Navbar.MenuLink placement="top-menu-bar" icon={icon} isDisabled>
      {link.label}
    </Navbar.MenuLink>
  ) : icon === undefined ? (
    <Navbar.MenuLink placement="top-menu-bar" href={href} external={isExternalContentLink(link.link)}>
      {link.label}
    </Navbar.MenuLink>
  ) : (
    <Navbar.MenuLink placement="top-menu-bar" href={href} icon={icon}>
      {link.label}
    </Navbar.MenuLink>
  );
};
