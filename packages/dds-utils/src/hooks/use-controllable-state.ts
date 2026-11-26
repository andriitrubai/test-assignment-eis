"use client";

import { useCallback, useState } from "react";

export type UseControllableStateParams<T> = {
  prop?: T | undefined;
  defaultProp: T;
  onChange?: ((value: T) => void) | undefined;
};

export const useControllableState = <T>({
  prop,
  defaultProp,
  onChange,
}: UseControllableStateParams<T>): [T, (next: T) => void] => {
  const [uncontrolled, setUncontrolled] = useState(defaultProp);
  const isControlled = prop !== undefined;
  const value = isControlled ? prop : uncontrolled;

  const setValue = useCallback(
    (next: T) => {
      if (Object.is(next, value)) return;
      if (!isControlled) setUncontrolled(next);
      onChange?.(next);
    },
    [isControlled, onChange, value],
  );

  return [value, setValue];
};
