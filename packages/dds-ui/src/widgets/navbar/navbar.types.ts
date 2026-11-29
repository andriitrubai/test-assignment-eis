import type { ReactNode } from "react";
import type { NavbarMenuItemVariantProps } from "@eis/dds-core/recipes";

export type NavbarValue = "" | "search" | "mobile" | (string & {});

export type NavbarRootProps = {
  value?: NavbarValue;
  defaultValue?: NavbarValue;
  onValueChange?: (value: NavbarValue) => void;
};

export type NavbarRootContextData = {
  value: NavbarValue;
  setValue: (value: NavbarValue) => void;
};

type NavbarMenuItemCommonProps = {
  placement?: NavbarMenuItemVariantProps["placement"];
  selected?: boolean;
};

export type NavbarMenuLinkProps = NavbarMenuItemCommonProps &
  ({ icon?: undefined; external?: boolean } | { icon: ReactNode; external?: false });

export type NavbarMenuTriggerProps = NavbarMenuItemCommonProps & {
  value: Exclude<NavbarValue, "">;
};

export type NavbarSubmenuItemProps = {
  description?: ReactNode;
};

export type NavbarMobileMenuItemFrameProps = Record<never, never>;

export type NavbarMobileMenuLinkProps = {
  level?: 1 | 2;
  arrow?: boolean;
};

export type NavbarMobileMenuTriggerProps = {
  value?: string;
  arrow?: boolean;
};

export type NavbarMobileMenuBackProps = Record<never, never>;

export type NavbarLanguageSelectorProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: "menu-item" | "button";
  placement?: NavbarMenuItemVariantProps["placement"];
  popoverPlacement?: "bottom start" | "bottom end";
  triggerLabel?: string;
};

export type NavbarLanguageOptionProps = {
  value: string;
};

export type NavbarSearchProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  name?: string;
  "aria-label"?: string;
  submitLabel?: string;
  clearLabel?: string;
  autoFocus?: boolean;
};

export type NavbarMobileMenuProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export type NavbarMobileMenuContextData = {
  value: string;
  open: (value: string) => void;
  back: () => void;
  takeFocus: (target: string) => boolean;
};

export type NavbarMobileMenuListProps = Record<never, never>;

export type NavbarMobileMenuSectionProps = {
  value: string;
};

export type NavbarMobileMenuFooterProps = Record<never, never>;

export type NavbarTopBarProps = Record<never, never>;

export type NavbarTopBarGroupProps = Record<never, never>;

export type NavbarTopBarToggleProps = Record<never, never>;

export type NavbarBarProps = Record<never, never>;

export type NavbarLogoProps = Record<never, never>;

export type NavbarMenuProps = Record<never, never>;

export type NavbarActionsProps = Record<never, never>;

export type NavbarSearchTriggerProps = Record<never, never>;

export type NavbarMobileToggleProps = {
  openLabel?: string;
  closeLabel?: string;
};

export type NavbarPanelProps = {
  value: Exclude<NavbarValue, "">;
};

export type NavbarMegamenuProps = Record<never, never>;

export type NavbarMegamenuIntroProps = {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  footer?: ReactNode;
};

export type NavbarMegamenuColumnProps = Record<never, never>;
