import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import type { DecoratorFunction, GlobalTypes, Globals, Renderer } from "storybook/internal/csf";
import { addons } from "storybook/preview-api";

export type ToolbarIcon = NonNullable<NonNullable<GlobalTypes[string]["toolbar"]>["icon"]>;

export type AttributeItem = {
  value: string;
  title: string;
};

export type AttributeGlobal = {
  name: string;
  attribute: string;
  title: string;
  icon?: ToolbarIcon;
  items: readonly AttributeItem[];
  defaultValue: string;
};

export type DocumentAttributeAnnotations<TRenderer extends Renderer> = {
  globalTypes: GlobalTypes;
  initialGlobals: Globals;
  decorators: DecoratorFunction<TRenderer>[];
};

const applyAttributes = (definitions: readonly AttributeGlobal[], globals: Globals) => {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const { name, attribute, defaultValue } of definitions) {
    const value: unknown = globals[name];
    if (typeof value !== "string" || value === defaultValue) root.removeAttribute(attribute);
    else root.setAttribute(attribute, value);
  }
};

export const documentAttributes = <TRenderer extends Renderer = Renderer>(
  definitions: readonly AttributeGlobal[],
): DocumentAttributeAnnotations<TRenderer> => {
  const sync = ({ globals }: { globals: Globals }) => applyAttributes(definitions, globals);
  void addons.ready().then((channel) => {
    channel.on(SET_GLOBALS, sync);
    channel.on(GLOBALS_UPDATED, sync);
  });
  return {
    globalTypes: Object.fromEntries(
      definitions.map(({ name, title, icon, items }) => [
        name,
        {
          description: title,
          toolbar: {
            title,
            ...(icon === undefined ? {} : { icon }),
            items: items.map(({ value, title: itemTitle }) => ({ value, title: itemTitle })),
            dynamicTitle: true,
          },
        },
      ]),
    ),
    initialGlobals: Object.fromEntries(definitions.map(({ name, defaultValue }) => [name, defaultValue])),
    decorators: [
      (storyFn, context) => {
        applyAttributes(definitions, context.globals);
        return storyFn();
      },
    ],
  };
};
