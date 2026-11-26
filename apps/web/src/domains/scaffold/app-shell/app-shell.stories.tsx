import { expect, within } from "storybook/test";

import { AppFooterView } from "../app-footer/app-footer.view";
import { toAppNavbarIcons } from "../app-navbar/app-navbar-icons.server";
import { AppNavbarView } from "../app-navbar/app-navbar.view";
import { scaffoldMocks } from "../scaffold.mock";

import { AppShellView } from "./app-shell.view";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "Domains/Scaffold/AppShell",
  component: AppShellView,
  parameters: { layout: "fullscreen" },
  args: {
    navbar: <AppNavbarView {...scaffoldMocks.full.navbar} icons={toAppNavbarIcons(scaffoldMocks.full.navbar)} />,
    footer: <AppFooterView {...scaffoldMocks.full.footer} />,
    children: <p>Lehe sisu</p>,
  },
} satisfies Meta<typeof AppShellView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {};

export const ShortPage: Story = {
  args: {
    navbar: <AppNavbarView {...scaffoldMocks.minimal.navbar} icons={{}} />,
    footer: <AppFooterView {...scaffoldMocks.minimal.footer} />,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const footerElement = canvas.getByRole("contentinfo");

    await expect(canvas.getByRole("main")).toHaveTextContent("Lehe sisu");
    await expect(Math.round(footerElement.getBoundingClientRect().bottom)).toBe(window.innerHeight);
  },
};
