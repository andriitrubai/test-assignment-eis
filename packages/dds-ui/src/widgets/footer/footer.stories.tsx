import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Icon } from "@eis/dds-assets";
import { Logo } from "@eis/dds-branding";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import figmaMenuItem from "./__figma__/menu-item/figma.json";
import { DDSUIContextProvider, type DDSUILinkProps } from "../../providers";
import { Footer } from ".";

const explore = ["Overview", "Business", "Work & Study", "Visit", "Stories"];
const discover = ["Estonia", "Visit Estonia", "e-Residency", "Work in Estonia", "Trade in Estonia"];
const legal = ["Terms of use", "Privacy policy", "Cookie policy"];

const meta = {
  title: "Widgets/Footer",
  component: Footer.Root,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof Footer.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={{ width: "100vw" }}>
      <Footer.Root {...args}>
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
                <Footer.Link href="https://maps.example.com">Tatari 1, Tallinn 10116, Estonia</Footer.Link>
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
              <Footer.SocialLink href="https://linkedin.example.com" aria-label="LinkedIn">
                <Icon.SocialLinkedin />
              </Footer.SocialLink>
              <Footer.SocialLink href="https://facebook.example.com" aria-label="Facebook">
                <Icon.SocialFacebook />
              </Footer.SocialLink>
              <Footer.SocialLink href="https://youtube.example.com" aria-label="YouTube">
                <Icon.SocialYoutube />
              </Footer.SocialLink>
            </Footer.Socials>
          </Footer.About>
          <Footer.Column>
            <Footer.Title>Explore</Footer.Title>
            <Footer.Menu>
              {explore.map((label) => (
                <Footer.MenuItem key={label} href="/page">
                  {label}
                </Footer.MenuItem>
              ))}
            </Footer.Menu>
          </Footer.Column>
          <Footer.Column>
            <Footer.Title>Discover Estonia</Footer.Title>
            <Footer.Menu>
              {discover.map((label) => (
                <Footer.MenuItem key={label} href="https://example.com" external>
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
            {legal.map((label) => (
              <Footer.Link key={label} href="/legal">
                {label}
              </Footer.Link>
            ))}
          </Footer.Legal>
        </Footer.Bottom>
      </Footer.Root>
    </div>
  ),
};

export const Landmarks: Story = {
  ...Default,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("contentinfo")).toBeVisible();
    await expect(canvas.getAllByRole("heading", { level: 2 })).toHaveLength(3);
    await expect(canvas.getByRole("link", { name: "LinkedIn" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Terms of use" })).toBeVisible();
    await expect(canvas.getByRole("separator")).toBeVisible();
  },
};

const RouterLink = ({ href, children, ...props }: DDSUILinkProps) => (
  <a data-router-link="" href={href.startsWith("/") ? `/en${href}` : href} {...props}>
    {children}
  </a>
);

const context = { link: RouterLink };

export const RouterLinks: Story = {
  parameters: { layout: "centered" },
  render: () => (
    <DDSUIContextProvider value={context}>
      <Footer.Menu>
        <Footer.MenuItem href="/about">About</Footer.MenuItem>
        <li>
          <Footer.Link href="mailto:info@example.com">Email</Footer.Link>
        </li>
        <Footer.SocialLink href="/social" aria-label="Social">
          <Icon.SocialLinkedin />
        </Footer.SocialLink>
      </Footer.Menu>
    </DDSUIContextProvider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    for (const [name, href] of [
      ["About", "/en/about"],
      ["Email", "mailto:info@example.com"],
      ["Social", "/en/social"],
    ] as const) {
      const link = canvas.getByRole("link", { name });

      await expect(link).toHaveAttribute("data-router-link");
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("data-rac");
    }
    await expect(canvas.getByRole("link", { name: "About" }).className).toContain("footer__menuItem");
  },
};

type MenuItemStory = StoryObj<typeof Footer.MenuItem>;

export const MenuItem: MenuItemStory = {
  parameters: { layout: "centered", ...figmaDesign(figmaMenuItem) },
  args: { href: "#", children: "Menu item", external: false },
  argTypes: { external: { control: "boolean" } },
  render: (args) => (
    <Footer.Menu>
      <Footer.MenuItem {...args} />
    </Footer.Menu>
  ),
};

export const MenuItemWrap: MenuItemStory = {
  parameters: { layout: "centered" },
  render: () => (
    <div style={{ width: 188 }}>
      <Footer.Menu>
        <Footer.MenuItem href="/page">Independent thinking</Footer.MenuItem>
        <Footer.MenuItem href="https://example.com" external>
          Digital society & leader in innovation
        </Footer.MenuItem>
      </Footer.Menu>
    </div>
  ),
};
