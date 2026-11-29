"use client";

import { Stack } from "@eis/dds-ui";

import { ContentButtonView } from "@/infra/content/index.client";

import type { ContentButton } from "@/infra/content";

type BlockTextCardsButtonsViewProps = {
  buttons: ContentButton[];
  className?: string;
};

export const BlockTextCardsButtonsView = ({ buttons, className }: BlockTextCardsButtonsViewProps) => (
  <Stack direction="row" gap="3" align="center" wrap className={className}>
    {buttons.map((button, index) => (
      <ContentButtonView key={`${index}-${button.label}`} button={button} />
    ))}
  </Stack>
);
