import { Button } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";
import { useRouter } from "@/infra/routing";

import { toAppNavbarIcon } from "../lib/app-navbar-icon";

import type { ContentButton } from "@/infra/content";
import type { AppNavbarIcons } from "../app-navbar.types";

type ActionButtonViewProps = {
  action: ContentButton;
  icons: AppNavbarIcons;
  size?: Button.Props["size"];
};

export const ActionButtonView = ({ action, icons, size }: ActionButtonViewProps) => {
  const router = useRouter();
  const href = toContentLinkHref(action.link);

  return (
    <Button
      size={size}
      variant={action.appearance}
      iconLeft={toAppNavbarIcon(icons, action.iconLeft)}
      iconRight={toAppNavbarIcon(icons, action.iconRight)}
      onPress={href === null ? undefined : () => router.push(href)}
    >
      {action.label}
    </Button>
  );
};
