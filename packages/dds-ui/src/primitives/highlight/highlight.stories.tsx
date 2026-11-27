import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Pictogram } from "@eis/dds-assets";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import figmaColumn from "./__figma__/column/figma.json";
import { Highlight } from ".";

const frame = { width: 439 };

const meta = {
  title: "Primitives/Highlight",
  component: Highlight.Item,
  args: {
    icon: <Pictogram.Forest size="64" />,
    heading: "Heading",
    children: "Content",
    source: "Source",
    column: false,
    sideIcon: false,
  },
  argTypes: {
    column: { control: "boolean" },
    sideIcon: { control: "boolean" },
    showSeparator: { control: "boolean" },
    lastItem: { control: "boolean" },
    icon: { control: false },
  },
  parameters: { ...figmaDesign(figma) },
  render: (args) => (
    <div style={frame}>
      <Highlight.Item {...args} />
    </div>
  ),
} satisfies Meta<typeof Highlight.Item>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Column: Story = {
  args: { column: true, sideIcon: true, lastItem: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getAllByRole("separator")).toHaveLength(2);
    await expect(canvas.getByRole("heading", { level: 3, name: "Heading" })).toBeInTheDocument();
  },
};

export const SideIcon: Story = {
  args: { sideIcon: true },
};

export const Minimal: Story = {
  args: { heading: undefined, source: undefined, showSeparator: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.queryByRole("separator")).toBeNull();
    await expect(canvas.queryByRole("heading")).toBeNull();
    await expect(canvas.getByText("Content")).toBeInTheDocument();
  },
};

export const ColumnList: Story = {
  parameters: { ...figmaDesign(figmaColumn) },
  render: () => (
    <div style={{ width: 1082 }}>
      <Highlight.Column>
        {[1, 2, 3].map((key) => (
          <Highlight.Item
            key={key}
            component="li"
            column
            sideIcon
            icon={<Pictogram.Forest size="64" />}
            heading="Heading"
          >
            Content
          </Highlight.Item>
        ))}
      </Highlight.Column>
    </div>
  ),
};

export const ColumnListSeparators: Story = {
  render: ColumnList.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const items = canvas.getAllByRole("listitem");
    const visibleSeparators = (item: HTMLElement) =>
      within(item)
        .getAllByRole("separator")
        .filter((separator) => separator.getBoundingClientRect().width > 0);

    await expect(canvas.getByRole("list")).toBeInTheDocument();
    await expect(items).toHaveLength(3);
    await expect(visibleSeparators(items[0] as HTMLElement)).toHaveLength(1);
    await expect(visibleSeparators(items[2] as HTMLElement)).toHaveLength(2);
  },
};
