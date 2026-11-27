"use client";

import { Button, Stack } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";
import { useRouter } from "@/infra/routing";

import type { ReactNode } from "react";
import type { ContentButton } from "@/infra/content";

type BlockHeroServiceButtonsViewProps = {
  buttons: Array<ContentButton & { iconLeftNode?: ReactNode; iconRightNode?: ReactNode }>;
};

export const BlockHeroServiceButtonsView = ({ buttons }: BlockHeroServiceButtonsViewProps) => {
  const router = useRouter();

  return (
    <Stack direction="row" gap="3" align="center" wrap>
      {buttons.map((button, index) => {
        const href = toContentLinkHref(button.link);
        const onPress = href === null ? undefined : () => router.push(href);
        const key = `${index}-${button.label}`;

        return button.appearance === "primary" ? (
          <Button
            key={key}
            variant="primary"
            iconLeft={button.iconLeftNode}
            iconRight={button.iconRightNode}
            isDisabled={href === null}
            onPress={onPress}
          >
            {button.label}
          </Button>
        ) : (
          <Button
            key={key}
            variant="secondary"
            iconLeft={button.iconLeftNode}
            iconRight={button.iconRightNode}
            isDisabled={href === null}
            onPress={onPress}
          >
            {button.label}
          </Button>
        );
      })}
    </Stack>
  );
};
