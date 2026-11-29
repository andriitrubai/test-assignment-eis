import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";
import { expect, within } from "storybook/test";

import figma from "./__figma__/figma.json";

import { appNotFoundMocks } from "./app-not-found.mock";
import { AppNotFoundView } from "./views/app-not-found.view";

const meta = {
  title: "Domains/App/AppNotFound",
  component: AppNotFoundView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof AppNotFoundView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Figma: Story = { args: appNotFoundMocks.figma };

export const Structure: Story = {
  args: appNotFoundMocks.figma,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("heading", { level: 1, name: appNotFoundMocks.figma.title })).toBeVisible();
    await expect(canvas.getByRole("link", { name: appNotFoundMocks.figma.homeLabel })).toHaveAttribute("href", "/");
  },
};
