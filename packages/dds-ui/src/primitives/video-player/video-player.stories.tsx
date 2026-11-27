import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { figmaDesign } from "@eis/storybook-utils";
import coverMobile from "./__figma__/video-cover-mobile.jpg";
import cover from "./__figma__/video-cover.jpg";
import figma from "./__figma__/figma.json";
import { VideoPlayer } from ".";

const meta = {
  title: "Primitives/VideoPlayer",
  component: VideoPlayer,
  args: {
    image: <img src={cover} alt="" />,
    playLabel: "Play video",
    mobile: false,
  },
  argTypes: {
    mobile: { control: "boolean" },
    image: { control: false },
  },
  parameters: { ...figmaDesign(figma, { state: "default-static", mobile: "false" }) },
  render: (args) => (
    <div style={{ width: args.mobile ? 343 : 1376 }}>
      <VideoPlayer {...args} />
    </div>
  ),
} satisfies Meta<typeof VideoPlayer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Static: Story = {};

export const Mobile: Story = {
  args: { mobile: true, image: <img src={coverMobile} alt="" /> },
  parameters: { ...figmaDesign(figma, { state: "default-static", mobile: "true" }) },
};

export const AsLink: Story = {
  args: { href: "https://www.youtube.com/watch?v=MJkmt4a4WQ8", target: "_blank" },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Play video" });

    await expect(link).toHaveAttribute("href", "https://www.youtube.com/watch?v=MJkmt4a4WQ8");
    await expect(link).toHaveAttribute("target", "_blank");
  },
};
