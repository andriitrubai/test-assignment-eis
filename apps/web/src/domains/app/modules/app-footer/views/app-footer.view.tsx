import { Logo } from "@eis/dds-branding";
import { Footer } from "@eis/dds-ui";

import { RichContentInlines, parseRichContentParagraphs } from "@/infra/content/index.server";

import { ContactItemView } from "./contact-item.view";
import { LegalLinkView } from "./legal-link.view";
import { MenuEntryView } from "./menu-entry.view";
import { SocialEntryView } from "./social-entry.view";

import type { RichContentLinkProps } from "@/infra/content/index.server";
import type { AppFooterData } from "../app-footer.schema";

const FooterRichLink = ({ href, target, rel, children }: RichContentLinkProps) => (
  <Footer.Link href={href} target={target} rel={rel}>
    {children}
  </Footer.Link>
);

export const AppFooterView = ({ about, columns, socialLinks, copyright, legalLinks }: AppFooterData) => {
  return (
    <Footer.Root>
      <Footer.Top>
        <Footer.About>
          <Footer.Title>{about.title}</Footer.Title>
          {parseRichContentParagraphs(about.description).map((nodes, index) => (
            <Footer.Description key={index}>
              <RichContentInlines nodes={nodes} link={FooterRichLink} />
            </Footer.Description>
          ))}
          {about.contacts.length > 0 && (
            <Footer.Contacts>
              {about.contacts.map((contact, index) => (
                <ContactItemView key={index} {...contact} />
              ))}
            </Footer.Contacts>
          )}
          {socialLinks.length > 0 && (
            <Footer.Socials>
              {socialLinks.map((socialLink, index) => (
                <SocialEntryView key={index} {...socialLink} />
              ))}
            </Footer.Socials>
          )}
        </Footer.About>
        {columns.map((column, columnIndex) => (
          <Footer.Column key={columnIndex}>
            <Footer.Title>{column.title}</Footer.Title>
            <Footer.Menu>
              {column.links.map((entry, index) => (
                <MenuEntryView key={index} {...entry} />
              ))}
            </Footer.Menu>
          </Footer.Column>
        ))}
      </Footer.Top>
      <Footer.Bottom>
        <Footer.ManagedBy logo={<Logo.Eis />}>
          {parseRichContentParagraphs(copyright).map((nodes, index) => (
            <span key={index}>
              <RichContentInlines nodes={nodes} link={FooterRichLink} />
            </span>
          ))}
        </Footer.ManagedBy>
        {legalLinks.length > 0 && (
          <Footer.Legal>
            {legalLinks.map((legalLink, index) => (
              <LegalLinkView key={index} {...legalLink} />
            ))}
          </Footer.Legal>
        )}
      </Footer.Bottom>
    </Footer.Root>
  );
};
