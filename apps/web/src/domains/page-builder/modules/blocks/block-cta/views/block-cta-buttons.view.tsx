"use client";

import { Button, Stack } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";
import { useRouter } from "@/infra/routing";

import type { ReactNode } from "react";
import type { ContentButton } from "@/infra/content";

type BlockCtaButtonsViewProps = {
  buttons: Array<ContentButton & { iconLeftNode?: ReactNode; iconRightNode?: ReactNode }>;
  className?: string;
};

export const BlockCtaButtonsView = ({ buttons, className }: BlockCtaButtonsViewProps) => {
  const router = useRouter();

  return (
    <Stack direction="row" gap="3" align="center" wrap className={className}>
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
            onPress={onPress}
          >
            {button.label}
          </Button>
        );
      })}
    </Stack>
  );
};
