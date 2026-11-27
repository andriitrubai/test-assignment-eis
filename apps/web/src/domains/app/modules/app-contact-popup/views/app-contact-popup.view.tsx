"use client";

import { useTranslations } from "next-intl";

import { Sheet } from "@eis/dds-ui";

type AppContactPopupViewProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export const AppContactPopupView = ({ isOpen, onOpenChange }: AppContactPopupViewProps) => {
  const t = useTranslations("app.contactPopup");

  return <Sheet.Root isOpen={isOpen} onOpenChange={onOpenChange} title={t("title")} closeLabel={t("close")} />;
};
