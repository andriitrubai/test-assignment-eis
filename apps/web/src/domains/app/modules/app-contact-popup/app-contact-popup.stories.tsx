import { expect, waitFor, within } from "storybook/test";

import { Button } from "@eis/dds-ui";

import { useContentLinkPress } from "@/infra/content/index.client";

import { AppContactPopupProvider } from "./app-contact-popup.provider";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const ContactButton = () => {
  const toPress = useContentLinkPress();

  return <Button onPress={toPress({ type: "action", action: "contact-popup" })}>Ava kontaktivorm</Button>;
};

const meta = {
  title: "Domains/App/AppContactPopup",
  component: AppContactPopupProvider,
  args: { children: <ContactButton /> },
} satisfies Meta<typeof AppContactPopupProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OpenAndClose: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    const trigger = canvas.getByRole("button", { name: "Ava kontaktivorm" });

    await userEvent.click(trigger);
    const dialog = await body.findByRole("dialog", { name: "Võta ühendust" });
    await waitFor(() => expect(dialog).toContainElement(dialog.ownerDocument.activeElement as HTMLElement));

    await userEvent.click(within(dialog).getByRole("button", { name: "Sulge" }));
    await waitFor(() => expect(body.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
