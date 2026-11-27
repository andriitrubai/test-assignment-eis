import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { Detail } from ".";

const meta = {
  title: "Primitives/Detail",
  component: Detail,
  args: { type: "default", label: "Label", value: "Title" },
  argTypes: {
    type: { control: "inline-radio", options: ["default", "highlight"] },
  },
  parameters: { ...figmaDesign(figma) },
  render: (args) => (
    <div style={{ width: 400 }}>
      <Detail {...args} />
    </div>
  ),
} satisfies Meta<typeof Detail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText("Label")).toBeVisible();
    await expect(canvas.getByText("Title")).toBeVisible();
  },
};

export const Highlight: Story = {
  args: { type: "highlight", label: "Suurim toetus", value: "35 000" },
};
