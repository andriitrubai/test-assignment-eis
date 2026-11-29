"use client";

import { useState } from "react";
import { Link as AriaLink } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { cardMinimal } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useDDSUIContext } from "../../providers";
import { CardActionCue } from "../card-action-cue";
import type { CardMinimalProps } from "./card-minimal.types";

export const CardMinimalRoot = createComponent<CardMinimalProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (Component, { layout, headline, description, headlineLevel = "h3", className, onHoverChange, ...props }) => {
    const { link: Anchor } = useDDSUIContext("CardMinimal");
    const isLink = props.href !== undefined;
    const styles = cardMinimal({ layout, interactive: isLink });
    const rootClassName = cx(styles.root, typeof className === "string" ? className : undefined);
    const [isHovered, setHovered] = useState(false);
    const title = isLink ? (
      <Component
        className={styles.link}
        render={(domProps) => ("href" in domProps ? <Anchor {...domProps} /> : <span {...domProps} />)}
        onHoverChange={(value) => {
          setHovered(value);
          onHoverChange?.(value);
        }}
        {...props}
      >
        {headline}
      </Component>
    ) : (
      headline
    );

    const content = (
      <>
        <CardActionCue className={styles.cue} isHovered={isHovered} icon={<Icon.LinkExternal size="20" />} />
        <div className={styles.text}>
          <Typography.Heading component={headlineLevel} size="sm" color="main" className={styles.headline}>
            {title}
          </Typography.Heading>
          {description && (
            <Typography.Text size="base" color="muted" className={styles.description}>
              {description}
            </Typography.Text>
          )}
        </div>
      </>
    );

    if (!isLink) {
      return <div className={rootClassName}>{content}</div>;
    }

    return (
      <div className={rootClassName} data-hovered={isHovered || undefined}>
        {content}
      </div>
    );
  },
});

CardMinimalRoot.displayName = "CardMinimal";
