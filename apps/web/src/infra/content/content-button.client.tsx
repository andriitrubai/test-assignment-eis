"use client";

import { Button, ButtonLink } from "@eis/dds-ui";

import { toContentLinkHref } from "./content-link-href";
import { useContentLinkPress } from "./content-link-press.client";

import type { ReactNode } from "react";
import type { ContentButton } from "./content-button.schema";

type ContentButtonViewProps = {
  button: ContentButton;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  size?: Button.Props["size"];
  className?: string;
  testId?: string;
};

export const ContentButtonView = ({ button, iconLeft, iconRight, size, className, testId }: ContentButtonViewProps) => {
  const toPress = useContentLinkPress();
  const href = toContentLinkHref(button.link);
  const common = { variant: button.appearance, size, iconLeft, iconRight, className, "data-testid": testId };

  if (href !== null) {
    return (
      <ButtonLink href={href} {...common}>
        {button.label}
      </ButtonLink>
    );
  }

  const onPress = toPress(button.link);

  return (
    <Button isDisabled={onPress === undefined} onPress={onPress} {...common}>
      {button.label}
    </Button>
  );
};
