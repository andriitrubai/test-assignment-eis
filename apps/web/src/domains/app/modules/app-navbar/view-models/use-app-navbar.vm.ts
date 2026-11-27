"use client";

import { useState } from "react";

import { usePathname } from "@/infra/routing";

import type { Navbar } from "@eis/dds-ui";
import type { AppNavbarDirectionData } from "../app-navbar.schema";

type PanelState = {
  pathname: string;
  value: Navbar.Root.Value;
};

export const useAppNavbarViewModel = (directions: readonly AppNavbarDirectionData[]) => {
  const pathname = usePathname();
  const [selectedId, setSelectedId] = useState(directions[0]?.id ?? null);
  const [panel, setPanel] = useState<PanelState>({ pathname, value: "" });
  const direction = directions.find(({ id }) => id === selectedId) ?? directions[0] ?? null;

  return {
    directionId: direction?.id ?? null,
    items: direction?.items ?? [],
    action: direction?.action ?? null,
    selectDirection: setSelectedId,
    panel: panel.pathname === pathname ? panel.value : "",
    setPanel: (value: Navbar.Root.Value) => setPanel({ pathname, value }),
  };
};

export type AppNavbarViewModel = ReturnType<typeof useAppNavbarViewModel>;
