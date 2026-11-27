import type { ReactNode } from "react";

export type LinkRootProps = {
  size?: "md" | "sm";
  children?: ReactNode;
} & ({ icon?: undefined; iconPosition?: never } | { icon: ReactNode; iconPosition?: "start" | "end" });
