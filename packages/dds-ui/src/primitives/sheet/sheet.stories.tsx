import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Button } from "../button";
import { FilterButton } from "../filter-button";
import { Link } from "../link";
import { Typography } from "../../foundations";
import { Sheet } from ".";

const meta = {
  title: "Primitives/Sheet",
  component: Sheet.Root,
  args: { title: "Filtrid", closeLabel: "Sulge filtrid" },
  render: (args) => (
    <Sheet.Trigger>
      <FilterButton>Filter</FilterButton>
      <Sheet.Root {...args} />
    </Sheet.Trigger>
  ),
} satisfies Meta<typeof Sheet.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const body = (
  <Typography.Text size="base" color="main">
    Sheet content
  </Typography.Text>
);

export const Default: Story = {
  args: {
    children: body,
    actions: <Link onPress={() => undefined}>Puhasta</Link>,
    footer: <Button slot="close">Näita 6 teenust</Button>,
  },
};

export const WithoutFooter: Story = {
  args: { children: body },
};

const screen = (canvasElement: HTMLElement) => within(canvasElement.ownerDocument.body);

export const OpenAndClose: Story = {
  args: Default.args,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Filter" });

    await userEvent.click(trigger);
    const dialog = await screen(canvasElement).findByRole("dialog", { name: "Filtrid" });
    await waitFor(() => expect(dialog).toContainElement(dialog.ownerDocument.activeElement as HTMLElement));

    await userEvent.click(within(dialog).getByRole("button", { name: "Sulge filtrid" }));
    await waitFor(() => expect(screen(canvasElement).queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());

    await userEvent.click(trigger);
    await screen(canvasElement).findByRole("dialog");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen(canvasElement).queryByRole("dialog")).toBeNull());

    await userEvent.click(trigger);
    const reopened = await screen(canvasElement).findByRole("dialog");
    await userEvent.click(within(reopened).getByRole("button", { name: "Näita 6 teenust" }));
    await waitFor(() => expect(screen(canvasElement).queryByRole("dialog")).toBeNull());
  },
};
