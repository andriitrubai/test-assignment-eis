import type { ReactNode } from "react";
import type { ConditionalValue } from "@eis/dds-core/types";

export type LinkRootProps = {
  size?: ConditionalValue<"md" | "sm">;
  children?: ReactNode;
} & ({ icon?: undefined; iconPosition?: never } | { icon: ReactNode; iconPosition?: "start" | "end" });
