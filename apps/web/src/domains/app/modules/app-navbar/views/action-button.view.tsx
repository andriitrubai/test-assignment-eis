import { Button } from "@eis/dds-ui";

import { useContentLinkPress } from "@/infra/content/index.client";

import { toAppNavbarIcon } from "../lib/app-navbar-icon";

import type { ContentButton } from "@/infra/content";
import type { AppNavbarIcons } from "../app-navbar.types";

type ActionButtonViewProps = {
  action: ContentButton;
  icons: AppNavbarIcons;
  size?: Button.Props["size"];
};

export const ActionButtonView = ({ action, icons, size }: ActionButtonViewProps) => {
  const toPress = useContentLinkPress();

  return (
    <Button
      size={size}
      variant={action.appearance}
      iconLeft={toAppNavbarIcon(icons, action.iconLeft)}
      iconRight={toAppNavbarIcon(icons, action.iconRight)}
      onPress={toPress(action.link)}
    >
      {action.label}
    </Button>
  );
};
