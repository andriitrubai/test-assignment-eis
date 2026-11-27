import type { ReactNode } from "react";

export type DetailRootProps = {
  type?: "default" | "highlight";
  label: ReactNode;
  value: ReactNode;
};
