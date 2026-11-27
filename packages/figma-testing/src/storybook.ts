import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

export type FigmaStaticDir = { from: string; to: string };

export const figmaStaticDirs = (outputDir: string): FigmaStaticDir[] => {
  mkdirSync(outputDir, { recursive: true });
  return [
    { from: resolve(import.meta.dirname, "../viewer"), to: "/figma-viewer" },
    { from: outputDir, to: "/figma-report" },
  ];
};
