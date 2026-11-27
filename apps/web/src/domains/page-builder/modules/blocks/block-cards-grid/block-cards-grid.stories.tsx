import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { blockCardsGridMocks } from "./block-cards-grid.mock";
import { BlockCardsGridView } from "./views/block-cards-grid.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockCardsGrid",
  component: BlockCardsGridView,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof BlockCardsGridView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockCardsGridMocks.full };

export const Empty: Story = { args: blockCardsGridMocks.empty };
