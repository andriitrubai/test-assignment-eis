import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import figmaList from "./__figma__/list/figma.json";
import { Checkbox } from "../checkbox";
import { CheckboxGroup } from ".";

const frame: CSSProperties = { width: 419, maxWidth: "100%" };
const listFrame: CSSProperties = { width: 320, maxWidth: "100%" };
const listOnly = css({ "& > div": { paddingBlock: "0" } });

const options = [
  { value: "personal", label: "Personal services" },
  { value: "business", label: "Business services" },
  { value: "government", label: "Government services" },
];

const meta = {
  title: "Primitives/CheckboxGroup",
  component: CheckboxGroup,
  args: { label: "Label", defaultValue: ["personal"] },
  argTypes: {
    isDisabled: { control: "boolean" },
    isInvalid: { control: "boolean" },
  },
  parameters: { ...figmaDesign(figma) },
  render: (args) => (
    <div style={frame}>
      <CheckboxGroup {...args}>
        {options.map((option) => (
          <Checkbox key={option.value} value={option.value}>
            {option.label}
          </Checkbox>
        ))}
      </CheckboxGroup>
    </div>
  ),
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDescription: Story = {
  args: { description: "Optional supporting text" },
};

export const Invalid: Story = {
  args: { isInvalid: true, errorMessage: "This is an error message" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("This is an error message")).toBeVisible();
  },
};

export const Disabled: Story = {
  args: { isDisabled: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("checkbox", { name: "Business services" })).toBeDisabled();
  },
};

export const Selection: Story = {
  args: { defaultValue: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByText("Business services"));
    await expect(canvas.getByRole("checkbox", { name: "Business services" })).toBeChecked();
    await expect(canvas.getByRole("group", { name: "Label" })).toBeInTheDocument();
  },
};

export const List: Story = {
  args: { label: undefined, "aria-label": "Services" },
  parameters: { ...figmaDesign(figmaList) },
  render: (args) => (
    <div style={listFrame}>
      <CheckboxGroup {...args} className={listOnly}>
        {options.map((option) => (
          <Checkbox key={option.value} value={option.value}>
            {option.label}
          </Checkbox>
        ))}
      </CheckboxGroup>
    </div>
  ),
};
