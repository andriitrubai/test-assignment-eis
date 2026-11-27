"use client";

import { Button as AriaButton } from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { pagination } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { Button } from "../button";
import { getPaginationRange } from "./pagination.utils";
import type { PaginationRootProps } from "./pagination.types";

const defaultPageLabel = (page: number) => `Page ${page}`;

export const PaginationRoot = createComponent<PaginationRootProps>()({
  element: "nav",
  polymorphic: false,
  Render: (
    Component,
    {
      type,
      page,
      totalPages,
      onPageChange,
      previousLabel = "Previous",
      nextLabel = "Next",
      getPageLabel = defaultPageLabel,
      className,
      ...props
    },
  ) => {
    const styles = pagination({ type });
    const isFirst = page <= 1;
    const isLast = page >= totalPages;
    const goTo = (target: number) => {
      if (target !== page) onPageChange?.(target);
    };

    return (
      <Component aria-label="Pagination" className={cx(styles.root, className)} {...props}>
        <div className={styles.side}>
          <span className={styles.compact}>
            <Button
              variant="secondary"
              size="md"
              iconOnly
              aria-label={previousLabel}
              isDisabled={isFirst}
              onPress={() => goTo(page - 1)}
            >
              <Icon.ArrowLeft size="20" />
            </Button>
          </span>
          <span className={styles.full}>
            <Button
              variant="secondary"
              size="md"
              iconLeft={<Icon.ArrowLeft size="20" />}
              isDisabled={isFirst}
              onPress={() => goTo(page - 1)}
            >
              {previousLabel}
            </Button>
          </span>
        </div>
        <ul className={styles.list}>
          {getPaginationRange(page, totalPages).map((item) =>
            item.type === "ellipsis" ? (
              <li key={`ellipsis-${item.key}`} className={styles.ellipsis} aria-hidden="true">
                <Typography.Text component="span" size="base">
                  ...
                </Typography.Text>
              </li>
            ) : (
              <li key={item.page}>
                <AriaButton
                  className={styles.item}
                  aria-label={getPageLabel(item.page)}
                  aria-current={item.page === page ? "page" : undefined}
                  onPress={() => goTo(item.page)}
                >
                  <Typography.Text component="span" size="base">
                    {item.page}
                  </Typography.Text>
                </AriaButton>
              </li>
            ),
          )}
        </ul>
        <div className={styles.side}>
          <span className={styles.compact}>
            <Button
              variant="secondary"
              size="md"
              iconOnly
              aria-label={nextLabel}
              isDisabled={isLast}
              onPress={() => goTo(page + 1)}
            >
              <Icon.ArrowRight size="20" />
            </Button>
          </span>
          <span className={styles.full}>
            <Button
              variant="secondary"
              size="md"
              iconRight={<Icon.ArrowRight size="20" />}
              isDisabled={isLast}
              onPress={() => goTo(page + 1)}
            >
              {nextLabel}
            </Button>
          </span>
        </div>
      </Component>
    );
  },
});

PaginationRoot.displayName = "Pagination";
