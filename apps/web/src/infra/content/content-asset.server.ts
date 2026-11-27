import "server-only";

import { Flag, Icon, Pictogram } from "@eis/dds-assets";

import { createElement } from "react";

import type { ComponentType } from "react";

type ContentAssetProps = Omit<Icon.Props, "name"> & {
  name: string | null | undefined;
};

const namespaces: Record<string, object> = { Icon, Pictogram, Flag };

const isComponent = (value: unknown): value is ComponentType<Icon.Props> => {
  return typeof value === "function" || (typeof value === "object" && value !== null && "$$typeof" in value);
};

export const resolveContentAsset = (name: string): ComponentType<Icon.Props> | null => {
  const [namespace, member, ...rest] = name.split(".");

  if (!namespace || !member || rest.length > 0 || !Object.hasOwn(namespaces, namespace)) {
    return null;
  }

  const members = namespaces[namespace] as Record<string, unknown>;
  const candidate = Object.hasOwn(members, member) ? members[member] : undefined;

  return isComponent(candidate) ? candidate : null;
};

export const ContentAsset = ({ name, ...props }: ContentAssetProps) => {
  if (!name) {
    return null;
  }

  const component = resolveContentAsset(name);

  if (!component) {
    console.warn(`Unknown asset "${name}"`);

    return null;
  }

  return createElement(component, props);
};
