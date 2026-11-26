"use client";

import { useEffect, useMemo, useRef } from "react";
import { cx } from "@eis/dds-core/css";
import { navbar } from "@eis/dds-core/recipes";
import { token } from "@eis/dds-core/tokens";
import { createComponent, useControllableState } from "@eis/dds-utils";
import { NavbarRootContextProvider } from "./navbar-root.context";
import type { NavbarRootProps, NavbarValue } from "./navbar.types";

export const NavbarRoot = createComponent<NavbarRootProps>()({
  element: "header",
  Render: (
    Component,
    { value: valueProp, defaultValue = "", onValueChange, onPointerDownCapture, className, ...props },
  ) => {
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue,
      onChange: onValueChange,
    });
    const opener = useRef<HTMLElement | null>(null);
    const context = useMemo(
      () => ({
        value,
        setValue: (next: NavbarValue) => {
          if (value === "" && next !== "" && document.activeElement instanceof HTMLElement) {
            opener.current = document.activeElement;
          }
          setValue(next);
        },
      }),
      [value, setValue],
    );
    const insidePointerDown = useRef<Event | null>(null);
    const open = value !== "";

    useEffect(() => {
      if (!open) return undefined;

      const close = (restoreFocus: boolean) => {
        const target = opener.current;
        opener.current = null;
        setValue("");
        if (restoreFocus) target?.focus();
      };
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape" && !event.defaultPrevented) close(true);
      };
      const onPointerDown = (event: PointerEvent) => {
        if (event !== insidePointerDown.current) close(false);
      };

      document.addEventListener("keydown", onKeyDown);
      document.addEventListener("pointerdown", onPointerDown);
      return () => {
        document.removeEventListener("keydown", onKeyDown);
        document.removeEventListener("pointerdown", onPointerDown);
      };
    }, [open, setValue]);

    useEffect(() => {
      if (!open) opener.current = null;
    }, [open]);

    useEffect(() => {
      if (value === "" || value === "search") return undefined;
      const desktop = window.matchMedia(`(min-width: ${token("breakpoints.lg")})`);
      const sync = () => {
        if (desktop.matches === (value === "mobile")) setValue("");
      };
      sync();
      desktop.addEventListener("change", sync);
      return () => desktop.removeEventListener("change", sync);
    }, [value, setValue]);

    return (
      <NavbarRootContextProvider value={context}>
        <Component
          className={cx(navbar().root, className)}
          onPointerDownCapture={(event) => {
            onPointerDownCapture?.(event);
            insidePointerDown.current = event.nativeEvent;
          }}
          {...props}
        />
      </NavbarRootContextProvider>
    );
  },
});

NavbarRoot.displayName = "Navbar.Root";
