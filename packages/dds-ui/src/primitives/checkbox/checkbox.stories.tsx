import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import figmaItem from "./__figma__/item/figma.json";
import { Checkbox } from ".";

const frame: CSSProperties = { width: 320, maxWidth: "100%" };
const row = css({ display: "flex", alignItems: "center", gap: "4" });
const column = css({ display: "flex", flexDirection: "column", gap: "4" });

const meta = {
  title: "Primitives/Checkbox",
  component: Checkbox,
  args: { "aria-label": "Checkbox" },
  argTypes: {
    isSelected: { control: "boolean" },
    isIndeterminate: { control: "boolean" },
    isDisabled: { control: "boolean" },
  },
  parameters: { ...figmaDesign(figma) },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: (args) => (
    <div className={row}>
      <Checkbox {...args} aria-label="Unselected" />
      <Checkbox {...args} aria-label="Selected" defaultSelected />
      <Checkbox {...args} aria-label="Mixed" isIndeterminate />
      <Checkbox {...args} aria-label="Disabled" isDisabled />
      <Checkbox {...args} aria-label="Disabled selected" isDisabled defaultSelected />
      <Checkbox {...args} aria-label="Disabled mixed" isDisabled isIndeterminate />
    </div>
  ),
};

export const Toggle: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("checkbox", { name: "Checkbox" });

    await expect(input).not.toBeChecked();
    await userEvent.click(input);
    await expect(input).toBeChecked();
  },
};

export const Item: Story = {
  args: { "aria-label": undefined, children: "Label", defaultSelected: true },
  parameters: { ...figmaDesign(figmaItem) },
  render: (args) => (
    <div style={frame}>
      <Checkbox {...args} />
    </div>
  ),
};

export const WithDescription: Story = {
  args: { "aria-label": undefined, children: "Label", description: "Description", defaultSelected: true },
  parameters: { ...figmaDesign(figmaItem) },
  render: (args) => (
    <div style={frame}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("checkbox", { name: "Label" });

    await expect(input).toHaveAccessibleDescription("Description");
  },
};

export const RequiredInvalid: Story = {
  args: {
    "aria-label": undefined,
    children: "Label",
    description: "Description",
    isRequired: true,
    validationBehavior: "aria",
    isInvalid: true,
    errorMessage: "Error message",
  },
  render: (args) => (
    <div style={frame}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox", { name: "Label" });

    await expect(input).toBeRequired();
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription("Description Error message");
    await expect(canvas.getByText("*")).toHaveAttribute("aria-hidden", "true");
    await expect(canvas.getByText("Error message")).toBeVisible();
  },
};

export const Items: Story = {
  args: { "aria-label": undefined },
  render: (args) => (
    <div className={column} style={frame}>
      <Checkbox {...args}>Personal services</Checkbox>
      <Checkbox {...args} description="For companies and organisations">
        Business services
      </Checkbox>
      <Checkbox {...args} isDisabled>
        Government services
      </Checkbox>
    </div>
  ),
};
