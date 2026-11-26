import { type FigmaComparisonDefinition, figmaReportSlug, figmaUrl, type FigmaReference } from "@eis/storybook-utils";
import { composeStories } from "@storybook/react-vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { commands, page } from "vitest/browser";
import type { FigmaComparison } from "./types";

type Box = { x: number; y: number; width: number; height: number };
type Variant = FigmaReference["variants"][number] & {
  name: string;
  file: string;
  width: number;
  height: number;
  render: Box | null;
};
type Reference = Omit<FigmaReference, "variants"> & {
  scale: number;
  comparison?: Partial<FigmaComparison>;
  variants: Variant[];
};
type StoryModule = Parameters<typeof composeStories>[0];
type ComposedStory = {
  args: Record<string, unknown>;
  run: (context?: { args?: Record<string, unknown>; canvasElement?: HTMLElement }) => Promise<void>;
};

const SCALE = 2;
const VIEWPORT = { width: 1440, height: 900 };
const TARGET = "data-figma-target";
const FOCUSABLE = "button, a[href], input, select, textarea, [tabindex]";
const defaults: FigmaComparison = { maxSizeDiff: 1, maxDiffRatio: 0.02, pixelThreshold: 0.1 };

const definitions = import.meta.glob<FigmaComparisonDefinition<StoryModule>>("../../src/**/__figma__/*.figma.tsx", {
  eager: true,
  import: "default",
});

const references = import.meta.glob<FigmaReference>("../../src/**/__figma__/**/figma.json", {
  eager: true,
  import: "default",
});

const referenceDirOf = (reference: FigmaReference): string => {
  const path = Object.keys(references).find((key) => references[key] === reference);
  if (path === undefined) throw new Error(`No figma.json module for ${reference.component.name}`);
  return path.slice(0, path.lastIndexOf("/"));
};

const mount = (variant: Variant): HTMLElement => {
  const render = variant.render ?? { x: 0, y: 0, width: variant.width, height: variant.height };
  const padding = [
    -render.y,
    render.x + render.width - variant.width,
    render.y + render.height - variant.height,
    -render.x,
  ].map((value) => `${Math.max(0, value)}px`);
  const element = document.createElement("div");
  element.setAttribute(TARGET, "");
  element.style.display = "inline-flex";
  element.style.padding = padding.join(" ");
  document.body.replaceChildren(element);
  return element;
};

beforeAll(() => commands.resetFigmaOutput());

afterAll(async () => {
  console.log(`Figma comparison report: ${await commands.writeFigmaReport()}`);
});

for (const { reference: base, stories, options } of Object.values(definitions)) {
  const reference = base as Reference;
  const referenceDir = referenceDirOf(base);
  const comparison = { ...defaults, ...reference.comparison };
  const story = (composeStories(stories) as Record<string, ComposedStory | undefined>)[options.story];
  const mapped = reference.variants.filter((variant) => options.args(variant.props) !== null);

  describe(reference.component.name, () => {
    it("exports references at the comparison scale", () => {
      expect(reference.scale).toBe(SCALE);
    });

    it("maps every Figma variant to component props", () => {
      const unmapped = reference.variants.filter((variant) => !mapped.includes(variant)).map((variant) => variant.name);
      expect(unmapped, `${unmapped.length} of ${reference.variants.length} variants have no mapping`).toEqual([]);
    });

    it.for(mapped)("$name", async (variant) => {
      if (story === undefined) throw new Error(`No story "${options.story}" for ${reference.component.name}`);
      await page.viewport(options.viewport?.(variant.props) ?? VIEWPORT.width, VIEWPORT.height);
      await story.run({ args: { ...story.args, ...options.args(variant.props) }, canvasElement: mount(variant) });
      await document.fonts.ready;

      const limits = { ...comparison, ...options.thresholds?.(variant.props) };
      const result = await commands.compareWithFigma({
        selector: `[${TARGET}]`,
        target: `[${TARGET}] :is(${options.target ?? FOCUSABLE})`,
        interaction: options.interaction?.(variant.props) ?? null,
        referenceDir: `${referenceDir}/snapshots`,
        file: variant.file,
        component: reference.component.name,
        slug: figmaReportSlug(reference),
        variant: variant.name,
        story: options.story,
        url: figmaUrl(reference.fileKey, variant.id),
        scale: SCALE,
        comparison: limits,
      });

      expect(
        result.sizeDiff,
        `size: Figma ${result.expected.width}×${result.expected.height}, code ${result.actual.width}×${result.actual.height}`,
      ).toBeLessThanOrEqual(limits.maxSizeDiff);
      expect(result.diffRatio, `${result.mismatchedPixels} mismatched pixels`).toBeLessThanOrEqual(limits.maxDiffRatio);
    });
  });
}
