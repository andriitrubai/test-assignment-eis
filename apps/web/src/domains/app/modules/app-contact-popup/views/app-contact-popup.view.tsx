"use client";

import { useTranslations } from "next-intl";

import { Modal } from "@eis/dds-ui";

import type { ReactNode } from "react";

type AppContactPopupViewProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  form?: ReactNode;
};

export const AppContactPopupView = ({ isOpen, onOpenChange, form }: AppContactPopupViewProps) => {
  const t = useTranslations("app.contactPopup");

  return (
    <Modal.Root isOpen={isOpen} onOpenChange={onOpenChange}>
      <Modal.Dialog title={t("title")} closeLabel={t("close")}>
        {form}
      </Modal.Dialog>
    </Modal.Root>
  );
};
