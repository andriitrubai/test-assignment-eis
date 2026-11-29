"use client";

import { Stack } from "@eis/dds-ui";

import { ContentButtonView } from "@/infra/content/index.client";

import type { ReactNode } from "react";
import type { ContentButton } from "@/infra/content";

type BlockHeroServiceButtonsViewProps = {
  buttons: Array<ContentButton & { iconLeftNode?: ReactNode; iconRightNode?: ReactNode }>;
};

export const BlockHeroServiceButtonsView = ({ buttons }: BlockHeroServiceButtonsViewProps) => (
  <Stack direction="row" gap="3" align="center" wrap>
    {buttons.map((button, index) => (
      <ContentButtonView
        key={`${index}-${button.label}`}
        button={button}
        iconLeft={button.iconLeftNode}
        iconRight={button.iconRightNode}
      />
    ))}
  </Stack>
);
