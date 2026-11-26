import type { ComponentProps } from "react";
import type { LogoBase } from "./logo-base";

export type LogoBaseProps = {
  label?: string;
};

export type LogoProps = ComponentProps<typeof LogoBase>;
