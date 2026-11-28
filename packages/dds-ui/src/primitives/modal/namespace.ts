import type { ComponentProps } from "react";
import type { DialogTrigger } from "react-aria-components";
import type { ModalDialog } from "./modal-dialog.part";
import type { ModalRoot } from "./modal-root.part";

export { ModalRoot as Root } from "./modal-root.part";
export { ModalDialog as Dialog } from "./modal-dialog.part";
export { DialogTrigger as Trigger } from "react-aria-components";

export declare namespace Root {
  type Props = ComponentProps<typeof ModalRoot>;
}

export declare namespace Dialog {
  type Props = ComponentProps<typeof ModalDialog>;
}

export declare namespace Trigger {
  type Props = ComponentProps<typeof DialogTrigger>;
}
