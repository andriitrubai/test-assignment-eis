import { useState } from "react";
import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import figmaItem from "./__figma__/item/figma.json";
import { Pagination } from ".";

const fullFrame: CSSProperties = { width: 767, maxWidth: "100%" };
const firstItemOnly = css({
  "& > div": { display: "none" },
  "& li:not(:first-child)": { display: "none" },
});
const column = css({ display: "flex", flexDirection: "column", gap: "6" });

const meta = {
  title: "Primitives/Pagination",
  component: Pagination,
  args: { page: 1, totalPages: 20, onPageChange: fn() },
  argTypes: {
    type: { control: "inline-radio", options: ["default", "full-width"] },
    page: { control: { type: "number", min: 1 } },
    totalPages: { control: { type: "number", min: 1 } },
  },
  parameters: { ...figmaDesign(figma) },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const FullWidth: Story = {
  args: { type: "full-width" },
  render: (args) => (
    <div style={fullFrame}>
      <Pagination {...args} />
    </div>
  ),
};

export const Responsive: Story = {
  render: (args) => <Pagination {...args} type={{ base: "default", lg: "full-width" }} />,
};

export const Ranges: Story = {
  render: (args) => (
    <div className={column}>
      <Pagination {...args} page={1} totalPages={4} aria-label="Pagination, 4 pages" />
      <Pagination {...args} page={3} totalPages={20} aria-label="Pagination, page 3" />
      <Pagination {...args} page={10} totalPages={20} aria-label="Pagination, page 10" />
      <Pagination {...args} page={18} totalPages={20} aria-label="Pagination, page 18" />
    </div>
  ),
};

export const Controlled: Story = {
  render: (args) => {
    const [page, setPage] = useState(args.page);

    return (
      <Pagination
        {...args}
        page={page}
        onPageChange={(value) => {
          setPage(value);
          args.onPageChange?.(value);
        }}
      />
    );
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("button", { name: "Previous" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
    await userEvent.click(canvas.getByRole("button", { name: "Next" }));
    await expect(args.onPageChange).toHaveBeenCalledWith(2);
    await expect(canvas.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
    await userEvent.click(canvas.getByRole("button", { name: "Page 20" }));
    await expect(canvas.getByRole("button", { name: "Next" })).toBeDisabled();
    await expect(canvas.getByRole("navigation", { name: "Pagination" })).toBeInTheDocument();
  },
};

export const Item: Story = {
  parameters: { ...figmaDesign(figmaItem) },
  render: (args) => <Pagination {...args} className={firstItemOnly} />,
};
