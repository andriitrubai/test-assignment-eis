import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";

import { blockCardsGridMocks } from "../modules/blocks/block-cards-grid/index";
import { blockHeroMocks } from "../modules/blocks/block-hero/index";
import { blockListImageMocks } from "../modules/blocks/block-list-image/index";
import { blockServicesCatalogMocks } from "../modules/blocks/block-services-catalog/index";
import { blockSplitBannerMocks } from "../modules/blocks/block-split-banner/index";
import { blockTextCardsMocks } from "../modules/blocks/block-text-cards/index";
import { BlocksRenderer } from "../modules/blocks/blocks-renderer/index";

import { siteBlockRegistry } from "./site-block-registry";

import type { Block } from "../models/block.model";

const homeBlocks: Block[] = [
  { id: "1", key: "block-hero", data: blockHeroMocks.full },
  { id: "1", key: "block-cards-grid", data: blockCardsGridMocks.full },
  { id: "1", key: "block-text-cards", data: blockTextCardsMocks.full },
  { id: "1", key: "block-list-image", data: blockListImageMocks.full },
  { id: "1", key: "block-split-banner", data: blockSplitBannerMocks.full },
  { id: "1", key: "block-services-catalog", data: blockServicesCatalogMocks.full },
];

const meta = {
  title: "Domains/PageBuilder/SitePage",
  component: BlocksRenderer,
  args: { blocks: homeBlocks, registry: siteBlockRegistry },
  argTypes: { registry: { control: false } },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A page assembled from the mocks of the site blocks through the site registry, with no CMS. Add the mock of a new block here to see it on a page.",
      },
    },
  },
} satisfies Meta<typeof BlocksRenderer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("heading", { level: 1 })).toHaveTextContent(blockHeroMocks.full.title);
    await expect(canvas.getByRole("heading", { level: 2, name: "Viime ühiselt sinu eesmärgid ellu" })).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 2, name: blockTextCardsMocks.full.title })).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 2, name: blockListImageMocks.full.title })).toBeInTheDocument();
    await expect(canvas.getByRole("heading", { level: 2, name: blockSplitBannerMocks.full.title })).toBeInTheDocument();
  },
};
