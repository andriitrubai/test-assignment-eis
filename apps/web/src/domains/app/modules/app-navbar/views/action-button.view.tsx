import { ContentButtonView } from "@/infra/content/index.client";

import { toAppNavbarIcon } from "../lib/app-navbar-icon";

import type { Button } from "@eis/dds-ui";
import type { ContentButton } from "@/infra/content";
import type { AppNavbarIcons } from "../app-navbar.types";

type ActionButtonViewProps = {
  action: ContentButton;
  icons: AppNavbarIcons;
  size?: Button.Props["size"];
};

export const ActionButtonView = ({ action, icons, size }: ActionButtonViewProps) => (
  <ContentButtonView
    button={action}
    size={size}
    iconLeft={toAppNavbarIcon(icons, action.iconLeft)}
    iconRight={toAppNavbarIcon(icons, action.iconRight)}
  />
);
