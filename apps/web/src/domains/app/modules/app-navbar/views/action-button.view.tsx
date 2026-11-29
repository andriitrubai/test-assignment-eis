import { ContentButtonView } from "@/infra/content/index.client";

import { toAppNavbarIcon } from "../lib/app-navbar-icon";

import type { Button } from "@eis/dds-ui";
import type { ContentButton } from "@/infra/content";
import type { AppNavbarIcons } from "../app-navbar.types";

type ActionButtonViewProps = {
  action: ContentButton;
  icons: AppNavbarIcons;
  size?: Button.Props["size"];
  testId?: string;
};

export const ActionButtonView = ({ action, icons, size, testId }: ActionButtonViewProps) => (
  <ContentButtonView
    button={action}
    size={size}
    testId={testId}
    iconLeft={toAppNavbarIcon(icons, action.iconLeft)}
    iconRight={toAppNavbarIcon(icons, action.iconRight)}
  />
);
