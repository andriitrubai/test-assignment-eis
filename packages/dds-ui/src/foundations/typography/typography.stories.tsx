import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { Typography } from ".";

const sample = "Eesti ettevõtluse ja innovatsiooni sihtasutus";

const paragraph =
  "Ettevõtluse ja Innovatsiooni Sihtasutus toetab Eesti ettevõtete kasvu, eksporti ja innovatsiooni ning aitab välisinvestoritel Eestis tegevust alustada.";

const stack = css({ display: "flex", flexDirection: "column", gap: "4", padding: "4" });

const displaySizes = ["max", "md", "sm"] as const;

const headingSizes = ["max", "xxl", "xl", "lg", "md", "sm", "xs", "xxs"] as const;

const textSizes = ["2xl", "xl", "lg", "base", "sm", "xs", "xxs"] as const;

const uppercaseSizes = ["sm", "xs", "xxs"] as const;

const lineClamps = ["1", "2", "3", "4"] as const;

const meta = {
  title: "Foundations/Typography",
  component: Typography.Text,
  args: { children: sample },
  argTypes: {
    size: { control: "select", options: textSizes },
    weight: { control: "inline-radio", options: ["normal", "bold"] },
    italic: { control: "boolean" },
    underline: { control: "boolean" },
    color: { control: "inline-radio", options: ["main", "muted"] },
    align: { control: "inline-radio", options: ["start", "center", "end"] },
    lineClamp: { control: "inline-radio", options: lineClamps },
  },
} satisfies Meta<typeof Typography.Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {
  args: { size: "base" },
  play: async ({ canvasElement }) => {
    const element = within(canvasElement).getByText(sample);

    await expect(element.tagName).toBe("P");
    await expect(getComputedStyle(element).fontSize).toBe("16px");
    await expect(getComputedStyle(element).lineHeight).toBe("24px");
  },
};

