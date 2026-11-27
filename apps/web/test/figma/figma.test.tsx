import { runFigmaComparisons } from "@eis/figma-testing";
import type { FigmaComparisonDefinition, FigmaReference } from "@eis/storybook-utils";
import { composeStories } from "@storybook/nextjs-vite";

type StoryModule = Parameters<typeof composeStories>[0];

const definitions = import.meta.glob<FigmaComparisonDefinition<StoryModule>>("../../src/**/__figma__/*.figma.tsx", {
  eager: true,
  import: "default",
});

const references = import.meta.glob<FigmaReference>("../../src/**/__figma__/**/figma.json", {
  eager: true,
  import: "default",
});

runFigmaComparisons({ definitions, references, composeStories });
