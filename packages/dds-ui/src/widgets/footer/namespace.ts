import type {
  FooterAboutProps,
  FooterBottomProps,
  FooterColumnProps,
  FooterContactProps,
  FooterContactsProps,
  FooterDescriptionProps,
  FooterLegalProps,
  FooterLinkProps,
  FooterManagedByProps,
  FooterMenuProps,
  FooterMenuItemProps,
  FooterRootProps,
  FooterSocialLinkProps,
  FooterSocialsProps,
  FooterTitleProps,
  FooterTopProps,
} from "./footer.types";

export { FooterRoot as Root } from "./footer-root.part";
export { FooterTop as Top } from "./footer-top.part";
export { FooterAbout as About } from "./footer-about.part";
export { FooterColumn as Column } from "./footer-column.part";
export { FooterTitle as Title } from "./footer-title.part";
export { FooterDescription as Description } from "./footer-description.part";
export { FooterContacts as Contacts } from "./footer-contacts.part";
export { FooterContact as Contact } from "./footer-contact.part";
export { FooterSocials as Socials } from "./footer-socials.part";
export { FooterSocialLink as SocialLink } from "./footer-social-link.part";
export { FooterMenu as Menu } from "./footer-menu.part";
export { FooterMenuItem as MenuItem } from "./footer-menu-item.part";
export { FooterBottom as Bottom } from "./footer-bottom.part";
export { FooterManagedBy as ManagedBy } from "./footer-managed-by.part";
export { FooterLegal as Legal } from "./footer-legal.part";
export { FooterLink as Link } from "./footer-link.part";

export declare namespace Root {
  type Props = FooterRootProps;
}

export declare namespace Top {
  type Props = FooterTopProps;
}

export declare namespace About {
  type Props = FooterAboutProps;
}

export declare namespace Column {
  type Props = FooterColumnProps;
}

export declare namespace Title {
  type Props = FooterTitleProps;
}

export declare namespace Description {
  type Props = FooterDescriptionProps;
}

export declare namespace Contacts {
  type Props = FooterContactsProps;
}

export declare namespace Contact {
  type Props = FooterContactProps;
}

export declare namespace Socials {
  type Props = FooterSocialsProps;
}

export declare namespace SocialLink {
  type Props = FooterSocialLinkProps;
}

export declare namespace Menu {
  type Props = FooterMenuProps;
}

export declare namespace MenuItem {
  type Props = FooterMenuItemProps;
}

export declare namespace Bottom {
  type Props = FooterBottomProps;
}

export declare namespace ManagedBy {
  type Props = FooterManagedByProps;
}

export declare namespace Legal {
  type Props = FooterLegalProps;
}

export declare namespace Link {
  type Props = FooterLinkProps;
}
