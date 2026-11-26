import "server-only";

import { Icon } from "@eis/dds-assets";
import { Logo } from "@eis/dds-branding";
import { Footer } from "@eis/dds-ui";

const explore = [
  { label: "Overview", href: "/overview" },
  { label: "Business", href: "/business" },
  { label: "Work & Study", href: "/work-and-study" },
  { label: "Visit", href: "/visit" },
  { label: "Stories", href: "/stories" },
];

const discover = [
  { label: "Estonia", href: "https://estonia.ee" },
  { label: "Visit Estonia", href: "https://visitestonia.com" },
  { label: "e-Residency", href: "https://www.e-resident.gov.ee" },
  { label: "Work in Estonia", href: "https://workinestonia.com" },
  { label: "Trade in Estonia", href: "https://tradewithestonia.com" },
];

const legal = [
  { label: "Terms of use", href: "/terms-of-use" },
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Cookie policy", href: "/cookie-policy" },
];

export const SiteFooter = () => {
  return (
    <Footer.Root>
      <Footer.Top>
        <Footer.About>
          <Footer.Title>Estonia</Footer.Title>
          <Footer.Description>
            Estonia is a country where bright ideas meet a can-do spirit. It combines a rich cultural heritage, a
            commitment to sustainability, and a digital society making it a leader in innovation, environmental
            consciousness, and independent thinking.
          </Footer.Description>
          <Footer.Contacts>
            <Footer.Contact icon={<Icon.LocationPin />}>
              <Footer.Link href="https://www.google.com/maps/search/?api=1&query=Tatari+1+Tallinn">
                Tatari 1, Tallinn 10116, Estonia
              </Footer.Link>
            </Footer.Contact>
            <Footer.Contact icon={<Icon.Phone />}>
              <Footer.Link href="tel:+37253000000">53 000 000</Footer.Link>
              {"\u00A0 (E-R: 9.00-17.00)"}
            </Footer.Contact>
            <Footer.Contact icon={<Icon.Email />}>
              <Footer.Link href="mailto:info@estonia.ee">info@estonia.ee</Footer.Link>
            </Footer.Contact>
            <Footer.Contact icon={<Icon.ArrowRight />}>
              <Footer.Link href="/about">About us</Footer.Link>
            </Footer.Contact>
          </Footer.Contacts>
          <Footer.Socials>
            <Footer.SocialLink href="https://www.linkedin.com" aria-label="LinkedIn">
              <Icon.SocialLinkedin />
            </Footer.SocialLink>
            <Footer.SocialLink href="https://www.facebook.com" aria-label="Facebook">
              <Icon.SocialFacebook />
            </Footer.SocialLink>
            <Footer.SocialLink href="https://www.youtube.com" aria-label="YouTube">
              <Icon.SocialYoutube />
            </Footer.SocialLink>
          </Footer.Socials>
        </Footer.About>
        <Footer.Column>
          <Footer.Title>Explore</Footer.Title>
          <Footer.Menu>
            {explore.map(({ label, href }) => (
              <Footer.MenuItem key={href} href={href}>
                {label}
              </Footer.MenuItem>
            ))}
          </Footer.Menu>
        </Footer.Column>
        <Footer.Column>
          <Footer.Title>Discover Estonia</Footer.Title>
          <Footer.Menu>
            {discover.map(({ label, href }) => (
              <Footer.MenuItem key={href} href={href} external>
                {label}
              </Footer.MenuItem>
            ))}
          </Footer.Menu>
        </Footer.Column>
      </Footer.Top>
      <Footer.Bottom>
        <Footer.ManagedBy logo={<Logo.Eis />}>
          Managed by <Footer.Link href="https://eis.ee">Estonian Business and Innovation Agency</Footer.Link>.
        </Footer.ManagedBy>
        <Footer.Legal>
          {legal.map(({ label, href }) => (
            <Footer.Link key={href} href={href}>
              {label}
            </Footer.Link>
          ))}
        </Footer.Legal>
      </Footer.Bottom>
    </Footer.Root>
  );
};
