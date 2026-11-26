import { Logo } from "@eis/dds-branding";
import { Footer } from "@eis/dds-ui";

import { ContentAsset } from "@/infra/content/index.server";
import { isExternalContentLink, toContentLinkHref } from "@/infra/content";

import { toHtmlParagraphs } from "../lib/html-paragraphs";

import type { ScaffoldIconLink, ScaffoldSocialLink } from "../scaffold-link.schema";
import type { AppFooterData } from "./app-footer.schema";

const FooterContactItem = ({ label, iconLeft, link }: ScaffoldIconLink) => {
  const href = toContentLinkHref(link);

  return (
    <Footer.Contact icon={iconLeft ? <ContentAsset name={iconLeft} /> : undefined}>
      {href === null ? label : <Footer.Link href={href}>{label}</Footer.Link>}
    </Footer.Contact>
  );
};

const FooterMenuEntry = ({ label, link }: ScaffoldIconLink) => {
  const href = toContentLinkHref(link);

  return href === null ? (
    <Footer.MenuItem isDisabled>{label}</Footer.MenuItem>
  ) : (
    <Footer.MenuItem href={href} external={isExternalContentLink(link)}>
      {label}
    </Footer.MenuItem>
  );
};

const FooterSocialEntry = ({ label, icon, link }: ScaffoldSocialLink) => {
  const href = toContentLinkHref(link);

  return (
    <Footer.SocialLink href={href ?? undefined} isDisabled={href === null} aria-label={label}>
      <ContentAsset name={icon} />
    </Footer.SocialLink>
  );
};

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
                <FooterContactItem key={index} {...contact} />
              ))}
            </Footer.Contacts>
          )}
          {socialLinks.length > 0 && (
            <Footer.Socials>
              {socialLinks.map((socialLink, index) => (
                <FooterSocialEntry key={index} {...socialLink} />
              ))}
            </Footer.Socials>
          )}
        </Footer.About>
        {columns.map((column, columnIndex) => (
          <Footer.Column key={columnIndex}>
            <Footer.Title>{column.title}</Footer.Title>
            <Footer.Menu>
              {column.links.map((entry, index) => (
                <FooterMenuEntry key={index} {...entry} />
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
            {legalLinks.map(({ label, link }, index) => {
              const href = toContentLinkHref(link);

              return href === null ? (
                <span key={index}>{label}</span>
              ) : (
                <Footer.Link key={index} href={href}>
                  {label}
                </Footer.Link>
              );
            })}
          </Footer.Legal>
        )}
      </Footer.Bottom>
    </Footer.Root>
  );
};
