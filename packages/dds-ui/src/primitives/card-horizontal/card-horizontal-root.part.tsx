"use client";

import { useState } from "react";
import { Link as AriaLink } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { cardHorizontal } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useDDSUIContext } from "../../providers";
import { CardActionCue } from "../card-action-cue";
import type { CardHorizontalRootProps } from "./card-horizontal.types";

export const CardHorizontalRoot = createComponent<CardHorizontalRootProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (
    Component,
    { layout, headline, description, image, headlineLevel = "h3", className, onHoverChange, ...props },
  ) => {
    const { link: Anchor } = useDDSUIContext("CardHorizontal");
    const isLink = props.href !== undefined;
    const styles = cardHorizontal({ layout, interactive: isLink });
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
        <div className={styles.image}>{image}</div>
        <div className={styles.content}>
          <CardActionCue isHovered={isHovered} />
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

CardHorizontalRoot.displayName = "CardHorizontal";
