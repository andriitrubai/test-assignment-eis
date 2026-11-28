"use client";

import { Icon } from "@eis/dds-assets";
import { Button } from "@eis/dds-ui";

import { useRouter } from "@/infra/routing";

type AppNotFoundButtonViewProps = {
  label: string;
};

export const AppNotFoundButtonView = ({ label }: AppNotFoundButtonViewProps) => {
  const router = useRouter();

  return (
    <Button variant="primary" iconRight={<Icon.ArrowRight />} onPress={() => router.push("/")}>
      {label}
    </Button>
  );
};
