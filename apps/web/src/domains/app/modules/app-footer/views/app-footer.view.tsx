import { Logo } from "@eis/dds-branding";
import { Footer } from "@eis/dds-ui";

import { toHtmlParagraphs } from "../../../lib/html-paragraphs";

import { ContactItemView } from "./contact-item.view";
import { LegalLinkView } from "./legal-link.view";
import { MenuEntryView } from "./menu-entry.view";
import { SocialEntryView } from "./social-entry.view";

import type { AppFooterData } from "../app-footer.schema";

export const AppFooterView = ({ about, columns, socialLinks, copyright, legalLinks }: AppFooterData) => {
  return (
    <Footer.Root>
      <Footer.Top>
        <Footer.About>
          <Footer.Title>{about.title}</Footer.Title>
          {toHtmlParagraphs(about.description).map((html, index) => (
            <Footer.Description key={index} dangerouslySetInnerHTML={{ __html: html }} />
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
          {toHtmlParagraphs(copyright).map((html, index) => (
            <span key={index} dangerouslySetInnerHTML={{ __html: html }} />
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
