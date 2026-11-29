import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { figmaDesign } from "@eis/storybook-utils";
import { Typography } from "../../foundations";
import figma from "./__figma__/figma.json";
import figmaContentItem from "./__figma__/content-item/figma.json";
import figmaDisplay from "./__figma__/display/figma.json";
import figmaIcon from "./__figma__/icon/figma.json";
import { Accordion } from ".";

const displayText =
  "Defence has always been a focal point for Estonia. The country's capable defence forces consist of a professional army, reserve forces, and national defence league, complemented by NATO allied forces. Technology entrepreneurs and engineers have teamed up with the army to develop world-class solutions for the global defence industry. When we say defence, we mean business.";

const compactText =
  "Once the company has reached clarity on the next steps and the communication with the development partner no longer requires external support, the development cooperation expert will step out of the communication and the company will continue to manage the development activities itself.";

const panelText = { maxWidth: "672px" };

const meta = {
  title: "Primitives/Accordion",
  component: Accordion.Item,
  args: {
    heading: "Heading",
    subtext: "Subtext",
    size: "display",
    mobile: false,
    lastItem: false,
    children: (
      <Typography.Text size="base" color="muted" style={panelText}>
        {displayText}
      </Typography.Text>
    ),
  },
  argTypes: {
    size: { control: "inline-radio", options: ["display", "compact"] },
    mobile: { control: "boolean" },
    lastItem: { control: "boolean" },
    isExpanded: { control: "boolean" },
    children: { control: false },
  },
  parameters: { ...figmaDesign(figma) },
  render: (args) => (
    <div style={{ width: 477 }}>
      <Accordion.Item {...args} />
    </div>
  ),
} satisfies Meta<typeof Accordion.Item>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DisplayItem: Story = {};

export const ContentItem: Story = {
  args: {
    size: "compact",
    subtext: undefined,
    children: (
      <Typography.Text size="base" color="muted" style={panelText}>
        {compactText}
      </Typography.Text>
    ),
  },
  parameters: { ...figmaDesign(figmaContentItem) },
};

export const Toggle: Story = {
  args: { lastItem: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: /Heading/ });

    const verifyReferences = async () => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? canvasElement.ownerDocument.getElementById(panelId) : null;

      await expect(panel).not.toBeNull();
      await expect(panel).toHaveAttribute("aria-labelledby", trigger.id);
    };

    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await verifyReferences();
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await verifyReferences();
    await expect(canvas.getByText(/Defence has always been/)).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 3 })).toContainElement(trigger);
  },
};

export const Display: Story = {
  parameters: { ...figmaDesign(figmaDisplay) },
  render: () => (
    <div style={{ width: 869 }}>
      <Accordion.Root allowsMultipleExpanded>
        {[1, 2, 3, 4].map((key) => (
          <Accordion.Item key={key} id={String(key)} heading="Heading" subtext="Subtext" lastItem={key === 4}>
            <Typography.Text size="base" color="muted" style={panelText}>
              {displayText}
            </Typography.Text>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  ),
};

export const Icon: Story = {
  parameters: { ...figmaDesign(figmaIcon) },
  args: { isExpanded: false },
  render: (args) => <Accordion.Icon open={args.isExpanded} style={{ color: "var(--colors-ui-brand-main)" }} />,
};
