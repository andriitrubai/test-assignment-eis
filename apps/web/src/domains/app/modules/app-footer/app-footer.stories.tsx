import { expect, within } from "storybook/test";

import { appFooterMocks } from "./app-footer.mock";
import { AppFooterView } from "./views/app-footer.view";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "Domains/App/AppFooter",
  component: AppFooterView,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AppFooterView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {
  args: appFooterMocks.full,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("link", { name: "info@estonia.ee" })).toHaveAttribute(
      "href",
      "mailto:info@estonia.ee",
    );
    await expect(canvas.getByRole("link", { name: "LinkedIn" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: /Visit Estonia/ })).toHaveAttribute(
      "href",
      "https://visitestonia.com",
    );
    await expect(canvas.getByRole("link", { name: "Innovatsiooni Sihtasutus" })).toHaveAttribute("href", "/");
    await expect(canvas.getByText("Meist")).toBeVisible();
    await expect(canvas.queryByRole("link", { name: "Kasutustingimused" })).toBeNull();
  },
};

export const Minimal: Story = { args: appFooterMocks.minimal };
