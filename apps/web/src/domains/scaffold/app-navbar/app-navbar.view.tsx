"use client";

import Image from "next/image";
import { useState } from "react";
import { Logo } from "@eis/dds-branding";
import { Button, Navbar, Typography } from "@eis/dds-ui";
import { useTranslations } from "next-intl";

import { isExternalContentLink, toContentLinkHref } from "@/infra/content";
import { useRouter } from "@/infra/routing";

import { AppNavbarLanguage } from "./app-navbar-language.view";

import type { ContentButton } from "@/infra/content";
import type { ScaffoldIconLink } from "../scaffold-link.schema";
import type { AppNavbarItemData } from "./app-navbar.schema";
import type { AppNavbarIcons, AppNavbarViewProps } from "./app-navbar.types";

const logoHeight = 40;

const toPanelValue = (item: AppNavbarItemData): string => `item-${item.id}`;

const toIcon = (icons: AppNavbarIcons, name: string | null) => (name === null ? undefined : icons[name]);

type ActionButtonProps = {
  action: ContentButton;
  icons: AppNavbarIcons;
  size?: Button.Props["size"];
};

const ActionButton = ({ action, icons, size }: ActionButtonProps) => {
  const router = useRouter();
  const href = toContentLinkHref(action.link);

  return (
    <Button
      size={size}
      variant={action.appearance}
      iconLeft={toIcon(icons, action.iconLeft)}
      iconRight={toIcon(icons, action.iconRight)}
      onPress={href === null ? undefined : () => router.push(href)}
    >
      {action.label}
    </Button>
  );
};

const TopLink = ({ link, icons }: { link: ScaffoldIconLink; icons: AppNavbarIcons }) => {
  const href = toContentLinkHref(link.link);
  const icon = toIcon(icons, link.iconLeft ?? link.iconRight);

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

const ItemPanel = ({
  item,
  action,
  icons,
}: {
  item: AppNavbarItemData;
  action: ContentButton | null;
  icons: AppNavbarIcons;
}) => {
  return (
    <Navbar.Panel value={toPanelValue(item)}>
      <Navbar.Megamenu>
        <Navbar.MegamenuIntro
          title={item.label}
          action={action === null ? undefined : <ActionButton action={action} icons={icons} />}
        />
        {item.groups.map((group, groupIndex) => (
          <Navbar.MegamenuColumn key={groupIndex}>
            {group.label !== null && (
              <Typography.Text size="sm" color="muted" weight="bold">
                {group.label}
              </Typography.Text>
            )}
            {group.links.map(({ label, link }, linkIndex) => {
              const href = toContentLinkHref(link);

              return href === null ? (
                <Navbar.SubmenuItem key={linkIndex} isDisabled>
                  {label}
                </Navbar.SubmenuItem>
              ) : (
                <Navbar.SubmenuItem key={linkIndex} href={href}>
                  {label}
                </Navbar.SubmenuItem>
              );
            })}
          </Navbar.MegamenuColumn>
        ))}
      </Navbar.Megamenu>
    </Navbar.Panel>
  );
};

export const AppNavbarView = ({ logo, directions, topLinks, icons }: AppNavbarViewProps) => {
  const t = useTranslations("app.navbar");
  const [selectedId, setSelectedId] = useState(directions[0]?.id ?? null);
  const direction = directions.find(({ id }) => id === selectedId) ?? directions[0] ?? null;
  const items = direction?.items ?? [];
  const action = direction?.action ?? null;

  return (
    <Navbar.Root>
      <Navbar.TopBar>
        <Navbar.TopBarGroup aria-label={t("directions")}>
          {directions.map(({ id, label }) => (
            <Navbar.MenuLink
              key={id}
              placement="top-menu-bar"
              selected={id === direction?.id}
              onPress={() => setSelectedId(id)}
            >
              {label}
            </Navbar.MenuLink>
          ))}
        </Navbar.TopBarGroup>
        <Navbar.TopBarGroup>
          {topLinks.map((link, index) => (
            <TopLink key={index} link={link} icons={icons} />
          ))}
          <AppNavbarLanguage placement="top-menu-bar" />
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
              unoptimized
            />
          )}
        </Navbar.Logo>
        <Navbar.Menu aria-label={t("main")}>
          {items.map((item) => (
            <Navbar.MenuTrigger key={item.id} value={toPanelValue(item)}>
              {item.label}
            </Navbar.MenuTrigger>
          ))}
        </Navbar.Menu>
        <Navbar.SearchTrigger aria-label={t("search")} />
        <Navbar.Actions>{action !== null && <ActionButton action={action} icons={icons} size="sm" />}</Navbar.Actions>
        <Navbar.MobileToggle openLabel={t("openMenu")} closeLabel={t("closeMenu")} />
      </Navbar.Bar>
      {items.map((item) => (
        <ItemPanel key={item.id} item={item} action={action} icons={icons} />
      ))}
      <Navbar.Panel value="search">
        <Navbar.Search
          aria-label={t("searchLabel")}
          placeholder={t("searchPlaceholder")}
          submitLabel={t("searchSubmit")}
          clearLabel={t("searchClear")}
          autoFocus
        />
      </Navbar.Panel>
      <Navbar.Panel value="mobile">
        <Navbar.MobileMenu key={direction?.id} aria-label={t("mobileMenu")}>
          <Navbar.MobileMenuList>
            {items.map((item) => (
              <Navbar.MobileMenuTrigger key={item.id} value={toPanelValue(item)}>
                {item.label}
              </Navbar.MobileMenuTrigger>
            ))}
          </Navbar.MobileMenuList>
          {items.map((item) => (
            <Navbar.MobileMenuSection key={item.id} value={toPanelValue(item)}>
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
            <AppNavbarLanguage trigger="button" />
            {action !== null && <ActionButton action={action} icons={icons} />}
          </Navbar.MobileMenuFooter>
        </Navbar.MobileMenu>
      </Navbar.Panel>
    </Navbar.Root>
  );
};
