import type { Meta, StoryObj } from "@storybook/react-vite";
import { Dialog, DialogTrigger, Modal } from "react-aria-components";
import { expect, userEvent, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { FilterButton } from ".";

const row = css({ display: "flex", alignItems: "center", gap: "3" });
const glassBackdrop = css({ display: "flex", alignItems: "center", gap: "3", padding: "4", bg: "ui.brand.main" });
const dialog = css({ padding: "6", bg: "bg.surface", outline: "none" });

const meta = {
  title: "Primitives/FilterButton",
  component: FilterButton,
  args: { children: "Filter" },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md"] },
    glass: { control: "boolean" },
    isOpen: { control: "boolean" },
    isDisabled: { control: "boolean" },
  },
  parameters: { ...figmaDesign(figma) },
} satisfies Meta<typeof FilterButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className={row}>
      <FilterButton {...args} size="sm" />
      <FilterButton {...args} size="md" />
    </div>
  ),
};

export const States: Story = {
  render: (args) => (
    <div className={row}>
      <FilterButton {...args} />
      <FilterButton {...args} isOpen />
      <FilterButton {...args} isDisabled />
    </div>
  ),
};

export const Glass: Story = {
  render: (args) => (
    <div className={glassBackdrop}>
      <FilterButton {...args} glass />
      <FilterButton {...args} glass isOpen />
      <FilterButton {...args} glass isDisabled />
    </div>
  ),
};

export const WithDialog: Story = {
  render: (args) => (
    <DialogTrigger>
      <FilterButton {...args} />
      <Modal isDismissable>
        <Dialog aria-label="Filters" className={dialog}>
          Filters
        </Dialog>
      </Modal>
    </DialogTrigger>
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Filter" });

    await expect(button).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
  },
};
