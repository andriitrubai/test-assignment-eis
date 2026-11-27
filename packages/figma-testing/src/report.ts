import type { CompareResult } from "./types.ts";

const escapeHtml = (value: string): string => {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
};

const percent = (value: number): string => `${(value * 100).toFixed(2)}%`;

type ReportOptions = { generatedAt: string; imageDir: "" | "slug" };

const row = (result: CompareResult, options: ReportOptions): string => {
  const base = options.imageDir === "slug" ? `${result.slug}/${result.file}` : result.file;
  const image = (kind: string) =>
    `<td><img src="${escapeHtml(base)}.${kind}.png" width="${(kind === "code" ? result.actual : result.expected).width / 2}" alt="${kind}" /></td>`;
  return `<tr class="${result.passed ? "pass" : "fail"}">
<td><strong>${result.passed ? "pass" : "FAIL"}</strong></td>
<td>${escapeHtml(result.component)}<br /><a href="${escapeHtml(result.url)}">${escapeHtml(result.variant)}</a><br /><small>story: ${escapeHtml(result.story)}</small></td>
${image("figma")}${image("code")}${image("diff")}
<td>${result.expected.width}×${result.expected.height}<br />${result.actual.width}×${result.actual.height}<br />size diff ${result.sizeDiff}px (max ${result.comparison.maxSizeDiff}px)</td>
<td>${percent(result.diffRatio)} (max ${percent(result.comparison.maxDiffRatio)})<br />${result.mismatchedPixels} px</td>
</tr>`;
};

export const renderReport = (results: CompareResult[], options: ReportOptions): string => {
  const sorted = [...results].sort(
    (a, b) => Number(a.passed) - Number(b.passed) || b.diffRatio - a.diffRatio || a.variant.localeCompare(b.variant),
  );
  const failed = sorted.filter((result) => !result.passed).length;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="figma-report" content="${escapeHtml(options.generatedAt)}" />
<title>Figma comparison</title>
<style>
body { font: 13px system-ui, sans-serif; margin: 24px; color: #111; }
table { border-collapse: collapse; }
th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: top; }
tr.fail td:first-child { color: #b00020; }
tr.pass td:first-child { color: #1b7f3b; }
td img { display: block; background: repeating-conic-gradient(#eee 0% 25%, #fff 0% 50%) 0 0 / 12px 12px; }
small { color: #666; }
</style>
</head>
<body>
<h1>Figma comparison</h1>
<p>${sorted.length} variants compared, ${failed} failed. Generated ${escapeHtml(options.generatedAt)}.</p>
<table>
<thead><tr><th>Result</th><th>Variant</th><th>Figma</th><th>Code</th><th>Diff</th><th>Size (Figma / code)</th><th>Mismatch</th></tr></thead>
<tbody>
${sorted.map((result) => row(result, options)).join("\n")}
</tbody>
</table>
</body>
</html>
`;
};
