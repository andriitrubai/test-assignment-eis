import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";

import photo1 from "./__figma__/card-photo-1.jpg";
import photo2 from "./__figma__/card-photo-2.jpg";
import photo3 from "./__figma__/card-photo-3.jpg";
import photo4 from "./__figma__/card-photo-4.jpg";
import { blockCardsGridMocks } from "./block-cards-grid.mock";
import { BlockCardsGridView } from "./views/block-cards-grid.view";

const photos = [photo1, photo2, photo3, photo4];

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockCardsGrid",
  component: BlockCardsGridView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockCardsGridView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockCardsGridMocks.full };

export const Empty: Story = { args: blockCardsGridMocks.empty };

export const Figma: Story = {
  args: {
    ...blockCardsGridMocks.figma,
    items: blockCardsGridMocks.figma.items.map((item, index) => ({
      ...item,
      image: photos[index] ? { src: photos[index].src, width: 1122, height: 1402 } : null,
    })),
  },
};
