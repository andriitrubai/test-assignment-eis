import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { MetaDot } from ".";

const column = css({ display: "flex", flexDirection: "column", gap: "4" });
const frame: CSSProperties = { width: 291, maxWidth: "100%" };

const meta = {
  title: "Primitives/MetaDot",
  component: MetaDot,
  argTypes: {
    size: { control: "inline-radio", options: ["xs", "sm", "md"] },
  },
  args: { items: ["Item", "Item", "Item", "Item"] },
  decorators: [
    (Story) => (
      <div style={frame}>
        <Story />
      </div>
    ),
  ],
  parameters: { ...figmaDesign(figma) },
} satisfies Meta<typeof MetaDot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className={column}>
      <MetaDot {...args} size="xs" />
      <MetaDot {...args} size="sm" />
      <MetaDot {...args} size="md" />
    </div>
  ),
};

export const File: Story = {
  args: { items: ["PDF", "132kb", "3.11.2025"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("PDF")).toBeVisible();
    await expect(canvas.queryAllByRole("separator")).toHaveLength(0);
  },
};

export const Wrapping: Story = {
  args: { items: ["Digitaliseerimine", "Projektijuhtimine", "132kb", "3.11.2025", "Eesti"] },
};
