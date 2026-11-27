import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";
import figmaTabs from "./__figma__/tabs/figma.json";
import coverMobile from "./__figma__/tabs-video-cover-mobile.jpg";
import cover from "./__figma__/tabs-video-cover.jpg";
import { blockTabsMocks } from "./block-tabs.mock";
import { BlockTabsView } from "./views/block-tabs.view";

import type { BlockTabsData } from "./block-tabs.schema";

const withCover = (data: BlockTabsData, src: string): BlockTabsData => ({
  ...data,
  groups: data.groups.map((group) => ({
    ...group,
    items: group.items.map((item) =>
      item.type === "video" ? { ...item, image: { src, width: 1072, height: 604 } } : item,
    ),
  })),
});

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockTabs",
  component: BlockTabsView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockTabsView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Figma: Story = { args: withCover(blockTabsMocks.figma, cover.src) };

export const FigmaMobile: Story = { args: withCover(blockTabsMocks.figma, coverMobile.src) };

export const FigmaTabs: Story = {
  args: withCover(blockTabsMocks.figmaTabs, cover.src),
  parameters: { ...figmaDesign(figmaTabs) },
};

export const Offices: Story = { args: blockTabsMocks.offices };

export const Minimal: Story = { args: blockTabsMocks.minimal };

export const SwitchTabs: Story = {
  args: withCover(blockTabsMocks.figmaTabs, cover.src),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const links = canvas.getByRole("tab", { name: "Kasulikud lingid" });

    await expect(canvas.getAllByRole("link", { name: /Vaata YouTube’is/ })).toHaveLength(4);
    await userEvent.click(links);
    await expect(links).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Riigihangete tugi");
    await expect(canvas.queryByRole("link", { name: /Vaata YouTube’is/ })).toBeNull();
  },
};
