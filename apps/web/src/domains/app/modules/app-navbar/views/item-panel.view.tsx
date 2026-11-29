import { Navbar, Typography } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";

import { toAppNavbarPanelValue } from "../lib/app-navbar-panel";

import { ActionButtonView } from "./action-button.view";

import type { ContentButton } from "@/infra/content";
import type { AppNavbarItemData } from "../app-navbar.schema";
import type { AppNavbarIcons } from "../app-navbar.types";

type ItemPanelViewProps = {
  item: AppNavbarItemData;
  action: ContentButton | null;
  icons: AppNavbarIcons;
};

export const ItemPanelView = ({ item, action, icons }: ItemPanelViewProps) => {
  return (
    <Navbar.Panel value={toAppNavbarPanelValue(item)} data-testid="navbar-panel">
      <Navbar.Megamenu data-testid="navbar-megamenu">
        <Navbar.MegamenuIntro
          title={item.label}
          action={
            action === null ? undefined : (
              <ActionButtonView action={action} icons={icons} testId="navbar-megamenu-action" />
            )
          }
        />
        {item.groups.map((group, groupIndex) => (
          <Navbar.MegamenuColumn key={groupIndex} data-testid="navbar-megamenu-column">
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
                <Navbar.SubmenuItem key={linkIndex} href={href} data-testid="navbar-megamenu-link">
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
