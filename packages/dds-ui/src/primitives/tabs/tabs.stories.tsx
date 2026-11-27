import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { figmaDesign } from "@eis/storybook-utils";
import figmaItem from "./__figma__/item/figma.json";
import { Tabs } from ".";

type ItemArgs = {
  label: string;
  selected: boolean;
};

const meta = {
  title: "Primitives/Tabs",
  args: { label: "Tab", selected: false },
  argTypes: { selected: { control: "boolean" } },
  parameters: { ...figmaDesign(figmaItem) },
} satisfies Meta<ItemArgs>;

export default meta;
type Story = StoryObj<ItemArgs>;

export const Item: Story = {
  render: ({ label, selected }) => (
    <Tabs.Root selectedKey={selected ? "item" : "other"}>
      <Tabs.List aria-label="Tabs">
        <Tabs.Tab id="item">{label}</Tabs.Tab>
        <Tabs.Tab id="other" hidden>
          Other
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel id="item" hidden />
      <Tabs.Panel id="other" hidden />
    </Tabs.Root>
  ),
};

export const Keyboard: Story = {
  render: () => (
    <Tabs.Root>
      <Tabs.List aria-label="Topics">
        <Tabs.Tab id="all">All</Tabs.Tab>
        <Tabs.Tab id="people">People</Tabs.Tab>
        <Tabs.Tab id="nature">Nature</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel id="all">All topics</Tabs.Panel>
      <Tabs.Panel id="people">People topics</Tabs.Panel>
      <Tabs.Panel id="nature">Nature topics</Tabs.Panel>
    </Tabs.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("tab", { name: "All" });

    await expect(first).toHaveAttribute("aria-selected", "true");
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "People" })).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("People topics");
  },
};
