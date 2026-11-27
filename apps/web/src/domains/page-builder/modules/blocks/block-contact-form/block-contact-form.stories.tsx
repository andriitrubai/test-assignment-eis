import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { blockContactFormMocks } from "./block-contact-form.mock";
import { BlockContactFormView } from "./views/block-contact-form.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockContactForm",
  component: BlockContactFormView,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof BlockContactFormView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockContactFormMocks.full };

export const MultipleContacts: Story = { args: blockContactFormMocks.multipleContacts };

export const Minimal: Story = { args: blockContactFormMocks.minimal };

export const Figma: Story = { args: blockContactFormMocks.figma };
