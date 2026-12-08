"use client";

import { useNavbarScrollOffsetViewModel } from "../view-models/use-navbar-scroll-offset.vm";

import { appShellViewStyles } from "./app-shell.view.styles";

import type { ReactNode } from "react";

type AppShellNavbarViewProps = {
  children: ReactNode;
};

export const AppShellNavbarView = ({ children }: AppShellNavbarViewProps) => {
  const { ref } = useNavbarScrollOffsetViewModel();

  return (
    <div ref={ref} className={appShellViewStyles.navbar}>
      {children}
    </div>
  );
};
