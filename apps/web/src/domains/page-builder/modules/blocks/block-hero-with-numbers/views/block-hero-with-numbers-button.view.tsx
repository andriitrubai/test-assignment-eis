"use client";

import { Button } from "@eis/dds-ui";

import { useContentLinkPress } from "@/infra/content/index.client";

import type { ReactNode } from "react";
import type { ContentButton } from "@/infra/content";

type BlockHeroWithNumbersButtonViewProps = {
  button: ContentButton;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

export const BlockHeroWithNumbersButtonView = ({
  button,
  iconLeft,
  iconRight,
}: BlockHeroWithNumbersButtonViewProps) => {
  const toPress = useContentLinkPress();
  const onPress = toPress(button.link);

  if (button.appearance === "primary") {
    return (
      <Button variant="primary" iconLeft={iconLeft} iconRight={iconRight} onPress={onPress}>
        {button.label}
      </Button>
    );
  }

  return (
    <Button variant="secondary" iconLeft={iconLeft} iconRight={iconRight} onPress={onPress}>
      {button.label}
    </Button>
  );
};
