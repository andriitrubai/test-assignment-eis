"use client";

import { token } from "@eis/dds-core/tokens";
import { useCallback } from "react";

import { navbarScrollOffsetVar } from "../lib/app-shell-navbar";

const scrollGap = token.var("spacing.layout.navbar.scroll-gap");

export const useNavbarScrollOffsetViewModel = () => {
  const ref = useCallback((element: HTMLElement | null) => {
    if (!element) return;

    const root = document.documentElement;
    const observer = new ResizeObserver(([entry]) => {
      const height = entry?.borderBoxSize[0]?.blockSize ?? element.offsetHeight;
      root.style.setProperty(navbarScrollOffsetVar, `calc(${height}px + ${scrollGap})`);
    });

    observer.observe(element, { box: "border-box" });

    return () => {
      observer.disconnect();
      root.style.removeProperty(navbarScrollOffsetVar);
    };
  }, []);

  return { ref };
};
