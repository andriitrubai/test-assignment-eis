"use client";

import { Icon } from "@eis/dds-assets";
import { ButtonLink } from "@eis/dds-ui";

type AppNotFoundButtonViewProps = {
  label: string;
};

export const AppNotFoundButtonView = ({ label }: AppNotFoundButtonViewProps) => (
  <ButtonLink href="/" variant="primary" iconRight={<Icon.ArrowRight />}>
    {label}
  </ButtonLink>
);
