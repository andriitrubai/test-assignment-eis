export type FigmaVariant = {
  id: string;
  props: Record<string, string>;
};

export type FigmaReference = {
  fileKey: string;
  component: { id: string; name: string };
  variants: readonly FigmaVariant[];
};

export type FigmaDesign = [
  { type: "figma"; name: string; url: string },
  { type: "link"; name: string; url: string; label: string },
  { type: "iframe"; name: string; url: string },
];

export const figmaReportSlug = (reference: Pick<FigmaReference, "component">): string => {
  return reference.component.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

export const figmaUrl = (fileKey: string, nodeId: string): string => {
  return `https://www.figma.com/design/${fileKey}/?node-id=${nodeId.replace(/:/g, "-")}`;
};

const reportUrl = (reference: Pick<FigmaReference, "component">): string => {
  const path = `figma-viewer/index.html?component=${figmaReportSlug(reference)}`;
  return typeof document === "undefined" ? path : new URL(path, document.baseURI).href;
};

export const findFigmaVariant = (reference: FigmaReference, props: Record<string, string>): FigmaVariant => {
  const entries = Object.entries(props);
  const matches = reference.variants.filter((variant) => entries.every(([key, value]) => variant.props[key] === value));
  const [match] = matches;
  if (match === undefined || matches.length > 1) {
    throw new Error(
      `${reference.component.name}: ${matches.length} Figma variants match ${JSON.stringify(props)}, expected 1`,
    );
  }
  return match;
};

export const figmaDesign = (reference: FigmaReference, props?: Record<string, string>): { design: FigmaDesign } => {
  const nodeId = props === undefined ? reference.component.id : findFigmaVariant(reference, props).id;
  const url = figmaUrl(reference.fileKey, nodeId);
  return {
    design: [
      { type: "figma", name: "Figma", url },
      { type: "link", name: "Link", url, label: "Open in Figma" },
      { type: "iframe", name: "Diff", url: reportUrl(reference) },
    ],
  };
};
