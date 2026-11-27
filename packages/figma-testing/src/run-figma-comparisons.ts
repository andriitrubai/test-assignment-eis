import { type FigmaComparisonDefinition, figmaReportSlug, figmaUrl, type FigmaReference } from "@eis/storybook-utils";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { commands, page } from "vitest/browser";
import type { CropInset, FigmaComparison } from "./types.ts";

type Box = { x: number; y: number; width: number; height: number };
type Variant = FigmaReference["variants"][number] & {
  name: string;
  file: string;
  width: number;
  height: number;
  render: Box | null;
};
type Reference = Omit<FigmaReference, "variants" | "component"> & {
  component: FigmaReference["component"] & { type?: string };
  scale: number;
  comparison?: Partial<FigmaComparison>;
  variants: Variant[];
};
type ComposedStory = {
  args: Record<string, unknown>;
  run: (context?: { args?: Record<string, unknown>; canvasElement?: HTMLElement }) => Promise<void>;
};

export type FigmaComparisonRun<TStories> = {
  definitions: Record<string, FigmaComparisonDefinition<TStories>>;
  references: Record<string, FigmaReference>;
  composeStories: (stories: TStories) => unknown;
};

const SCALE = 2;
const VIEWPORT = { width: 1440, height: 900 };
const TARGET = "data-figma-target";
const FOCUSABLE = "button, a[href], input, select, textarea, [tabindex]";
const defaults: FigmaComparison = { maxSizeDiff: 1, maxDiffRatio: 0.02, pixelThreshold: 0.1 };

const frameGroupType = "FRAME_GROUP";

const canvas = document.createElement("div");
canvas.setAttribute(TARGET, "");

const renderOf = (variant: Variant): Box =>
  variant.render ?? { x: 0, y: 0, width: variant.width, height: variant.height };

const cropOf = (variant: Variant): CropInset | null => {
  const render = renderOf(variant);
  const crop = {
    top: Math.max(0, render.y),
    right: Math.max(0, variant.width - render.x - render.width),
    bottom: Math.max(0, variant.height - render.y - render.height),
    left: Math.max(0, render.x),
  };
  return Object.values(crop).some((value) => value > 0) ? crop : null;
};

const mount = (variant: Variant, frame: boolean): HTMLElement => {
  canvas.style.display = frame ? "block" : "inline-flex";
  canvas.style.margin = frame ? "0" : "16px";
  canvas.style.width = frame ? `${variant.width}px` : "";
  const render = renderOf(variant);
  const padding = [
    -render.y,
    render.x + render.width - variant.width,
    render.y + render.height - variant.height,
    -render.x,
  ].map((value) => `${Math.max(0, value)}px`);
  canvas.style.padding = padding.join(" ");
  if (!canvas.isConnected) document.body.replaceChildren(canvas);
  return canvas;
};

export const runFigmaComparisons = <TStories>({
  definitions,
  references,
  composeStories,
}: FigmaComparisonRun<TStories>): void => {
  const referenceDirOf = (reference: FigmaReference): string => {
    const path = Object.keys(references).find((key) => references[key] === reference);
    if (path === undefined) throw new Error(`No figma.json module for ${reference.component.name}`);
    return path.slice(0, path.lastIndexOf("/"));
  };

  beforeAll(() => commands.resetFigmaOutput());

  afterAll(async () => {
    console.log(`Figma comparison report: ${await commands.writeFigmaReport()}`);
  });

  if (Object.keys(definitions).length === 0) it.todo("has no Figma comparison to run");

  for (const { reference: base, stories, options } of Object.values(definitions)) {
    const reference = base as Reference;
    const referenceDir = referenceDirOf(base);
    const comparison = { ...defaults, ...reference.comparison };
    const frame = reference.component.type === frameGroupType;
    const composed = composeStories(stories) as Record<string, ComposedStory | undefined>;
    const storyNameOf = (variant: Variant): string =>
      typeof options.story === "function" ? options.story(variant.props) : options.story;
    const excluded = reference.variants.flatMap((variant) => {
      const reason = options.exclude?.(variant.props);
      return reason === undefined ? [] : [{ name: variant.name, reason }];
    });
    const compared = reference.variants.filter((variant) => options.exclude?.(variant.props) === undefined);
    const mapped = compared.filter((variant) => options.args(variant.props) !== null);

    describe(reference.component.name, () => {
      it("exports references at the comparison scale", () => {
        expect(reference.scale).toBe(SCALE);
      });

      it("maps every Figma variant to component props", () => {
        const unmapped = compared.filter((variant) => !mapped.includes(variant)).map((variant) => variant.name);
        expect(unmapped, `${unmapped.length} of ${compared.length} variants have no mapping`).toEqual([]);
      });

      it.skip.for(excluded)("$name (excluded: $reason)", () => undefined);

      it.for(mapped)("$name", async (variant) => {
        const storyName = storyNameOf(variant);
        const story = composed[storyName];
        if (story === undefined) throw new Error(`No story "${storyName}" for ${reference.component.name}`);
        const width = options.viewport?.(variant.props) ?? (frame ? Math.round(variant.width) : VIEWPORT.width);
        const height = frame ? Math.max(VIEWPORT.height, Math.ceil(variant.height)) : VIEWPORT.height;
        await page.viewport(width, height);
        await story.run({
          args: { ...story.args, ...options.args(variant.props) },
          canvasElement: mount(variant, frame),
        });
        await document.fonts.ready;

        const limits = { ...comparison, ...options.thresholds?.(variant.props) };
        const result = await commands.compareWithFigma({
          selector: `[${TARGET}]`,
          crop: cropOf(variant),
          target: `[${TARGET}] :is(${options.target ?? FOCUSABLE})`,
          interaction: options.interaction?.(variant.props) ?? null,
          referenceDir: `${referenceDir}/snapshots`,
          file: variant.file,
          component: reference.component.name,
          slug: figmaReportSlug(reference),
          variant: variant.name,
          story: storyName,
          url: figmaUrl(reference.fileKey, variant.id),
          scale: SCALE,
          comparison: limits,
        });

        expect(
          result.sizeDiff,
          `size: Figma ${result.expected.width}×${result.expected.height}, code ${result.actual.width}×${result.actual.height}`,
        ).toBeLessThanOrEqual(limits.maxSizeDiff);
        expect(result.diffRatio, `${result.mismatchedPixels} mismatched pixels`).toBeLessThanOrEqual(
          limits.maxDiffRatio,
        );
      });
    });
  }
};
