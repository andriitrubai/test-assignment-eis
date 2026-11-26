import { cx } from "@eis/dds-core/css";
import { footer } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { FooterContactsProps } from "./footer.types";

export const FooterContacts = createComponent<FooterContactsProps>()({
  element: "ul",
  Render: (Component, { className, ...props }) => <Component className={cx(footer().contacts, className)} {...props} />,
});

FooterContacts.displayName = "Footer.Contacts";
