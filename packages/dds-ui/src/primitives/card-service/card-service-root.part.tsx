"use client";

import { composeRenderProps, Link as AriaLink } from "react-aria-components";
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
  Render: (Component, { headline, headlineLevel = "h3", description, icon, keywords, meta, className, ...props }) => {
    const { link: Anchor } = useDDSUIContext("CardService");
    const isLink = props.href !== undefined;
    const styles = cardService({ interactive: isLink });

    const renderContent = (isHovered: boolean) => (
      <>
        {isLink && <CardServiceGlow className={styles.glow} />}
        <div className={styles.main}>
          {icon && <div className={styles.icon}>{icon}</div>}
          <div className={styles.text}>
            {keywords}
            <Typography.Heading
              component={headlineLevel}
              size="xxs"
              color="main"
              lineClamp="2"
              className={styles.headline}
            >
              {headline}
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
                <Typography.Text key={index} size="sm" color="muted" lineClamp="1">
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

CardServiceRoot.displayName = "CardService";
