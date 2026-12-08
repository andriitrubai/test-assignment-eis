import { token } from "@eis/dds-core/tokens";
import { expect, waitFor, within } from "storybook/test";

import { AppFooterView } from "../app-footer/views/app-footer.view";
import { toAppNavbarIcons } from "../app-navbar/lib/app-navbar-icons.server";
import { AppNavbarView } from "../app-navbar/views/app-navbar.view";
import { appSettingsMocks } from "../../schemas/app-settings.mock";

import { navbarScrollOffsetVar } from "./lib/app-shell-navbar";
import { AppShellView } from "./views/app-shell.view";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "Domains/App/AppShell",
  component: AppShellView,
  parameters: { layout: "fullscreen" },
  args: {
    navbar: <AppNavbarView {...appSettingsMocks.full.navbar} icons={toAppNavbarIcons(appSettingsMocks.full.navbar)} />,
    footer: <AppFooterView {...appSettingsMocks.full.footer} />,
    children: <p>Lehe sisu</p>,
  },
} satisfies Meta<typeof AppShellView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const SkipLink: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: "Vaata peasisu" });
    const main = canvas.getByRole("main");

    await userEvent.tab();
    await expect(link).toHaveFocus();
    await expect(link.getAttribute("href")).toBe(`#${main.id}`);
    await expect(main.tabIndex).toBe(-1);
  },
};

export const ShortPage: Story = {
  args: {
    navbar: <AppNavbarView {...appSettingsMocks.minimal.navbar} icons={{}} />,
    footer: <AppFooterView {...appSettingsMocks.minimal.footer} />,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const footerElement = canvas.getByRole("contentinfo");

    await expect(canvas.getByRole("main")).toHaveTextContent("Lehe sisu");
    await expect(Math.round(footerElement.getBoundingClientRect().bottom)).toBe(window.innerHeight);
  },
};

const toScrollOffset = (height: number) => `calc(${height}px + ${token.var("spacing.layout.navbar.scroll-gap")})`;

export const NavbarScrollOffset: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.ownerDocument.documentElement;
    const navbar = canvas.getByRole("main").previousElementSibling as HTMLElement;
    const readOffset = () => root.style.getPropertyValue(navbarScrollOffsetVar);
    const designHeight = navbar.getBoundingClientRect().height;

    await waitFor(() => expect(readOffset()).toBe(toScrollOffset(designHeight)));
    await expect(Number.parseFloat(getComputedStyle(root).scrollPaddingTop)).toBeGreaterThan(designHeight);

    navbar.style.paddingBottom = "40px";
    await waitFor(() => expect(readOffset()).toBe(toScrollOffset(designHeight + 40)));

    navbar.style.paddingBottom = "";
    await waitFor(() => expect(readOffset()).toBe(toScrollOffset(designHeight)));
  },
};
