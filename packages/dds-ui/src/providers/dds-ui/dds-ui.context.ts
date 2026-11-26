"use client";

import { createContext } from "@eis/dds-utils";
import type { DDSUIContextData } from "./dds-ui.types";

export const [DDSUIContextProvider, useDDSUIContext] = createContext<DDSUIContextData>("DDSUI", { link: "a" });
