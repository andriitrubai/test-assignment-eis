"use client";

import {
  Input as AriaInput,
  Label as AriaLabel,
  SearchField as AriaSearchField,
  composeRenderProps,
} from "react-aria-components";
import { Icon } from "@eis/dds-assets";
import { cx } from "@eis/dds-core/css";
import { input } from "@eis/dds-core/recipes";
import { createComponent, useControllableState } from "@eis/dds-utils";
import { Typography } from "../../foundations";
import { Button } from "../button";
import { InputAddon } from "./input-addon.part";
import type { InputSearchProps } from "./input.types";

export const InputSearch = createComponent<InputSearchProps>()({
  element: AriaSearchField,
  polymorphic: false,
  Render: (
    Component,
    {
      size = "md",
      label,
      placeholder,
      submitLabel = "Search",
      hideSubmit = false,
      submitDisabled = false,
      clearLabel = "Clear search",
      value: valueProp,
      defaultValue = "",
      onChange,
      onSubmit,
      className,
      ...props
    },
  ) => {
    const [value, setValue] = useControllableState({ prop: valueProp, defaultProp: defaultValue, onChange });
    const styles = input({ size, search: true });

    return (
      <Component
        value={value}
        onChange={setValue}
        onSubmit={onSubmit}
        className={composeRenderProps(className, (current) => cx(styles.root, current))}
        {...props}
      >
        {label && (
          <AriaLabel className={styles.label}>
            <Typography.Text component="span" size="sm">
              {label}
            </Typography.Text>
          </AriaLabel>
        )}
        <div className={styles.field}>
          <span className={input({ side: "left" }).addons}>
            <InputAddon>
              <Icon.Search size="16" />
            </InputAddon>
          </span>
          <AriaInput className={styles.control} placeholder={placeholder} />
          <span className={input({ side: "right" }).addons}>
            <InputAddon>
              <Button variant="tertiary" size="xs" iconOnly aria-label={clearLabel}>
                <Icon.Cross />
              </Button>
            </InputAddon>
            {!hideSubmit && (
              <InputAddon>
                <Button slot={null} size="xs" isDisabled={submitDisabled} onPress={() => onSubmit?.(value)}>
                  {submitLabel}
                </Button>
              </InputAddon>
            )}
          </span>
        </div>
      </Component>
    );
  },
});

InputSearch.displayName = "Input.Search";
