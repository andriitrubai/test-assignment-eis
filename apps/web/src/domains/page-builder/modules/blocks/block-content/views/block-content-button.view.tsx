"use client";

import { ContentButtonView } from "@/infra/content/index.client";

import type { ReactNode } from "react";
import type { ContentButton } from "@/infra/content";

type BlockContentButtonViewProps = {
  button: ContentButton;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
};

export const BlockContentButtonView = ({ button, iconLeft, iconRight, className }: BlockContentButtonViewProps) => (
  <ContentButtonView button={button} iconLeft={iconLeft} iconRight={iconRight} className={className} />
);
