import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import * as z from "zod";
import { Container, Section, Stack, Typography } from "@eis/dds-ui";

import { createBlockRegistry } from "../../../lib/block-registry";
import { defineBlock } from "../../../lib/define-block";

import { BlocksRenderer } from "./blocks-renderer";

import type { Block } from "../../../models/block.model";

const demoIntro = defineBlock({
  key: "block-demo-intro",
  schema: z.object({
    title: z.string(),
    lead: z.string(),
  }),
  View: ({ title, lead }) => (
    <Section>
      <Container>
        <Stack direction="column" gap="sm">
          <Typography.Heading component="h2">{title}</Typography.Heading>
          <Typography.Text>{lead}</Typography.Text>
        </Stack>
      </Container>
    </Section>
  ),
});

const demoFacts = defineBlock({
  key: "block-demo-facts",
  schema: z.object({
    title: z.string(),
    direction: z.enum(["row", "column"]).default("row"),
    items: z.array(z.object({ value: z.string(), label: z.string() })).min(1),
  }),
  View: ({ title, direction, items }) => (
    <Section>
      <Container>
        <Stack direction="column" gap="md">
          <Typography.Heading component="h2">{title}</Typography.Heading>
          <Stack direction={direction} gap="lg">
            {items.map((item) => (
              <Stack key={item.label} direction="column" gap="xs">
                <Typography.Text>{item.value}</Typography.Text>
                <Typography.Text size="sm" color="muted">
                  {item.label}
                </Typography.Text>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Section>
  ),
});

const demoRegistry = createBlockRegistry([demoIntro, demoFacts]);

const facts = [
  { value: "215", label: "uut toodet arenguprogrammi kaudu" },
  { value: "37", label: "ettevõtet kasvatas võimekust" },
  { value: "52 mln €", label: "antud toetuste summa" },
];

const pageBlocks: Block[] = [
  {
    id: "1",
    key: "block-demo-intro",
    data: { title: "Kasva ettevõttena", lead: "Sea ambitsioonikad eesmärgid ja vii projektid lõpuni." },
  },
  {
    id: "1",
    key: "block-demo-facts",
    data: { title: "Mõju numbrites", items: facts },
  },
  {
    id: "2",
    key: "block-demo-facts",
    data: { title: "Sama plokk veerus", direction: "column", items: facts },
  },
];

const meta = {
  title: "Domains/PageBuilder/BlocksRenderer",
  component: BlocksRenderer,
  args: { blocks: pageBlocks, registry: demoRegistry },
  argTypes: { registry: { control: false } },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Renders a list of blocks through a block registry. Each block goes through the zod schema of its definition before its view runs. The demo definitions and the block data of these stories live in the story file and are not part of the site registry.",
      },
    },
  },
} satisfies Meta<typeof BlocksRenderer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StaticPage: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const headings = canvas.getAllByRole("heading", { level: 2 });

    await expect(headings.map((heading) => heading.textContent)).toEqual([
      "Kasva ettevõttena",
      "Mõju numbrites",
      "Sama plokk veerus",
    ]);
    await expect(canvas.getAllByText("52 mln €")).toHaveLength(2);
  },
};

export const SingleBlock: Story = {
  args: { blocks: pageBlocks.slice(0, 1) },
};
