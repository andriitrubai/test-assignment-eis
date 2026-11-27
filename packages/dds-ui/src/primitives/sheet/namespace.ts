import type { ComponentProps } from "react";
import type { DialogTrigger } from "react-aria-components";
import type { SheetRoot } from "./sheet-root.part";

export { SheetRoot as Root } from "./sheet-root.part";
export { DialogTrigger as Trigger } from "react-aria-components";

export declare namespace Root {
  type Props = ComponentProps<typeof SheetRoot>;
}

export declare namespace Trigger {
  type Props = ComponentProps<typeof DialogTrigger>;
}