export const Display: Story = {
  render: () => (
    <div className={stack}>
      {displaySizes.map((size) => (
        <Typography.Display key={size} size={size}>
          {size}
        </Typography.Display>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const element = within(canvasElement).getByText("md");

    await expect(element.tagName).toBe("H1");
    await expect(getComputedStyle(element).fontFamily).toContain("Aino Headline");
  },
};

export const Heading: Story = {
  render: () => (
    <div className={stack}>
      {headingSizes.map((size) => (
        <Typography.Heading key={size} size={size}>
          {size}
        </Typography.Heading>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const element = within(canvasElement).getByText("xxs");

    await expect(element.tagName).toBe("H1");
    await expect(getComputedStyle(element).fontSize).toBe("18px");
  },
};

export const TextSizes: Story = {
  render: () => (
    <div className={stack}>
      {textSizes.map((size) => (
        <Typography.Text key={size} size={size}>
          {size}
        </Typography.Text>
      ))}
    </div>
  ),
};

export const TextModifiers: Story = {
  render: () => (
    <div className={stack}>
      <Typography.Text>normal</Typography.Text>
      <Typography.Text weight="bold">bold</Typography.Text>
      <Typography.Text italic>italic</Typography.Text>
      <Typography.Text underline>underline</Typography.Text>
      <Typography.Text weight="bold" underline>
        bold underline
      </Typography.Text>
      <Typography.Text color="muted">muted</Typography.Text>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(getComputedStyle(canvas.getByText("bold")).fontWeight).toBe("700");
    await expect(getComputedStyle(canvas.getByText("italic")).fontStyle).toBe("italic");
    await expect(getComputedStyle(canvas.getByText("underline")).textDecorationLine).toBe("underline");
    await expect(getComputedStyle(canvas.getByText("bold underline")).fontWeight).toBe("700");
  },
};

export const TextUppercase: Story = {
  render: () => (
    <div className={stack}>
      {uppercaseSizes.map((size) => (
        <Typography.Text key={size} size={size} uppercase>
          {size}
        </Typography.Text>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const style = getComputedStyle(canvas.getByText("sm"));
    const tracking = (size: string, em: number) => {
      const current = getComputedStyle(canvas.getByText(size));

      return { actual: current.letterSpacing, expected: `${parseFloat(current.fontSize) * em}px` };
    };

    await expect(style.textTransform).toBe("uppercase");
    await expect(style.fontWeight).toBe("700");
    await expect(style.letterSpacing).toBe("0.2px");
    await expect(tracking("xs", 0.005).actual).toBe(tracking("xs", 0.005).expected);
    await expect(tracking("xxs", 0.01).actual).toBe(tracking("xxs", 0.01).expected);
  },
};

export const ResponsiveText: Story = {
  render: () => (
    <div className={stack}>
      <Typography.Text size={{ base: "sm", lg: "2xl" }} weight={{ base: "normal", lg: "bold" }} data-testid="text">
        {sample}
      </Typography.Text>
      <Typography.Text size={{ base: "xxs", lg: "sm" }} uppercase data-testid="uppercase">
        {sample}
      </Typography.Text>
      <Typography.Text size="sm" uppercase={{ base: false, lg: true }} data-testid="toggle">
        {sample}
      </Typography.Text>
      <Typography.Text
        size={{ base: "xs", lg: "sm" }}
        weight={{ base: "bold", lg: "normal" }}
        uppercase
        data-testid="weight"
      >
        {sample}
      </Typography.Text>
      <div style={{ letterSpacing: "9px" }}>
        <Typography.Text size="base" data-testid="nested">
          {sample}
        </Typography.Text>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const style = (id: string) => getComputedStyle(canvas.getByTestId(id));
    const wide = window.matchMedia("(min-width: 80rem)").matches;
    const xxsTracking = `${parseFloat(style("uppercase").fontSize) * 0.01}px`;

    await expect(style("text").fontSize).toBe(wide ? "24px" : "14px");
    await expect(style("text").fontWeight).toBe(wide ? "700" : "400");
    await expect(style("uppercase").letterSpacing).toBe(wide ? "0.2px" : xxsTracking);
    await expect(style("toggle").textTransform).toBe(wide ? "uppercase" : "none");
    await expect(style("toggle").letterSpacing).toBe(wide ? "0.2px" : "normal");
    await expect(style("weight").fontWeight).toBe("700");
    await expect(style("nested").letterSpacing).toBe("normal");
  },
};

export const Align: Story = {
  render: () => (
    <div className={stack}>
      <Typography.Text align="start">start</Typography.Text>
      <Typography.Text align="center">center</Typography.Text>
      <Typography.Text align="end">end</Typography.Text>
    </div>
  ),
};

export const LineClamp: Story = {
  render: () => (
    <div className={stack} style={{ width: 320 }}>
      {lineClamps.map((lineClamp) => (
        <Typography.Text key={lineClamp} lineClamp={lineClamp} data-testid={`clamp-${lineClamp}`}>
          {paragraph}
        </Typography.Text>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByTestId("clamp-1").clientHeight).toBe(24);
    await expect(canvas.getByTestId("clamp-3").clientHeight).toBe(72);
  },
};

export const ResponsiveLineClamp: Story = {
  render: () => (
    <div className={stack} style={{ width: 240 }}>
      <Typography.Heading size="sm" lineClamp={{ base: "1", lg: "3" }} data-testid="heading">
        {paragraph}
      </Typography.Heading>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const heading = within(canvasElement).getByTestId("heading");
    const lineHeight = parseFloat(getComputedStyle(heading).lineHeight);
    const lines = window.matchMedia("(min-width: 80rem)").matches ? 3 : 1;

    await expect(Math.round(heading.clientHeight / lineHeight)).toBe(lines);
  },
};

export const Polymorphic: Story = {
  render: () => (
    <div className={stack}>
      <Typography.Display size="sm">display as h1</Typography.Display>
      <Typography.Heading component="h2" size="sm">
        heading as h2
      </Typography.Heading>
      <Typography.Text component="span">text as span</Typography.Text>
      <Typography.Text component="label" size="sm" weight="bold">
        text as label
      </Typography.Text>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText("display as h1").tagName).toBe("H1");
    await expect(canvas.getByText("heading as h2").tagName).toBe("H2");
    await expect(canvas.getByText("text as span").tagName).toBe("SPAN");
    await expect(canvas.getByText("text as label").tagName).toBe("LABEL");
  },
};
