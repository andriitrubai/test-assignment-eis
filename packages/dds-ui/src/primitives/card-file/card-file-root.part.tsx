"use client";

import { composeRenderProps, Link as AriaLink } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { cardFile } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useDDSUIContext } from "../../providers";
import { CardActionCue } from "../card-action-cue";
import { MetaDot } from "../meta-dot";
import type { CardFileProps } from "./card-file.types";

const nameSizes = { md: "base", lg: "xl" } as const satisfies Record<NonNullable<CardFileProps["size"]>, string>;

export const CardFileRoot = createComponent<CardFileProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { size = "md", name, meta, icon, className, ...props }) => {
    const { link: Anchor } = useDDSUIContext("CardFile");
    const isLink = props.href !== undefined;
    const styles = cardFile({ size, interactive: isLink });

    const renderContent = (isHovered: boolean) => (
      <div className={styles.content}>
        <div className={styles.text}>
          <Typography.Text component="span" size={nameSizes[size]} color="main" lineClamp="3" className={styles.name}>
            {name}
          </Typography.Text>
          {meta && meta.length > 0 && <MetaDot size="sm" items={meta} />}
        </div>
        <CardActionCue className={styles.cue} isHovered={isHovered} icon={icon ?? <Icon.Download size="20" />} />
      </div>
    );

    if (!isLink) {
      return (
        <div className={cx(styles.root, typeof className === "string" ? className : undefined)}>
          {renderContent(false)}
        </div>
      );
    }

    return (
      <Component
        className={composeRenderProps(className, (value) => cx(styles.root, value))}
        render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
        {...props}
      >
        {({ isHovered }) => renderContent(isHovered)}
      </Component>
    );
  },
});

CardFileRoot.displayName = "CardFile";
