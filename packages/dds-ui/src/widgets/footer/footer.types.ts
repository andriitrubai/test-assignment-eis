import type { ReactNode } from "react";
import type { Typography } from "../../foundations";

type TextProps = Pick<Typography.Text.Props, "color" | "align" | "lineClamp">;

export type FooterRootProps = Record<never, never>;

export type FooterTopProps = Record<never, never>;

export type FooterAboutProps = Record<never, never>;

export type FooterColumnProps = Record<never, never>;

export type FooterTitleProps = Omit<Typography.Heading.Props, "size">;

export type FooterDescriptionProps = TextProps;

export type FooterContactsProps = Record<never, never>;

export type FooterContactProps = {
  icon?: ReactNode;
};

export type FooterSocialsProps = Record<never, never>;

export type FooterSocialLinkProps = Record<never, never>;

export type FooterMenuProps = Record<never, never>;

export type FooterMenuItemProps = {
  external?: boolean;
};

export type FooterBottomProps = Record<never, never>;

export type FooterManagedByProps = {
  logo?: ReactNode;
};

export type FooterLegalProps = TextProps;

export type FooterLinkProps = Record<never, never>;
