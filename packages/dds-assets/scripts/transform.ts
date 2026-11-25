import { type CustomPlugin, optimize, type XastChild, type XastElement, type XastRoot } from "svgo";

export type AssetKind = "icon" | "pictogram" | "flag";

export type Asset = { kind: AssetKind; name: string };

export type Component = {
  exportName: string;
  alias: string;
  displayName: string;
  fileName: string;
  source: string;
  markup: string;
};

type KindConfig = { prefix: string; size: string | null };

const kinds: Record<AssetKind, KindConfig> = {
  icon: { prefix: "Icon", size: null },
  pictogram: { prefix: "Pictogram", size: "64" },
  flag: { prefix: "Flag", size: "64" },
};

const reservedAliases = new Set(["Props", "Size", "Name"]);

const shapeElements = new Set(["path", "circle", "ellipse", "rect", "line", "polyline", "polygon"]);

const allowedElements = new Set([...shapeElements, "g"]);

const rootAttributes = new Set(["xmlns", "viewBox", "width", "height", "fill"]);

const reactAttributes = new Set([
  "d",
  "fill",
  "stroke",
  "strokeWidth",
  "strokeLinecap",
  "strokeLinejoin",
  "strokeMiterlimit",
  "strokeDasharray",
  "strokeDashoffset",
  "fillRule",
  "clipRule",
  "opacity",
  "fillOpacity",
  "strokeOpacity",
  "transform",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "width",
  "height",
  "points",
]);

const brandColors = new Set(["#0030de"]);

const contrastColors = new Set(["white", "#fff", "#ffffff"]);

const contrastValue = "var(--icon-contrast, white)";

