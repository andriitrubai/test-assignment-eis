export type FigmaComparison = {
  maxSizeDiff: number;
  maxDiffRatio: number;
  pixelThreshold: number;
};

export type CropInset = { top: number; right: number; bottom: number; left: number };

export type CompareInput = {
  selector: string;
  crop: CropInset | null;
  target: string;
  interaction: "hover" | "pressed" | "focus-visible" | null;
  referenceDir: string;
  file: string;
  component: string;
  slug: string;
  variant: string;
  story: string;
  url: string;
  scale: number;
  comparison: FigmaComparison;
};

export type CompareResult = {
  component: string;
  slug: string;
  variant: string;
  story: string;
  url: string;
  file: string;
  expected: { width: number; height: number };
  actual: { width: number; height: number };
  sizeDiff: number;
  mismatchedPixels: number;
  diffRatio: number;
  comparison: FigmaComparison;
  passed: boolean;
};

declare module "vitest/browser" {
  interface BrowserCommands {
    resetFigmaOutput: () => Promise<void>;
    compareWithFigma: (input: CompareInput) => Promise<CompareResult>;
    writeFigmaReport: () => Promise<string>;
  }
}
