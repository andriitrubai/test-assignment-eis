import { Navbar } from "@eis/dds-ui";
import { useTranslations } from "next-intl";

import { toContentLinkHref } from "@/infra/content";

import { toAppNavbarPanelValue } from "../lib/app-navbar-panel";

import { ActionButtonView } from "./action-button.view";
import { LanguageView } from "./language.view";

import type { ContentButton } from "@/infra/content";
import type { AppNavbarItemData } from "../app-navbar.schema";
import type { AppNavbarIcons } from "../app-navbar.types";

type MobileMenuViewProps = {
  items: readonly AppNavbarItemData[];
  action: ContentButton | null;
  icons: AppNavbarIcons;
};

export const MobileMenuView = ({ items, action, icons }: MobileMenuViewProps) => {
  const t = useTranslations("app.navbar");

  return (
    <Navbar.MobileMenu aria-label={t("mobileMenu")}>
      <Navbar.MobileMenuList>
        {items.map((item) => (
          <Navbar.MobileMenuTrigger key={item.id} value={toAppNavbarPanelValue(item)}>
            {item.label}
          </Navbar.MobileMenuTrigger>
        ))}
      </Navbar.MobileMenuList>
      {items.map((item) => (
        <Navbar.MobileMenuSection key={item.id} value={toAppNavbarPanelValue(item)}>
          <Navbar.MobileMenuBack>{item.label}</Navbar.MobileMenuBack>
          {item.groups
            .flatMap((group) => group.links)
            .map(({ label, link }, index) => {
              const href = toContentLinkHref(link);

              return href === null ? (
                <Navbar.MobileMenuLink key={index} level={2} arrow={false} isDisabled>
                  {label}
                </Navbar.MobileMenuLink>
              ) : (
                <Navbar.MobileMenuLink key={index} level={2} href={href}>
                  {label}
                </Navbar.MobileMenuLink>
              );
            })}
        </Navbar.MobileMenuSection>
      ))}
      <Navbar.MobileMenuFooter>
        <LanguageView trigger="button" />
        {action !== null && <ActionButtonView action={action} icons={icons} />}
      </Navbar.MobileMenuFooter>
    </Navbar.MobileMenu>
  );
};
