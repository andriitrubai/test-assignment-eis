import { cx } from "@eis/dds-core/css";
import { backgroundPattern } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { BackgroundPatternBoulder } from "./background-pattern-boulder.part";
import type { BackgroundPatternRootProps } from "./background-pattern.types";

const layouts = { true: "mobile", false: "desktop" } as const;

const boulders = {
  3: { start: "tammispea", end: "tollukivi" },
} as const;

export const BackgroundPatternRoot = createComponent<BackgroundPatternRootProps>()({
  element: "div",
  Render: (Component, { pattern = "3", mobile, className, ...props }) => {
    const styles = backgroundPattern({ pattern, layout: mobile === undefined ? "auto" : layouts[`${mobile}`] });
    const shapes = boulders[pattern];

    return (
      <Component aria-hidden="true" className={cx(styles.root, className)} {...props}>
        <div className={styles.flex}>
          <div className={styles.slotStart}>
            <BackgroundPatternBoulder shape={shapes.start} className={styles.boulderStart} />
          </div>
          <div className={styles.slotEnd}>
            <BackgroundPatternBoulder shape={shapes.end} className={styles.boulderEnd} />
          </div>
        </div>
      </Component>
    );
  },
});

BackgroundPatternRoot.displayName = "BackgroundPattern";
