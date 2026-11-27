import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Icon } from "@eis/dds-assets";
import { RichText } from "../rich-text";
import { Alert } from ".";

const meta = {
  title: "Primitives/Alert",
  component: Alert,
  args: { tone: "info" },
  argTypes: {
    tone: { control: "inline-radio", options: ["info"] },
    icon: { control: false },
  },
  render: (args) => (
    <div style={{ width: 1232, maxWidth: "100%" }}>
      <Alert {...args}>
        <RichText.Root preset="lg" color="muted">
          <RichText.Paragraph>
            Infotund toimus <RichText.Strong>06.10.2025</RichText.Strong>. Toetuse saamise aluseks on ajakohane
            digitaliseerimise teekaart.
          </RichText.Paragraph>
        </RichText.Root>
      </Alert>
    </div>
  ),
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText("06.10.2025")).toBeVisible();
  },
};

export const PlainText: Story = {
  render: (args) => (
    <div style={{ width: 361, maxWidth: "100%" }}>
      <Alert {...args}>
        Infotund toimus 06.10.2025. Toetuse saamise aluseks on ajakohane digitaliseerimise teekaart.
      </Alert>
    </div>
  ),
};

export const CustomIcon: Story = {
  args: { icon: <Icon.Info size="24" /> },
};
