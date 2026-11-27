import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";
import figmaEmpty from "./__figma__/empty/figma.json";

import { blockServicesCatalogMocks } from "./block-services-catalog.mock";
import { BlockServicesCatalogView } from "./views/block-services-catalog.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockServicesCatalog",
  component: BlockServicesCatalogView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockServicesCatalogView>;

export default meta;
type Story = StoryObj<typeof meta>;

const manyServices = Array.from({ length: 4 }, (_, round) =>
  blockServicesCatalogMocks.figma.services.map((service) => ({
    ...service,
    id: `${round}-${service.id}`,
    title: round === 0 ? service.title : `${service.title} ${round + 1}`,
  })),
).flat();

export const Full: Story = { args: blockServicesCatalogMocks.full };

const figmaPages = 20;

const figmaServices = Array.from({ length: figmaPages }, (_, round) =>
  blockServicesCatalogMocks.figma.services.map((service) => ({ ...service, id: `${round}-${service.id}` })),
).flat();

export const Figma: Story = { args: { ...blockServicesCatalogMocks.figma, services: figmaServices } };

export const Empty: Story = {
  args: blockServicesCatalogMocks.empty,
  parameters: { ...figmaDesign(figmaEmpty) },
};

export const ManyServices: Story = { args: { ...blockServicesCatalogMocks.figma, services: manyServices } };

export const Filtering: Story = {
  args: blockServicesCatalogMocks.figma,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const sidebar = canvas.queryByRole("complementary");

    if (!sidebar) {
      await userEvent.click(canvas.getByRole("button", { name: "Filter" }));
    }

    const filters = within(sidebar ?? within(canvasElement.ownerDocument.body).getByRole("dialog"));

    await expect(canvas.getByRole("status")).toHaveTextContent("6 teenust leitud");

    await userEvent.click(filters.getByRole("checkbox", { name: "Avatud" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("3 teenust leitud");

    await userEvent.click(filters.getByRole("checkbox", { name: "Oskuste edendamine" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("0 teenust leitud");

    await userEvent.click(filters.getByRole("button", { name: "Puhasta" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("6 teenust leitud");

    if (!sidebar) {
      await userEvent.keyboard("{Escape}");
    }
  },
};