const clipReference = /^url\(#(.+)\)$/;

const isElement = (node: XastChild): node is XastElement => node.type === "element";

const elementsOf = (node: XastRoot | XastElement): XastElement[] => node.children.filter(isElement);

const findSvg = (root: XastRoot): XastElement => {
  const svg = elementsOf(root).find((node) => node.name === "svg");
  if (!svg) throw new Error("No <svg> root element");
  return svg;
};

const collectFullClips = (svg: XastElement): Set<string> => {
  const [, , width, height] = (svg.attributes.viewBox ?? "").split(/\s+/);
  const ids = new Set<string>();
  const stack = [svg];
  while (stack.length > 0) {
    const node = stack.pop() as XastElement;
    const children = elementsOf(node);
    const rect = children[0];
    const isFull =
      node.name === "clipPath" &&
      children.length === 1 &&
      rect?.name === "rect" &&
      rect.attributes.width === width &&
      rect.attributes.height === height &&
      !("x" in rect.attributes) &&
      !("y" in rect.attributes) &&
      !("transform" in rect.attributes);
    if (isFull && node.attributes.id) ids.add(node.attributes.id);
    stack.push(...children);
  }
  return ids;
};

const removeFullClips: CustomPlugin = {
  name: "removeFullClips",
  fn: (root) => {
    const ids = collectFullClips(findSvg(root));
    return {
      element: {
        enter: (node, parent) => {
          const reference = clipReference.exec(node.attributes["clip-path"] ?? "");
          if (reference?.[1] && ids.has(reference[1])) delete node.attributes["clip-path"];
          if (node.name === "clipPath" && ids.has(node.attributes.id ?? "")) {
            parent.children = parent.children.filter((child) => child !== node);
          }
        },
      },
    };
  },
};

const parse = (svg: string): XastElement => {
  let captured: XastRoot | null = null;
  const capture: CustomPlugin = {
    name: "capture",
    fn: (root) => {
      captured = root;
      return null;
    },
  };
  optimize(svg, {
    multipass: true,
    plugins: [
      removeFullClips,
      { name: "preset-default", params: { overrides: { convertPathData: false, mergePaths: false } } },
      capture,
    ],
  });
  if (!captured) throw new Error("SVGO returned no tree");
  return findSvg(captured);
};

const reactName = (name: string): string => {
  const converted = name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
  if (!reactAttributes.has(converted)) throw new Error(`Unsupported attribute "${name}"`);
  return converted;
};

const htmlName = (name: string): string => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

const paint = (kind: AssetKind, value: string): string => {
  if (kind === "flag" || value === "none") return value;
  const color = value.toLowerCase();
  if (brandColors.has(color)) return "currentColor";
  if (contrastColors.has(color)) return contrastValue;
  throw new Error(`Unsupported colour "${value}"`);
};

const renderElement = (kind: AssetKind, node: XastElement, inheritedStroke: boolean): { jsx: string; html: string } => {
  if (!allowedElements.has(node.name)) throw new Error(`Unsupported element <${node.name}>`);

  const jsxAttributes: string[] = [];
  const htmlAttributes: string[] = [];
  const style: { property: string; value: string }[] = [];
  for (const [name, raw] of Object.entries(node.attributes)) {
    const key = reactName(name);
    const value = key === "fill" || key === "stroke" ? paint(kind, raw) : raw;
    if (value === contrastValue) style.push({ property: key, value });
    else {
      const quoted = JSON.stringify(value);
      jsxAttributes.push(`${key}=${quoted}`);
      htmlAttributes.push(`${htmlName(key)}=${quoted}`);
    }
  }

  const stroke = node.attributes.stroke;
  const hasStroke = stroke === undefined ? inheritedStroke : stroke !== "none";
  if (kind === "pictogram" && hasStroke && shapeElements.has(node.name)) {
    jsxAttributes.push('vectorEffect="non-scaling-stroke"');
    htmlAttributes.push('vector-effect="non-scaling-stroke"');
  }
  if (style.length > 0) {
    jsxAttributes.push(
      `style={{ ${style.map(({ property, value }) => `${property}: ${JSON.stringify(value)}`).join(", ")} }}`,
    );
    htmlAttributes.push(`style="${style.map(({ property, value }) => `${htmlName(property)}: ${value}`).join("; ")}"`);
  }

  const children = node.children.map((child) => {
    if (!isElement(child)) throw new Error(`Unsupported ${child.type} node in <${node.name}>`);
    return renderElement(kind, child, hasStroke);
  });
  const jsxOpen = [node.name, ...jsxAttributes].join(" ");
  const htmlOpen = [node.name, ...htmlAttributes].join(" ");
  if (children.length === 0) return { jsx: `<${jsxOpen} />`, html: `<${htmlOpen} />` };
  return {
    jsx: `<${jsxOpen}>${children.map((child) => child.jsx).join("")}</${node.name}>`,
    html: `<${htmlOpen}>${children.map((child) => child.html).join("")}</${node.name}>`,
  };
};

const pascalCase = (name: string): string =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

export const transform = (asset: Asset, svg: string): Component => {
  const config = kinds[asset.kind];
  const alias = pascalCase(asset.name);
  if (!/^[A-Z][A-Za-z0-9]*$/.test(alias)) throw new Error(`"${asset.name}" does not make a valid component name`);
  if (reservedAliases.has(alias)) throw new Error(`"${asset.name}" collides with the reserved name ${alias}`);

  const root = parse(svg);
  const viewBox = root.attributes.viewBox;
  if (!viewBox) throw new Error("No viewBox on the root element");
  for (const name of Object.keys(root.attributes)) {
    if (!rootAttributes.has(name)) throw new Error(`Unsupported root attribute "${name}"`);
  }
  if (root.attributes.fill !== undefined && root.attributes.fill !== "none") {
    throw new Error(`Unsupported root fill "${root.attributes.fill}"`);
  }

  const children = elementsOf(root);
  if (children.length === 0) throw new Error("The asset has no shapes");
  const rendered = children.map((child) => renderElement(asset.kind, child, false));
  const body = rendered.map((child) => child.jsx).join("");
  const markup = `<svg viewBox="${viewBox}" fill="none">${rendered.map((child) => child.html).join("")}</svg>`;

  const exportName = `${config.prefix}${alias}`;
  const displayName = `${config.prefix}.${alias}`;
  const size = config.size ? ` size="${config.size}"` : "";
  const source = `import { createSVGComponent } from "@eis/dds-utils";
import { SvgBase } from "../../../svg-base";

export const ${exportName} = createSVGComponent()({
  element: SvgBase,
  Render: (Component, props) => (
    <Component viewBox="${viewBox}"${size} {...props}>${body}</Component>
  ),
});

${exportName}.displayName = "${displayName}";
`;

  return { exportName, alias, displayName, fileName: `${asset.kind}.${asset.name}`, source, markup };
};
