import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { cardActionCue } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { CardActionCueRootProps } from "./card-action-cue.types";

export const CardActionCueRoot = createComponent<CardActionCueRootProps>()({
  element: "span",
  Render: (Component, { type, size, icon, isHovered, className, ...props }) => (
    <Component
      aria-hidden
      data-hovered={isHovered || undefined}
      className={cx(cardActionCue({ type, size }), className)}
      {...props}
    >
      {icon ?? <Icon.ArrowRight size="20" />}
    </Component>
  ),
});

CardActionCueRoot.displayName = "CardActionCue";
