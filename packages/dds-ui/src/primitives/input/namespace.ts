import type { InputAddonProps, InputRootProps, InputSearchProps } from "./input.types";

export { InputRoot as Root } from "./input-root.part";
export { InputSearch as Search } from "./input-search.part";
export { InputAddon as Addon } from "./input-addon.part";

export declare namespace Root {
  type Props = InputRootProps;
}

export declare namespace Search {
  type Props = InputSearchProps;
}

export declare namespace Addon {
  type Props = InputAddonProps;
}
