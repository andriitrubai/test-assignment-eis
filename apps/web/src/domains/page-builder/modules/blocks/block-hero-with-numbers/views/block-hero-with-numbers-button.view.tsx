"use client";

import { ContentButtonView } from "@/infra/content/index.client";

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
}: BlockHeroWithNumbersButtonViewProps) => (
  <ContentButtonView button={button} iconLeft={iconLeft} iconRight={iconRight} />
);
