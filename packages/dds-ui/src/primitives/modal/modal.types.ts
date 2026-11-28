import type { ReactNode } from "react";

export type ModalRootOwnProps = {
  children?: ReactNode;
};

export type ModalDialogOwnProps = {
  title: ReactNode;
  titleLevel?: "h2" | "h3" | "h4" | "h5" | "h6";
  subheading?: ReactNode;
  closeLabel: string;
  actions?: ReactNode;
  children?: ReactNode;
};
