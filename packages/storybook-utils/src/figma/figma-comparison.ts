import type { FigmaReference } from "./figma-design";

export type FigmaInteraction = "hover" | "pressed" | "focus-visible";

export type FigmaThresholds = {
  maxSizeDiff: number;
  maxDiffRatio: number;
  pixelThreshold: number;
};

export type FigmaComparisonOptions<TStory extends string> = {
  story: TStory;
  args: (props: Record<string, string>) => Record<string, unknown> | null;
  interaction?: (props: Record<string, string>) => FigmaInteraction | undefined;
  target?: string;
  viewport?: (props: Record<string, string>) => number | undefined;
  thresholds?: (props: Record<string, string>) => Partial<FigmaThresholds> | undefined;
};

export type FigmaComparisonDefinition<TStories, TStory extends string = string> = {
  reference: FigmaReference;
  stories: TStories;
  options: FigmaComparisonOptions<TStory>;
};

export const defineFigmaComparison = <TStories extends object, TStory extends keyof TStories & string>(
  reference: FigmaReference,
  stories: TStories,
  options: FigmaComparisonOptions<TStory>,
): FigmaComparisonDefinition<TStories, TStory> => {
  return { reference, stories, options };
};
