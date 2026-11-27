"use client";

import { Button } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";
import { useRouter } from "@/infra/routing";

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
  const router = useRouter();
  const href = toContentLinkHref(button.link);
  const onPress = href === null ? undefined : () => router.push(href);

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
