"use client";

import { Button } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";
import { useRouter } from "@/infra/routing";

import type { ReactNode } from "react";
import type { ContentButton } from "@/infra/content";

type BlockContentButtonViewProps = {
  button: ContentButton;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
};

export const BlockContentButtonView = ({ button, iconLeft, iconRight, className }: BlockContentButtonViewProps) => {
  const router = useRouter();
  const href = toContentLinkHref(button.link);
  const onPress = href === null ? undefined : () => router.push(href);

  return (
    <Button
      variant={button.appearance}
      iconLeft={iconLeft}
      iconRight={iconRight}
      isDisabled={href === null}
      onPress={onPress}
      className={className}
    >
      {button.label}
    </Button>
  );
};
