import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figmaItem from "./__figma__/item/figma.json";
import figmaPills from "./__figma__/pills/figma.json";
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
      <Tabs.List aria-label="Tabs" className={css({ padding: "0", bg: "transparent", _after: { display: "none" } })}>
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

const topics = ["All", "People", "Sustainability", "E-society", "Nature"];

const processTopics = [
  "Digitaliseerimise projektijuhtimine",
  "Protsesside mudeldamine",
  "Äritarkvarade ülevaade",
  "Nõuete kirjeldamine",
  "Hanke ettevalmistus",
  "Pakkuja valimine",
  "Muudatuste juhtimine",
  "Kasulikud lingid",
];

const renderTabs = (labels: string[], layout: Tabs.List.Props["layout"], defaultSelectedKey?: string) => (
  <Tabs.Root defaultSelectedKey={defaultSelectedKey}>
    <Tabs.List aria-label="Topics" layout={layout}>
      {labels.map((label) => (
        <Tabs.Tab key={label} id={label}>
          {label}
        </Tabs.Tab>
      ))}
    </Tabs.List>
    {labels.map((label) => (
      <Tabs.Panel key={label} id={label} hidden />
    ))}
  </Tabs.Root>
);

export const Pills: Story = {
  parameters: { ...figmaDesign(figmaPills) },
  render: () => renderTabs(topics, "scroll"),
};

export const Wrap: Story = {
  parameters: { ...figmaDesign(figmaPills) },
  render: () => <div style={{ width: 1194, background: "#dfe3ea" }}>{renderTabs(processTopics, "wrap")}</div>,
};

export const Scroll: Story = {
  parameters: { ...figmaDesign(figmaPills) },
  render: () => (
    <div style={{ width: 345, background: "#dfe3ea" }}>{renderTabs(processTopics, "scroll", processTopics[4])}</div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole("tablist");
    const selected = canvas.getByRole("tab", { name: processTopics[4] });

    const last = canvas.getByRole("tab", { name: processTopics[7] });
    const isInView = (tab: HTMLElement) => {
      const listBox = list.getBoundingClientRect();
      const tabBox = tab.getBoundingClientRect();

      return tabBox.left >= listBox.left && tabBox.right <= listBox.right;
    };

    await expect(selected).toHaveAttribute("aria-selected", "true");
    await waitFor(() => expect(isInView(selected)).toBe(true));
    await waitFor(() => expect(list.scrollLeft).toBeGreaterThan(0));

    list.scrollLeft = list.scrollWidth;
    await waitFor(() => expect(last.getBoundingClientRect().right).toBeLessThan(list.getBoundingClientRect().right));
    await userEvent.click(last);
    await expect(last).toHaveAttribute("aria-selected", "true");
    await waitFor(() => expect(isInView(last)).toBe(true));
    await expect(list.scrollLeft).toBeGreaterThan(0);
  },
};
