import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "@eis/dds-core/css";
import { Button } from "./button";

const meta = {
  title: "Primitives/Button",
  component: Button,
  args: { children: "Esita taotlus" },
  argTypes: {
    visual: { control: "inline-radio", options: ["solid", "outline"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = { args: { visual: "solid" } };

export const Outline: Story = { args: { visual: "outline" } };

export const Disabled: Story = { args: { isDisabled: true } };

export const InRow: Story = {
  render: (args) => (
    <div className={css({ display: "flex", gap: "4", padding: "4" })}>
      <Button {...args} />
      <Button {...args} visual="outline" />
    </div>
  ),
};
