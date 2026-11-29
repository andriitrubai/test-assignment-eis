"use client";

import { useState } from "react";
import { Link as AriaLink } from "react-aria-components";
import { cx } from "@eis/dds-core/css";
import { cardService } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { useDDSUIContext } from "../../providers";
import { CardActionCue } from "../card-action-cue";
import { CardServiceGlow } from "./card-service-glow.part";
import type { CardServiceProps } from "./card-service.types";

export const CardServiceRoot = createComponent<CardServiceProps>()({
  element: AriaLink,
  polymorphic: false,
  Render: (
    Component,
    { headline, headlineLevel = "h3", description, icon, keywords, meta, className, onHoverChange, ...props },
  ) => {
    const { link: Anchor } = useDDSUIContext("CardService");
    const isLink = props.href !== undefined;
    const styles = cardService({ interactive: isLink });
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
        {isLink && <CardServiceGlow className={styles.glow} />}
        <div className={styles.main}>
          {icon && <div className={styles.icon}>{icon}</div>}
          <div className={styles.text}>
            {keywords}
            <Typography.Heading component={headlineLevel} size="xxs" color="main" className={styles.headline}>
              {title}
            </Typography.Heading>
            {description && (
              <Typography.Text size="sm" color="muted" className={styles.description}>
                {description}
              </Typography.Text>
            )}
          </div>
        </div>
        <div className={styles.footer}>
          {meta && meta.length > 0 && (
            <div className={styles.meta}>
              {meta.map((item, index) => (
                <Typography.Text key={index} size="sm" color="muted">
                  {item}
                </Typography.Text>
              ))}
            </div>
          )}
          <CardActionCue isHovered={isHovered} />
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

CardServiceRoot.displayName = "CardService";
