import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { Button } from "../button";
import { Typography } from "../../foundations";
import { Modal } from ".";

const panel = css({ width: "[calc(100vw - 32px)]" });

const meta = {
  title: "Primitives/Modal",
  component: Modal.Dialog,
  parameters: { ...figmaDesign(figma) },
  args: {
    title: "Heading",
    subheading: "Subheading",
    closeLabel: "Close",
    children: (
      <Typography.Text size="base" color="main">
        Content
      </Typography.Text>
    ),
    actions: (
      <>
        <Button variant="secondary">Button</Button>
        <Button>Button</Button>
      </>
    ),
  },
  render: (args) => (
    <Modal.Trigger>
      <Button>Open modal</Button>
      <Modal.Root>
        <Modal.Dialog {...args} />
      </Modal.Root>
    </Modal.Trigger>
  ),
} satisfies Meta<typeof Modal.Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutSubheadingAndActions: Story = {
  args: { subheading: undefined, actions: undefined },
};

export const Panel: Story = {
  render: (args) => (
    <div className={panel}>
      <Modal.Dialog {...args} />
    </div>
  ),
};

const screen = (canvasElement: HTMLElement) => within(canvasElement.ownerDocument.body);

export const OpenAndClose: Story = {
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Open modal" });

    await userEvent.click(trigger);
    const dialog = await screen(canvasElement).findByRole("dialog", { name: "Heading" });
    await waitFor(() => expect(dialog).toContainElement(dialog.ownerDocument.activeElement as HTMLElement));

    await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen(canvasElement).queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());

    await userEvent.click(trigger);
    await screen(canvasElement).findByRole("dialog");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen(canvasElement).queryByRole("dialog")).toBeNull());
  },
};
