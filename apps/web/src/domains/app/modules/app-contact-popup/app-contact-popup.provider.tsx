"use client";

import { useMemo, useState } from "react";

import { ContentLinkActionsProvider } from "@/infra/content/index.client";

import { AppContactPopupView } from "./views/app-contact-popup.view";

import type { ReactNode } from "react";

type AppContactPopupProviderProps = {
  children?: ReactNode;
};

export const AppContactPopupProvider = ({ children }: AppContactPopupProviderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const actions = useMemo(() => ({ "contact-popup": () => setIsOpen(true) }), []);

  return (
    <ContentLinkActionsProvider actions={actions}>
      {children}
      <AppContactPopupView isOpen={isOpen} onOpenChange={setIsOpen} />
    </ContentLinkActionsProvider>
  );
};
