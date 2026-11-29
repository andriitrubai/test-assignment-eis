"use client";

import { ContentButtonView } from "@/infra/content/index.client";

import type { ReactNode } from "react";
import type { ContentButton } from "@/infra/content";

type BlockSplitBannerButtonViewProps = {
  button: ContentButton;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

export const BlockSplitBannerButtonView = ({ button, iconLeft, iconRight }: BlockSplitBannerButtonViewProps) => (
  <ContentButtonView button={button} iconLeft={iconLeft} iconRight={iconRight} />
);
