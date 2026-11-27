import { copyFile, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import type { BrowserCommand } from "vitest/node";
import { renderReport } from "./report.ts";
import type { CompareInput, CompareResult, CropInset } from "./types.ts";

const cropImage = (image: PNG, crop: CropInset | null, scale: number): PNG => {
  if (crop === null) return image;
  const left = Math.round(crop.left * scale);
  const top = Math.round(crop.top * scale);
  const width = Math.max(0, image.width - left - Math.round(crop.right * scale));
  const height = Math.max(0, image.height - top - Math.round(crop.bottom * scale));
  const result = new PNG({ width, height });
  PNG.bitblt(image, result, left, top, width, height, 0, 0);
  return result;
};

const flatten = (image: PNG, width: number, height: number): Uint8Array => {
  const result = new Uint8Array(width * height * 4);
  for (let row = 0; row < height; row += 1) {
    for (let column = 0; column < width; column += 1) {
      const source = (row * image.width + column) * 4;
      const target = (row * width + column) * 4;
      const alpha = (image.data[source + 3] ?? 0) / 255;
      for (let channel = 0; channel < 3; channel += 1) {
        result[target + channel] = Math.round((image.data[source + channel] ?? 0) * alpha + 255 * (1 - alpha));
      }
      result[target + 3] = 255;
    }
  }
  return result;
};

export type FigmaCommandsOptions = { outputDir: string };

export type FigmaCommands = {
  resetFigmaOutput: BrowserCommand<[]>;
  compareWithFigma: BrowserCommand<[CompareInput]>;
  writeFigmaReport: BrowserCommand<[]>;
};

export const createFigmaCommands = ({ outputDir }: FigmaCommandsOptions): FigmaCommands => {
  const resetFigmaOutput: BrowserCommand<[]> = async () => {
    await rm(outputDir, { recursive: true, force: true });
  };

  const compareWithFigma: BrowserCommand<[CompareInput]> = async (context, input) => {
    const viewport = context.page.viewportSize() ?? { width: 1280, height: 720 };
    const target = context.iframe.locator(input.target).first();
    await context.page.mouse.up();
    await context.page.mouse.move(viewport.width - 1, viewport.height - 1);
    if (input.interaction === "hover" || input.interaction === "pressed") await target.hover();
    if (input.interaction === "pressed") await context.page.mouse.down();
    if (input.interaction === "focus-visible") await context.iframe.locator("body").press("Tab");

    const screenshot = await context.iframe
      .locator(input.selector)
      .screenshot({ scale: "device", animations: "disabled" });

    await context.page.mouse.up();
    await context.page.mouse.move(viewport.width - 1, viewport.height - 1);
    const referencePath = resolve(dirname(context.testPath ?? ""), input.referenceDir, input.file);
    const expected = PNG.sync.read(await readFile(referencePath));
    const actual = cropImage(PNG.sync.read(screenshot), input.crop, input.scale);

    const width = Math.min(expected.width, actual.width);
    const height = Math.min(expected.height, actual.height);
    const diff = new PNG({ width, height });
    const mismatchedPixels = pixelmatch(
      flatten(expected, width, height),
      flatten(actual, width, height),
      diff.data,
      width,
      height,
      {
        threshold: input.comparison.pixelThreshold,
      },
    );
    const diffRatio = mismatchedPixels / (width * height);
    const sizeDiff =
      Math.max(Math.abs(expected.width - actual.width), Math.abs(expected.height - actual.height)) / input.scale;

    const dir = join(outputDir, input.slug);
    const base = input.file.replace(/\.png$/, "");
    await mkdir(dir, { recursive: true });
    await copyFile(referencePath, join(dir, `${base}.figma.png`));
    await writeFile(join(dir, `${base}.code.png`), PNG.sync.write(actual));
    await writeFile(join(dir, `${base}.diff.png`), PNG.sync.write(diff));

    const result: CompareResult = {
      component: input.component,
      slug: input.slug,
      variant: input.variant,
      story: input.story,
      url: input.url,
      file: base,
      expected: { width: expected.width, height: expected.height },
      actual: { width: actual.width, height: actual.height },
      sizeDiff,
      mismatchedPixels,
      diffRatio,
      comparison: input.comparison,
      passed: sizeDiff <= input.comparison.maxSizeDiff && diffRatio <= input.comparison.maxDiffRatio,
    };
    await writeFile(join(dir, `${base}.json`), JSON.stringify(result, null, 2));
    return result;
  };

  const writeFigmaReport: BrowserCommand<[]> = async () => {
    const results: CompareResult[] = [];
    for (const entry of await readdir(outputDir, { recursive: true }).catch(() => [])) {
      if (entry.endsWith(".json"))
        results.push(JSON.parse(await readFile(join(outputDir, entry), "utf8")) as CompareResult);
    }
    const generatedAt = new Date().toISOString();
    await mkdir(outputDir, { recursive: true });
    for (const name of new Set(results.map((result) => result.slug))) {
      const own = results.filter((result) => result.slug === name);
      await writeFile(join(outputDir, name, "index.html"), renderReport(own, { generatedAt, imageDir: "" }));
    }
    const reportPath = join(outputDir, "index.html");
    await writeFile(reportPath, renderReport(results, { generatedAt, imageDir: "slug" }));
    return reportPath;
  };

  return { resetFigmaOutput, compareWithFigma, writeFigmaReport };
};
