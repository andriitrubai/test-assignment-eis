import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figmaEligibility from "./__figma__/eligibility/figma.json";
import figmaJourney from "./__figma__/journey/figma.json";

import { blockContentMocks } from "./block-content.mock";
import { BlockContentView } from "./views/block-content.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockContent",
  component: BlockContentView,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof BlockContentView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockContentMocks.full };

export const Minimal: Story = { args: blockContentMocks.minimal };

export const FigmaEligibility: Story = {
  args: { ...blockContentMocks.figmaEligibility, defaultExpandedIds: ["collapsible-1"] },
  parameters: { ...figmaDesign(figmaEligibility) },
};

export const FigmaJourney: Story = {
  args: blockContentMocks.figmaJourney,
  parameters: { ...figmaDesign(figmaJourney) },
};
