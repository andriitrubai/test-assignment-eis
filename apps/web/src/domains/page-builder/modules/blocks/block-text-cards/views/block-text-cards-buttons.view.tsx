"use client";

import { Button, Stack } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";
import { useRouter } from "@/infra/routing";

import type { ContentButton } from "@/infra/content";

type BlockTextCardsButtonsViewProps = {
  buttons: ContentButton[];
  className?: string;
};

export const BlockTextCardsButtonsView = ({ buttons, className }: BlockTextCardsButtonsViewProps) => {
  const router = useRouter();

  return (
    <Stack direction="row" gap="3" align="center" wrap className={className}>
      {buttons.map((button, index) => {
        const href = toContentLinkHref(button.link);
        const onPress = href === null ? undefined : () => router.push(href);
        const key = `${index}-${button.label}`;

        return button.appearance === "primary" ? (
          <Button key={key} variant="primary" onPress={onPress}>
            {button.label}
          </Button>
        ) : (
          <Button key={key} variant="secondary" onPress={onPress}>
            {button.label}
          </Button>
        );
      })}
    </Stack>
  );
};
