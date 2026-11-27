import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import figmaFiles from "./__figma__/files/figma.json";
import { EmptyState } from ".";

const frame: CSSProperties = { width: 368, maxWidth: "100%" };

const description = (
  <>
    Try a different search term or <a href="/teenused">clear search</a>.
  </>
);

const meta = {
  title: "Primitives/EmptyState",
  component: EmptyState.Root,
  args: { title: "No results found", description, compact: false },
  argTypes: {
    compact: { control: "boolean" },
  },
  parameters: { ...figmaDesign(figma) },
  render: (args) => (
    <div style={frame}>
      <EmptyState.Root {...args} illustration={<EmptyState.Files size={args.compact ? 120 : 160} />} />
    </div>
  ),
} satisfies Meta<typeof EmptyState.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("heading", { level: 3 })).toHaveTextContent("No results found");
    await expect(canvas.getByRole("link", { name: "clear search" })).toBeVisible();
  },
};

export const Compact: Story = {
  args: { compact: true },
};

export const WithoutIllustration: Story = {
  render: (args) => (
    <div style={frame}>
      <EmptyState.Root {...args} />
    </div>
  ),
};

export const Files: Story = {
  parameters: { ...figmaDesign(figmaFiles) },
  render: () => <EmptyState.Files />,
};
