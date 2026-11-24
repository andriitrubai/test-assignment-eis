import { isRecord } from "./is-record";

const formatShadow = (shadow: Record<string, unknown>) =>
  [
    shadow["inset"] === true ? "inset" : undefined,
    shadow["offsetX"],
    shadow["offsetY"],
    shadow["blur"],
    shadow["spread"],
    shadow["color"],
  ]
    .filter((part) => part !== undefined)
    .map(String)
    .join(" ");

const formatGradient = (gradient: Record<string, unknown>) => {
  const stops = Array.isArray(gradient["stops"]) ? gradient["stops"] : [];
  const parts = stops.map((stop: unknown) =>
    isRecord(stop) ? `${String(stop["color"])} ${String(stop["position"])}%` : String(stop),
  );
  return `${String(gradient["type"])}-gradient(${[gradient["placement"], ...parts].filter(Boolean).join(", ")})`;
};

export const formatValue = (value: unknown): string => {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) return value.map(formatValue).join(", ");
  if (!isRecord(value)) return "";
  if ("offsetX" in value || "offsetY" in value) return formatShadow(value);
  if ("stops" in value) return formatGradient(value);
  return Object.entries(value)
    .map(([key, entry]) => `${key}: ${formatValue(entry)}`)
    .join("; ");
};
