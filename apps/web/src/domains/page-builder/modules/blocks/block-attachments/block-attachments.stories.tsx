import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";

import { blockAttachmentsMocks } from "./block-attachments.mock";
import { BlockAttachmentsView } from "./views/block-attachments.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockAttachments",
  component: BlockAttachmentsView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockAttachmentsView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Figma: Story = { args: blockAttachmentsMocks.figma };

export const WithLinks: Story = {
  args: blockAttachmentsMocks.withLinks,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("link", { name: /Laenukäenduse taotlusvorm/ })).toHaveAttribute(
      "href",
      "https://www.eis.ee",
    );
    await expect(canvas.getByText("Väline link")).toBeInTheDocument();
    await expect(canvas.queryByRole("link", { name: /Link puudub/ })).toBeNull();
    await expect(canvas.getByText("2,4mb")).toBeInTheDocument();
  },
};

export const Minimal: Story = { args: blockAttachmentsMocks.minimal };

export const ShowAll: Story = {
  args: blockAttachmentsMocks.figma,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const links = canvas.getAllByRole("link", { hidden: true });

    await expect(links[0]).toHaveAttribute("download");
    await expect(links[0]).toHaveTextContent("3.11.2025");
    await expect(links[0]).toHaveTextContent("132kb");

    const button = canvas.queryByRole("button", { name: "Kuva kõik dokumendid (10)" });

    if (button === null || !button.checkVisibility()) {
      return;
    }

    await expect(links[4]).not.toBeVisible();
    await userEvent.click(button);
    await expect(links[4]).toBeVisible();
    await waitFor(() => expect(links[4]).toHaveFocus());
    await expect(canvas.queryByRole("button", { name: "Kuva kõik dokumendid (10)" })).toBeNull();
  },
};
