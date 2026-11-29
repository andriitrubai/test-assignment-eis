import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { Textarea } from ".";

const frame: CSSProperties = { width: 420, maxWidth: "100%" };
const column = css({ display: "flex", flexDirection: "column", gap: "6" });

const meta = {
  title: "Primitives/Textarea",
  component: Textarea,
  args: { label: "Label" },
  argTypes: {
    rows: { control: "inline-radio", options: [1, 2, 5, 8] },
    isResizable: { control: "boolean" },
    isDisabled: { control: "boolean" },
    isInvalid: { control: "boolean" },
    isSkeleton: { control: "boolean" },
  },
  parameters: { ...figmaDesign(figma) },
  render: (args) => (
    <div style={frame}>
      <Textarea {...args} />
    </div>
  ),
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Rows: Story = {
  render: (args) => (
    <div className={column} style={frame}>
      <Textarea {...args} rows={1} placeholder="1 row" />
      <Textarea {...args} rows={2} placeholder="2 rows" />
      <Textarea {...args} rows={5} placeholder="5 rows" />
      <Textarea {...args} rows={8} placeholder="8 rows" />
    </div>
  ),
};

export const WithDescription: Story = {
  args: { description: "Optional supporting text", placeholder: "Placeholder" },
};

export const Resizable: Story = {
  args: { isResizable: true, placeholder: "Placeholder" },
};

export const Required: Story = {
  args: { isRequired: true, validationBehavior: "aria", placeholder: "Placeholder" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("textbox", { name: "Label" })).toBeRequired();
    await expect(canvas.getByText("*")).toHaveAttribute("aria-hidden", "true");
  },
};

export const Optional: Story = {
  args: { optionalLabel: "Optional", placeholder: "Placeholder" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("textbox", { name: "Label (Optional)" })).not.toBeRequired();
    await expect(canvas.getByText("(Optional)")).toBeVisible();
  },
};

export const Invalid: Story = {
  args: { defaultValue: "Content", isInvalid: true, errorMessage: "This is an error message" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("textbox", { name: "Label" })).toHaveAttribute("aria-invalid", "true");
    await expect(canvas.getByText("This is an error message")).toBeVisible();
  },
};

export const Disabled: Story = {
  args: { defaultValue: "Content", isDisabled: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("textbox", { name: "Label" })).toBeDisabled();
  },
};

export const Skeleton: Story = {
  args: { isSkeleton: true },
};

export const Typing: Story = {
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole("textbox", { name: "Label" });

    await userEvent.type(field, "Esimene rida{enter}Teine rida");
    await expect(field).toHaveValue("Esimene rida\nTeine rida");
  },
};
