"use client";

import Image from "next/image";
import { Logo } from "@eis/dds-branding";
import { Navbar } from "@eis/dds-ui";
import { useLocale, useTranslations } from "next-intl";

import { getPathname, siteSearchPaths } from "@/infra/routing";

import { toAppNavbarPanelValue } from "../lib/app-navbar-panel";
import { useAppNavbarViewModel } from "../view-models/use-app-navbar.vm";

import { ActionButtonView } from "./action-button.view";
import { ItemPanelView } from "./item-panel.view";
import { LanguageView } from "./language.view";
import { MobileMenuView } from "./mobile-menu.view";
import { TopLinkView } from "./top-link.view";
import { appNavbarViewStyles as styles } from "./app-navbar.view.styles";

import type { AppNavbarViewProps } from "../app-navbar.types";

const logoHeight = 40;

export const AppNavbarView = ({ logo, directions, topLinks, icons }: AppNavbarViewProps) => {
  const t = useTranslations("app.navbar");
  const locale = useLocale();
  const searchAction = getPathname({ href: siteSearchPaths[locale], locale });
  const { directionId, items, action, selectDirection, panel, setPanel } = useAppNavbarViewModel(directions);

  return (
    <Navbar.Root value={panel} onValueChange={setPanel}>
      <Navbar.TopBar>
        <Navbar.TopBarGroup role="group" aria-label={t("directions")}>
          {directions.map(({ id, label }) => (
            <Navbar.TopBarToggle key={id} isSelected={id === directionId} onChange={() => selectDirection(id)}>
              {label}
            </Navbar.TopBarToggle>
          ))}
        </Navbar.TopBarGroup>
        <Navbar.TopBarGroup>
          {topLinks.map((link, index) => (
            <TopLinkView key={index} link={link} icons={icons} />
          ))}
          <LanguageView placement="top-menu-bar" popoverPlacement="bottom end" testId="navbar-language" />
        </Navbar.TopBarGroup>
      </Navbar.TopBar>
      <Navbar.Bar>
        <Navbar.Logo href="/" aria-label={t("home")}>
          {logo === null ? (
            <Logo.Eis />
          ) : (
            <Image
              src={logo.src}
              alt=""
              width={logo.width ?? logoHeight}
              height={logo.height ?? logoHeight}
              style={{ width: "auto", height: logoHeight }}
              preload
              unoptimized
              className={styles.logo}
            />
          )}
        </Navbar.Logo>
        <Navbar.Menu aria-label={t("main")} data-testid="navbar-menu">
          {items.map((item) => (
            <Navbar.MenuTrigger key={item.id} value={toAppNavbarPanelValue(item)} data-testid="navbar-menu-trigger">
              {item.label}
            </Navbar.MenuTrigger>
          ))}
        </Navbar.Menu>
        <Navbar.SearchTrigger aria-label={t("search")} data-testid="navbar-search-trigger" />
        <Navbar.Actions>
          {action !== null && <ActionButtonView action={action} icons={icons} size="sm" testId="navbar-action" />}
        </Navbar.Actions>
        <Navbar.MobileToggle openLabel={t("openMenu")} closeLabel={t("closeMenu")} />
      </Navbar.Bar>
      {items.map((item) => (
        <ItemPanelView key={item.id} item={item} action={action} icons={icons} />
      ))}
      <Navbar.Panel value="search">
        <Navbar.Search
          aria-label={t("searchLabel")}
          placeholder={t("searchPlaceholder")}
          submitLabel={t("searchSubmit")}
          clearLabel={t("searchClear")}
          autoFocus
          name="q"
          method="get"
          action={searchAction}
          data-testid="navbar-search"
        />
      </Navbar.Panel>
      <Navbar.Panel value="mobile">
        <MobileMenuView key={directionId} items={items} action={action} icons={icons} />
      </Navbar.Panel>
    </Navbar.Root>
  );
};
